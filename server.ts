import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function getCliArg(flag: string): string | undefined {
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === flag && args[i + 1]) return args[i + 1];
    if (arg.startsWith(`${flag}=`)) return arg.slice(flag.length + 1);
  }
  return undefined;
}

const PORT = Number(getCliArg('--port') || process.env.PORT) || 3000;
const HOST = getCliArg('--host') || '0.0.0.0';
const isProd = process.env.NODE_ENV === 'production';

// Audio TTS requires apiVersion: "v1beta" for gemini-3.8-flash-lite-tts
const audioAi = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

type VoiceEmotion = 'auto' | 'story' | 'excited' | 'silly' | 'curious' | 'gentle' | 'word' | 'celebrate';

const EMOTION_STYLES: Record<Exclude<VoiceEmotion, 'auto'>, string> = {
  story:
    "Warm, expressive children's storybook narrator smiling gently with magical wonder, lively pacing, and friendly character warmth",
  excited:
    'Joyful, bright, energetic children teacher speaking with genuine excitement and happy upward inflection',
  silly:
    'Playful, cheeky, giggly children storyteller voice with lively bouncy timing and cheerful amusement',
  curious:
    'Warm, intrigued, mysterious yet gentle children storyteller voice with playful wonder and rising curiosity',
  gentle:
    'Soft, tender, soothing, cozy bedtime storyteller voice speaking smoothly, calmly, and lovingly',
  word:
    'Clear, bright, smiling, friendly children teacher pronouncing warmly with gentle enthusiasm',
  celebrate:
    'Super joyful, proud, sparkling celebratory voice cheering warmly for a child who got the right answer',
};

// ONE unified beloved KidOL voice across all words, sentences, and stories —
// emotions change the delivery style, pacing, and warmth without switching speakers.
const UNIFIED_VOICE = 'Zephyr';

const EMOTION_VOICES: Record<Exclude<VoiceEmotion, 'auto'>, string> = {
  story: UNIFIED_VOICE,
  excited: UNIFIED_VOICE,
  silly: UNIFIED_VOICE,
  curious: UNIFIED_VOICE,
  gentle: UNIFIED_VOICE,
  word: UNIFIED_VOICE,
  celebrate: UNIFIED_VOICE,
};

// Bounded cache to avoid redundant API calls for repeated sentences/words
const ttsCache = new Map<string, { audioBase64: string; mimeType: string }>();
const MAX_CACHE = 120;
// Cooldown prevents 30s hang when upstream free-tier TTS quota (429) is exhausted
let ttsCooldownUntil = 0;

function detectAutoEmotion(text: string): Exclude<VoiceEmotion, 'auto'> {
  const lower = text.toLowerCase();
  if (/sleepy|goodnight|lullaby|snuggle|cozy|yawned|moon/.test(lower)) return 'gentle';
  if (/achoo|giggle|silly|hiccup|quack|snore|impasta|banana|poop|tickly/.test(lower)) return 'silly';
  if (/\?/.test(text) && /what am i|who am i|guess|riddle|why did/.test(lower)) return 'curious';
  if (/!/.test(text) && /yay|hooray|bravo|amazing|awesome|whoosh|splash|star/.test(lower)) return 'excited';
  if (text.length > 120) return 'story';
  return 'word';
}

// ===== Public Parent Feedback Persistence (file-backed JSON) =====
type FeedbackCategory = 'idea' | 'content' | 'issue' | 'praise';
type FeedbackLevel = 'all' | 'beginner' | 'advanced' | 'master';

interface FeedbackRecord {
  id: string;
  parentName: string;
  category: FeedbackCategory;
  level: FeedbackLevel;
  comment: string;
  helpfulCount: number;
  createdAt: string;
}

const DATA_DIR = process.env.KIDOL_DATA_DIR
  ? path.resolve(process.env.KIDOL_DATA_DIR)
  : path.resolve(__dirname, 'data');
const FEEDBACK_FILE = process.env.KIDOL_FEEDBACK_FILE
  ? path.resolve(process.env.KIDOL_FEEDBACK_FILE)
  : path.join(DATA_DIR, 'parent-feedback.json');
const MAX_FEEDBACK_ITEMS = 200;
const ALLOWED_CATEGORIES = new Set<FeedbackCategory>(['idea', 'content', 'issue', 'praise']);
const ALLOWED_LEVELS = new Set<FeedbackLevel>(['all', 'beginner', 'advanced', 'master']);

// Simple in-memory sliding-window rate limiter per IP for feedback posts
const feedbackRateMap = new Map<string, number[]>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_POSTS_PER_WINDOW = 10;

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen);
}

function readFeedbackList(): FeedbackRecord[] {
  try {
    if (!fs.existsSync(FEEDBACK_FILE)) return [];
    const raw = fs.readFileSync(FEEDBACK_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is FeedbackRecord =>
        item &&
        typeof item.id === 'string' &&
        typeof item.parentName === 'string' &&
        typeof item.comment === 'string' &&
        ALLOWED_CATEGORIES.has(item.category) &&
        typeof item.createdAt === 'string'
    );
  } catch {
    return [];
  }
}

function writeFeedbackList(items: FeedbackRecord[]): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmpFile = `${FEEDBACK_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(items.slice(0, MAX_FEEDBACK_ITEMS), null, 2), 'utf8');
  fs.renameSync(tmpFile, FEEDBACK_FILE);
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const prev = (feedbackRateMap.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (prev.length >= MAX_POSTS_PER_WINDOW) {
    feedbackRateMap.set(ip, prev);
    return true;
  }
  prev.push(now);
  feedbackRateMap.set(ip, prev);
  return false;
}

const app = express();
app.use(express.json({ limit: '64kb' }));

// Public Parent Feedback endpoints
app.get('/api/feedback', (_req, res) => {
  const items = readFeedbackList();
  res.json({ items });
});

app.post('/api/feedback', (req, res) => {
  const ip = req.ip || req.socket.remoteAddress || 'local';
  if (isRateLimited(ip)) {
    res.status(429).json({ error: 'Please wait a few minutes before posting again.' });
    return;
  }

  const parentName = sanitizeText(req.body?.parentName, 60);
  const comment = sanitizeText(req.body?.comment, 600);
  const rawCategory = String(req.body?.category || 'idea') as FeedbackCategory;
  const rawLevel = String(req.body?.level || 'all') as FeedbackLevel;

  if (parentName.length < 2) {
    res.status(400).json({ error: 'Please enter your name (at least 2 characters).' });
    return;
  }
  if (comment.length < 5) {
    res.status(400).json({ error: 'Please write a short comment (at least 5 characters).' });
    return;
  }

  const category: FeedbackCategory = ALLOWED_CATEGORIES.has(rawCategory) ? rawCategory : 'idea';
  const level: FeedbackLevel = ALLOWED_LEVELS.has(rawLevel) ? rawLevel : 'all';

  const newItem: FeedbackRecord = {
    id: crypto.randomUUID(),
    parentName,
    category,
    level,
    comment,
    helpfulCount: 0,
    createdAt: new Date().toISOString(),
  };

  try {
    const existing = readFeedbackList();
    const updated = [newItem, ...existing].slice(0, MAX_FEEDBACK_ITEMS);
    writeFeedbackList(updated);
    res.status(201).json({ item: newItem, items: updated });
  } catch (err) {
    console.error('[api/feedback] write failed:', err);
    res.status(500).json({ error: 'Could not save your feedback right now.' });
  }
});

app.post('/api/feedback/:id/helpful', (req, res) => {
  const id = sanitizeText(req.params.id, 80);
  if (!id) {
    res.status(400).json({ error: 'Invalid feedback id.' });
    return;
  }
  try {
    const existing = readFeedbackList();
    const target = existing.find((item) => item.id === id);
    if (!target) {
      res.status(404).json({ error: 'Feedback comment not found.' });
      return;
    }
    target.helpfulCount = Math.min(9999, (target.helpfulCount || 0) + 1);
    writeFeedbackList(existing);
    res.json({ item: target });
  } catch (err) {
    console.error('[api/feedback/helpful] failed:', err);
    res.status(500).json({ error: 'Could not update helpful count.' });
  }
});

// Expressive Voice TTS endpoint with fast quota cooldown
app.post('/api/tts', async (req, res) => {
  if (!audioAi) {
    res.status(503).json({ error: 'Voice service not configured.', fallback: true });
    return;
  }

  const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
  const rawAccent = req.body?.accent === 'en-GB' ? 'en-GB' : 'en-US';
  const rawEmotion = (req.body?.emotion || 'auto') as VoiceEmotion;
  const rawRate = Number(req.body?.rate);
  const slowNote =
    !Number.isNaN(rawRate) && rawRate <= 0.72
      ? ', speaking slowly and very clearly for young learners'
      : !Number.isNaN(rawRate) && rawRate >= 1.2
      ? ', speaking briskly and playfully like a fun tongue twister challenge'
      : '';

  if (!rawText || rawText.length > 950) {
    res.status(400).json({ error: 'Text must be between 1 and 950 characters.' });
    return;
  }

  const resolvedEmotion: Exclude<VoiceEmotion, 'auto'> =
    rawEmotion !== 'auto' && rawEmotion in EMOTION_STYLES
      ? rawEmotion
      : detectAutoEmotion(rawText);

  const cacheKey = `${rawAccent}|${resolvedEmotion}|${slowNote}|${rawText}`;
  const cached = ttsCache.get(cacheKey);
  if (cached) {
    res.json({ ...cached, emotion: resolvedEmotion, cached: true });
    return;
  }

  // Fast-fail cleanly when free-tier quota is cooling down so browser voice plays instantly with no console error
  if (Date.now() < ttsCooldownUntil) {
    res.status(200).json({ fallback: true, reason: 'cooldown' });
    return;
  }

  try {
    const style = `${EMOTION_STYLES[resolvedEmotion]}${slowNote}`;
    const voice = EMOTION_VOICES[resolvedEmotion];

    const ttsPromise = audioAi.interactions.create({
      model: 'gemini-3.8-flash-lite-tts',
      input: [
        {
          type: 'text',
          text: rawText,
          annotations: [
            {
              type: 'speech_metadata',
              style,
            },
          ],
        },
      ],
      response_format: { type: 'audio' },
      generation_config: {
        speech_config: [
          {
            language: rawAccent,
            voice,
          },
        ],
      },
      store: false,
    });

    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('TTS_TIMEOUT')), 4500)
    );

    const interaction = await Promise.race([ttsPromise, timeoutPromise]);

    const audioData = interaction.output_audio?.data;
    const mimeType = interaction.output_audio?.mime_type || 'audio/wav';

    if (!audioData) {
      res.status(502).json({ error: 'No audio returned.', fallback: true });
      return;
    }

    if (ttsCache.size >= MAX_CACHE) {
      const oldestKey = ttsCache.keys().next().value;
      if (oldestKey) ttsCache.delete(oldestKey);
    }
    ttsCache.set(cacheKey, { audioBase64: audioData, mimeType });

    res.json({ audioBase64: audioData, mimeType, emotion: resolvedEmotion, cached: false });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'TTS generation failed';
    if (/429|rate limit|quota/i.test(message)) {
      ttsCooldownUntil = Date.now() + 15 * 60 * 1000;
      res.status(429).json({ error: 'quota_exceeded', fallback: true });
      return;
    }
    if (/TTS_TIMEOUT/i.test(message)) {
      ttsCooldownUntil = Date.now() + 10 * 60 * 1000;
      res.status(503).json({ error: 'tts_timeout', fallback: true });
      return;
    }
    ttsCooldownUntil = Date.now() + 5 * 60 * 1000;
    console.error('[api/tts] error:', message);
    res.status(502).json({ error: 'tts_unavailable', fallback: true });
  }
});

async function startServer() {
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`KidOL server running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
