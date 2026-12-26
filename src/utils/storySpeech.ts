import type { VoiceMood } from '../types';

export interface StorySpeechBeat {
  text: string;
  emotion: Exclude<VoiceMood, 'auto'>;
  paragraphIndex: number;
  pauseAfterMs: number;
  rateFactor: number;
  pitchOffset: number;
}

const SILLY_RE =
  /\b(achoo|giggle|giggled|giggling|giggles|hic-?up|hiccuped|quack|snore|silly|silliest|goofy|wiggle|tickly|tickled|squelch|belly giggles|boing|ta-da|whoosh|splish|splash|belly|nose|snort|funny|cheeks hurt|laughing|laughed|chuckle|chuckled)\b/i;

const GENTLE_RE =
  /\b(sleepy|goodnight|lullaby|snuggle|snuggled|cozy|yawn|yawned|softly|whisper|whispered|gentle|gently|tenderly|breeze|sweet dreams|moon|lullaby|blanket|quiet|quietly|pillow|calm|peaceful)\b/i;

const CURIOUS_RE =
  /\b(wonder|wondered|secret|mystery|mysterious|noticed|peek|peeking|quietly|suspenseful|hidden|shadow|shadowed|astonishing|ancient|clue|whispering|suddenly|wait|what|why|how|where|who)\b/i;

const EXCITED_RE =
  /\b(hooray|yay|bravo|amazing|awesome|zoom|zoomed|whoosh|splash|cheered|cheering|applause|unforgettable|dazzling|sparkling|ta-da|ahoy|parade|brilliant|rescue|proud|triumphant|extraordinary|magic|magical|hurried|gasped|shone|bright)\b/i;

export function detectBeatEmotion(text: string): Exclude<VoiceMood, 'auto'> {
  const trimmed = text.trim();
  const hasQuote = /["“”]/.test(trimmed);
  const hasQuestion = /\?/.test(trimmed);
  const hasExclaim = /!/.test(trimmed);

  if (SILLY_RE.test(trimmed)) return 'silly';
  if (GENTLE_RE.test(trimmed) && !hasExclaim) return 'gentle';
  if (hasQuestion || (CURIOUS_RE.test(trimmed) && !hasExclaim)) return 'curious';
  if (hasExclaim && (EXCITED_RE.test(trimmed) || hasQuote)) return 'excited';
  if (hasExclaim) return 'excited';
  if (GENTLE_RE.test(trimmed)) return 'gentle';
  return 'story';
}

function getBeatProsodyMod(emotion: Exclude<VoiceMood, 'auto'>, hasQuote: boolean) {
  let rateFactor = 1;
  let pitchOffset = 0;

  switch (emotion) {
    case 'excited':
    case 'celebrate':
      rateFactor = 1.05;
      pitchOffset = 0.08;
      break;
    case 'silly':
      rateFactor = 1.03;
      pitchOffset = 0.11;
      break;
    case 'curious':
      rateFactor = 0.96;
      pitchOffset = 0.05;
      break;
    case 'gentle':
      rateFactor = 0.9;
      pitchOffset = -0.05;
      break;
    default:
      rateFactor = 0.98;
      pitchOffset = 0.01;
      break;
  }

  if (hasQuote) {
    pitchOffset += 0.03;
  }

  return { rateFactor, pitchOffset };
}

function splitParagraphIntoBeats(paragraph: string, maxChars = 260): string[] {
  const clean = paragraph.trim().replace(/\s+/g, ' ');
  if (!clean) return [];
  if (clean.length <= maxChars) return [clean];

  // Keep quoted dialogue together where possible, splitting on sentence terminators
  const rawSentences = clean.match(/[^.!?]+(?:[.!?]+["”’)]*|$)/g) || [clean];
  const chunks: string[] = [];
  let buffer = '';

  for (const part of rawSentences) {
    const sentence = part.trim();
    if (!sentence) continue;
    if (!buffer) {
      buffer = sentence;
    } else if (buffer.length + 1 + sentence.length <= maxChars) {
      buffer = `${buffer} ${sentence}`;
    } else {
      chunks.push(buffer);
      buffer = sentence;
    }
  }
  if (buffer) chunks.push(buffer);
  return chunks;
}

/**
 * Splits a full story (title + paragraphs) into expressive narration beats
 * so every single sentence stays well under TTS limits and receives accurate
 * emotional delivery in the SAME unified narrator voice.
 */
export function buildStorySpeechBeats(
  title: string,
  paragraphs: string[],
  maxChars = 260
): StorySpeechBeat[] {
  const beats: StorySpeechBeat[] = [];
  const cleanTitle = title.trim();

  if (cleanTitle) {
    const emotion = detectBeatEmotion(cleanTitle);
    const titleEmotion = emotion === 'story' ? 'excited' : emotion;
    const mod = getBeatProsodyMod(titleEmotion, false);
    beats.push({
      text: cleanTitle,
      emotion: titleEmotion,
      paragraphIndex: -1,
      pauseAfterMs: 360,
      rateFactor: mod.rateFactor,
      pitchOffset: mod.pitchOffset,
    });
  }

  paragraphs.forEach((paragraph, pIdx) => {
    const parts = splitParagraphIntoBeats(paragraph, maxChars);
    parts.forEach((part, sIdx) => {
      const emotion = detectBeatEmotion(part);
      const mod = getBeatProsodyMod(emotion, /["“”]/.test(part));
      const isLastInParagraph = sIdx === parts.length - 1;
      const isLastOverall = pIdx === paragraphs.length - 1 && isLastInParagraph;
      beats.push({
        text: part,
        emotion,
        paragraphIndex: pIdx,
        pauseAfterMs: isLastOverall ? 0 : isLastInParagraph ? 320 : 150,
        rateFactor: mod.rateFactor,
        pitchOffset: mod.pitchOffset,
      });
    });
  });

  return beats;
}
