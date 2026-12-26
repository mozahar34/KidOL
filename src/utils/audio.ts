import type { AccentCode, VoiceMood } from '../types';
import { buildStorySpeechBeats } from './storySpeech';

let sharedCtx: AudioContext | null = null;
let fallbackTimer: number | null = null;
let fallbackTimeout: number | null = null;
let speakDelayTimer: number | null = null;
let resumeTimer: number | null = null;
let activeAudio: HTMLAudioElement | null = null;
let activeAbort: AbortController | null = null;
let activeRunId = 0;

// Pause hitting /api/tts temporarily when server reports 429/503 so kids hear instant voice with zero delay
let serverTtsPausedUntil = 0;
const clientAudioCache = new Map<string, string>();
const MAX_CLIENT_CACHE = 100;

// Pre-warm device voices on load so first click speaks instantly with the best voice
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  try {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', () => {
      try {
        window.speechSynthesis.getVoices();
      } catch {
        // ignore
      }
    });
  } catch {
    // ignore
  }
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedCtx) sharedCtx = new AudioCtx();
    if (sharedCtx.state === 'suspended') {
      sharedCtx.resume().catch(() => {});
    }
    return sharedCtx;
  } catch {
    return null;
  }
}

export function playGentleChime(text = 'word', rate = 0.92): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const notes = [523.25, 659.25, 783.99, 659.25, 880.0];
    const words = text.trim().split(/\s+/).filter(Boolean);
    const count = Math.min(5, Math.max(2, words.length));
    const step = Math.max(0.12, 0.2 / Math.max(0.6, rate));
    const now = ctx.currentTime;

    for (let i = 0; i < count; i += 1) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(notes[i % notes.length], now + i * step);
      gain.gain.setValueAtTime(0.0001, now + i * step);
      gain.gain.exponentialRampToValueAtTime(0.12, now + i * step + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * step + step * 1.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * step);
      osc.stop(now + i * step + step * 1.5);
    }
  } catch {
    // safe no-op
  }
}

export function playSuccessChime(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    const now = ctx.currentTime;
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.09);
      gain.gain.setValueAtTime(0.0001, now + i * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.14, now + i * 0.09 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.09 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.09);
      osc.stop(now + i * 0.09 + 0.36);
    });
  } catch {
    // safe no-op
  }
}

export function playGiggleSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const pitches = [440, 587, 523, 698, 659, 880];
    const now = ctx.currentTime;
    pitches.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.075);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.18, now + i * 0.075 + 0.05);
      gain.gain.setValueAtTime(0.0001, now + i * 0.075);
      gain.gain.exponentialRampToValueAtTime(0.14, now + i * 0.075 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.075 + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.075);
      osc.stop(now + i * 0.075 + 0.15);
    });
  } catch {
    // safe no-op
  }
}

export function pickBestEnglishVoice(accent: AccentCode = 'en-US'): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  let voices: SpeechSynthesisVoice[] = [];
  try {
    voices = window.speechSynthesis.getVoices() || [];
  } catch {
    return null;
  }
  if (!voices.length) return null;

  const target = accent.toLowerCase();
  const scored = voices
    .filter((v) => (v.lang || '').toLowerCase().startsWith('en'))
    .map((v) => {
      const lang = (v.lang || '').toLowerCase();
      const name = (v.name || '').toLowerCase();
      let score = 0;
      if (lang === target) score += 100;
      if (name.includes('natural') || name.includes('neural') || name.includes('enhanced')) score += 40;
      if (name.includes('google')) score += 30;
      if (/samantha|daniel|serena|karen|moira|aria|jenny|ava|oliver/.test(name)) score += 25;
      if (v.localService) score += 10;
      return { voice: v, score };
    })
    .sort((a, b) => b.score - a.score);

  return scored.length ? scored[0].voice : null;
}

export function hasSpeechVoice(accent: AccentCode = 'en-US'): boolean {
  return pickBestEnglishVoice(accent) !== null;
}

export function describeActiveVoice(accent: AccentCode = 'en-US'): string {
  const best = pickBestEnglishVoice(accent);
  if (best) return `${best.name} (${best.lang})`;
  return `Clear Voice + Gentle Chime (${accent})`;
}

export function stopSpeaking(): void {
  activeRunId += 1;

  if (activeAbort) {
    try {
      activeAbort.abort();
    } catch {
      // ignore
    }
    activeAbort = null;
  }

  if (activeAudio) {
    try {
      activeAudio.pause();
      activeAudio.currentTime = 0;
    } catch {
      // ignore
    }
    activeAudio = null;
  }

  if (fallbackTimer !== null) {
    window.clearInterval(fallbackTimer);
    fallbackTimer = null;
  }

  if (fallbackTimeout !== null) {
    window.clearTimeout(fallbackTimeout);
    fallbackTimeout = null;
  }

  if (speakDelayTimer !== null) {
    window.clearTimeout(speakDelayTimer);
    speakDelayTimer = null;
  }

  if (resumeTimer !== null) {
    window.clearInterval(resumeTimer);
    resumeTimer = null;
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

export interface SpeakOptions {
  accent?: AccentCode;
  rate?: number;
  pitch?: number;
  mood?: VoiceMood;
  onWordIndex?: (index: number) => void;
  onEnd?: () => void;
}

function getMoodProsody(mood: VoiceMood = 'auto', baseRate: number, basePitch: number) {
  switch (mood) {
    case 'excited':
    case 'celebrate':
      return { rate: Math.min(1.28, baseRate * 1.06), pitch: Math.min(1.3, basePitch + 0.14) };
    case 'silly':
      return { rate: Math.min(1.24, baseRate * 1.04), pitch: Math.min(1.35, basePitch + 0.18) };
    case 'gentle':
      return { rate: Math.max(0.66, baseRate * 0.9), pitch: Math.max(0.9, basePitch - 0.08) };
    case 'curious':
      return { rate: Math.max(0.72, baseRate * 0.97), pitch: Math.min(1.24, basePitch + 0.08) };
    case 'story':
      return { rate: Math.max(0.72, baseRate * 0.96), pitch: basePitch + 0.02 };
    case 'word':
      return { rate: baseRate, pitch: basePitch };
    default:
      return { rate: baseRate, pitch: basePitch };
  }
}

function speakWithBrowserFallback(
  text: string,
  runId: number,
  opts: SpeakOptions
): boolean {
  const { accent = 'en-US', rate = 0.92, pitch = 1.04, mood = 'auto', onWordIndex, onEnd } = opts;
  if (runId !== activeRunId) return false;

  const prosody = getMoodProsody(mood, rate, pitch);
  const words = text.trim().split(/\s+/).filter(Boolean);
  const estMs = Math.round(420 / Math.max(0.55, prosody.rate));

  const clearTimers = () => {
    if (fallbackTimer !== null) {
      window.clearInterval(fallbackTimer);
      fallbackTimer = null;
    }
    if (fallbackTimeout !== null) {
      window.clearTimeout(fallbackTimeout);
      fallbackTimeout = null;
    }
    if (speakDelayTimer !== null) {
      window.clearTimeout(speakDelayTimer);
      speakDelayTimer = null;
    }
    if (resumeTimer !== null) {
      window.clearInterval(resumeTimer);
      resumeTimer = null;
    }
  };

  const startTimerHighlight = (msPerWord: number) => {
    if (!onWordIndex || !words.length) return;
    let current = 0;
    onWordIndex(0);
    fallbackTimer = window.setInterval(() => {
      if (runId !== activeRunId) {
        if (fallbackTimer !== null) {
          window.clearInterval(fallbackTimer);
          fallbackTimer = null;
        }
        return;
      }
      current += 1;
      if (current >= words.length) {
        if (fallbackTimer !== null) {
          window.clearInterval(fallbackTimer);
          fallbackTimer = null;
        }
        onWordIndex(-1);
        return;
      }
      onWordIndex(current);
    }, msPerWord);
  };

  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    playGentleChime(text, prosody.rate);
    startTimerHighlight(estMs);
    fallbackTimeout = globalThis.setTimeout(() => {
      clearTimers();
      if (runId !== activeRunId) return;
      onWordIndex?.(-1);
      onEnd?.();
    }, Math.max(700, words.length * estMs + 160)) as unknown as number;
    return false;
  }

  try {
    const utter = new SpeechSynthesisUtterance(text);
    const voice = pickBestEnglishVoice(accent);
    utter.lang = voice ? voice.lang : accent;
    if (voice) utter.voice = voice;
    utter.rate = prosody.rate;
    utter.pitch = prosody.pitch;

    let sawBoundary = false;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimers();
      if (runId !== activeRunId) return;
      onWordIndex?.(-1);
      onEnd?.();
    };

    utter.onboundary = (event) => {
      if (runId !== activeRunId || !onWordIndex) return;
      if (event.name === 'word' || typeof event.charIndex === 'number') {
        if (!sawBoundary) {
          sawBoundary = true;
          if (fallbackTimer !== null) {
            window.clearInterval(fallbackTimer);
            fallbackTimer = null;
          }
        }
        const before = text.slice(0, event.charIndex).trim();
        const idx = before ? before.split(/\s+/).length : 0;
        onWordIndex(Math.min(words.length - 1, idx));
      }
    };

    utter.onend = finish;
    utter.onerror = (ev) => {
      // Ignore intentional 'canceled'/'interrupted' events triggered by stopSpeaking
      if (ev?.error === 'canceled' || ev?.error === 'interrupted') {
        clearTimers();
        return;
      }
      finish();
    };

    // Short 35ms yield after cancel() prevents Chrome/Safari from dropping the first word
    speakDelayTimer = window.setTimeout(() => {
      speakDelayTimer = null;
      if (runId !== activeRunId) return;
      try {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
        window.speechSynthesis.speak(utter);
        if (!voice) {
          playGentleChime(text, prosody.rate);
        }
        startTimerHighlight(estMs);

        // Chrome silent-pause guard for longer stories
        if (words.length > 12) {
          resumeTimer = window.setInterval(() => {
            if (runId !== activeRunId || !window.speechSynthesis.speaking) {
              if (resumeTimer !== null) {
                window.clearInterval(resumeTimer);
                resumeTimer = null;
              }
              return;
            }
            try {
              window.speechSynthesis.resume();
            } catch {
              // ignore
            }
          }, 5000);
        }
      } catch {
        playGentleChime(text, prosody.rate);
        finish();
      }
    }, 35);

    const maxDuration = Math.max(2500, words.length * (estMs + 260) + 3000);
    fallbackTimeout = window.setTimeout(() => {
      if (runId !== activeRunId) return;
      finish();
    }, maxDuration);

    return Boolean(voice);
  } catch {
    playGentleChime(text, prosody.rate);
    if (runId === activeRunId) onEnd?.();
    return false;
  }
}

function base64ToBlobUrl(base64: string, mimeType: string): string {
  const binary = window.atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: mimeType });
  return URL.createObjectURL(blob);
}

async function fetchExpressiveAudioUrl(
  text: string,
  accent: AccentCode,
  mood: VoiceMood,
  rate: number,
  signal: AbortSignal
): Promise<string | null> {
  const rateBucket = rate <= 0.72 ? 'slow' : rate >= 1.2 ? 'fast' : 'norm';
  const cacheKey = `${accent}|${mood}|${rateBucket}|${text}`;
  const cached = clientAudioCache.get(cacheKey);
  if (cached) return cached;

  if (Date.now() < serverTtsPausedUntil) {
    return null;
  }

  const res = await fetch('/api/tts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, accent, emotion: mood, rate }),
    signal,
  });

  if (
    res.status === 404 ||
    res.status === 405 ||
    res.status === 501 ||
    res.status === 429 ||
    res.status === 502 ||
    res.status === 503
  ) {
    // Pause longer on static hosts (GitHub Pages) where /api/tts does not exist
    const pauseMs =
      res.status === 404 || res.status === 405 || res.status === 501
        ? 60 * 60 * 1000
        : 10 * 60 * 1000;
    serverTtsPausedUntil = Date.now() + pauseMs;
    return null;
  }

  const contentType = res.headers.get('content-type') || '';
  if (!res.ok || !contentType.includes('application/json')) {
    serverTtsPausedUntil = Date.now() + 60 * 60 * 1000;
    return null;
  }
  const data = (await res.json()) as { audioBase64?: string; mimeType?: string; fallback?: boolean };
  if (data?.fallback) {
    serverTtsPausedUntil = Date.now() + 10 * 60 * 1000;
    return null;
  }
  if (!data?.audioBase64) return null;

  const url = base64ToBlobUrl(data.audioBase64, data.mimeType || 'audio/wav');
  if (clientAudioCache.size >= MAX_CLIENT_CACHE) {
    const oldestKey = clientAudioCache.keys().next().value;
    if (oldestKey) {
      const oldUrl = clientAudioCache.get(oldestKey);
      if (oldUrl) URL.revokeObjectURL(oldUrl);
      clientAudioCache.delete(oldestKey);
    }
  }
  clientAudioCache.set(cacheKey, url);
  return url;
}

export function speakText(text: string, opts: SpeakOptions = {}): boolean {
  const { accent = 'en-US', rate = 0.92, mood = 'auto', onWordIndex, onEnd } = opts;
  const trimmed = text.trim();
  if (!trimmed) {
    onEnd?.();
    return false;
  }

  stopSpeaking();
  const runId = activeRunId;

  if (
    typeof window === 'undefined' ||
    typeof fetch !== 'function' ||
    trimmed.length > 940 ||
    Date.now() < serverTtsPausedUntil
  ) {
    return speakWithBrowserFallback(trimmed, runId, opts);
  }

  const controller = new AbortController();
  activeAbort = controller;
  const timeoutId = window.setTimeout(() => {
    serverTtsPausedUntil = Date.now() + 10 * 60 * 1000;
    controller.abort();
  }, 4500);
  const words = trimmed.split(/\s+/).filter(Boolean);

  void fetchExpressiveAudioUrl(trimmed, accent, mood, rate, controller.signal)
    .then((url) => {
      window.clearTimeout(timeoutId);
      if (runId !== activeRunId) return;
      if (!url) {
        speakWithBrowserFallback(trimmed, runId, opts);
        return;
      }

      const audio = new Audio(url);
      activeAudio = audio;

      const updateHighlightFromTime = () => {
        if (!onWordIndex || !words.length) return;
        const duration = audio.duration;
        if (!Number.isFinite(duration) || duration <= 0) return;
        const ratio = Math.min(0.999, Math.max(0, audio.currentTime / duration));
        onWordIndex(Math.floor(ratio * words.length));
      };

      audio.addEventListener('loadedmetadata', () => {
        if (runId !== activeRunId) return;
        onWordIndex?.(0);
      });

      audio.addEventListener('timeupdate', () => {
        if (runId !== activeRunId) return;
        updateHighlightFromTime();
      });

      audio.addEventListener('ended', () => {
        if (runId !== activeRunId) return;
        activeAudio = null;
        onWordIndex?.(-1);
        onEnd?.();
      });

      audio.addEventListener('error', () => {
        if (runId !== activeRunId) return;
        activeAudio = null;
        speakWithBrowserFallback(trimmed, runId, opts);
      });

      audio.play().catch(() => {
        if (runId !== activeRunId) return;
        activeAudio = null;
        speakWithBrowserFallback(trimmed, runId, opts);
      });
    })
    .catch(() => {
      window.clearTimeout(timeoutId);
      if (runId !== activeRunId) return;
      speakWithBrowserFallback(trimmed, runId, opts);
    });

  return true;
}

export interface StoryReadOptions {
  accent?: AccentCode;
  rate?: number;
  startParagraphIndex?: number;
  onParagraphIndex?: (paragraphIndex: number) => void;
  onEnd?: () => void;
}

/**
 * Reads an entire multi-paragraph story aloud beat by beat in the EXACT same
 * voice used for individual words, shifting emotion, warmth, pacing, and pauses
 * naturally for every sentence (excited, silly, curious, gentle, or story).
 */
export function speakStoryWithEmotions(
  title: string,
  paragraphs: string[],
  opts: StoryReadOptions = {}
): boolean {
  const { accent = 'en-US', rate = 0.9, startParagraphIndex, onParagraphIndex, onEnd } = opts;
  const fullBeats = buildStorySpeechBeats(title, paragraphs, 260);
  const beats =
    typeof startParagraphIndex === 'number' && startParagraphIndex >= 0
      ? fullBeats.filter((b) => b.paragraphIndex >= startParagraphIndex)
      : fullBeats;

  if (!beats.length) {
    onParagraphIndex?.(-1);
    onEnd?.();
    return false;
  }

  stopSpeaking();
  const runId = activeRunId;
  const canUseServer =
    typeof window !== 'undefined' && typeof fetch === 'function' && Date.now() >= serverTtsPausedUntil;

  // Background prefetch map so adjacent story beats play back-to-back with zero gap
  const prefetchedUrls = new Map<number, Promise<string | null>>();

  const fetchBeat = (idx: number): Promise<string | null> => {
    if (!canUseServer || idx >= beats.length || Date.now() < serverTtsPausedUntil) {
      return Promise.resolve(null);
    }
    const existing = prefetchedUrls.get(idx);
    if (existing) return existing;

    const beat = beats[idx];
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 5000);
    const p = fetchExpressiveAudioUrl(
      beat.text,
      accent,
      beat.emotion,
      Math.max(0.65, Math.min(1.25, rate * beat.rateFactor)),
      controller.signal
    )
      .catch(() => null)
      .finally(() => window.clearTimeout(timer));

    prefetchedUrls.set(idx, p);
    return p;
  };

  const finishAll = () => {
    if (runId !== activeRunId) return;
    onParagraphIndex?.(-1);
    onEnd?.();
  };

  const scheduleNext = (idx: number) => {
    if (runId !== activeRunId) return;
    const pauseMs = beats[idx]?.pauseAfterMs ?? 200;
    if (idx + 1 >= beats.length) {
      finishAll();
      return;
    }
    speakDelayTimer = window.setTimeout(() => {
      speakDelayTimer = null;
      if (runId !== activeRunId) return;
      playBeat(idx + 1);
    }, pauseMs);
  };

  const playBeat = (idx: number) => {
    if (runId !== activeRunId) return;
    const beat = beats[idx];
    onParagraphIndex?.(beat.paragraphIndex);

    // Warm up the next beat right away while this beat plays
    void fetchBeat(idx + 1);

    const playWithFallback = () => {
      if (runId !== activeRunId) return;
      speakWithBrowserFallback(beat.text, runId, {
        accent,
        rate: Math.max(0.65, Math.min(1.25, rate * beat.rateFactor)),
        pitch: Math.max(0.88, Math.min(1.32, 1.04 + beat.pitchOffset)),
        mood: beat.emotion,
        onEnd: () => scheduleNext(idx),
      });
    };

    if (!canUseServer || Date.now() < serverTtsPausedUntil) {
      playWithFallback();
      return;
    }

    void fetchBeat(idx).then((url) => {
      if (runId !== activeRunId) return;
      if (!url) {
        playWithFallback();
        return;
      }

      const audio = new Audio(url);
      activeAudio = audio;
      audio.addEventListener('ended', () => {
        if (runId !== activeRunId) return;
        activeAudio = null;
        scheduleNext(idx);
      });
      audio.addEventListener('error', () => {
        if (runId !== activeRunId) return;
        activeAudio = null;
        playWithFallback();
      });
      audio.play().catch(() => {
        if (runId !== activeRunId) return;
        activeAudio = null;
        playWithFallback();
      });
    });
  };

  playBeat(0);
  return true;
}
