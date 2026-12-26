/* ============================================================
   KidOL Free Offline Audio Engine
   1. Ranks best free built-in Web Speech API voice (en-US / en-GB)
   2. Supports optional Android native TextToSpeech bridge
   3. Free zero-API-key Web Audio API marimba syllable chime
      fallback so tapping Listen is NEVER dead-silent!
   ============================================================ */

let sharedCtx = null;

function getAudioContext() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedCtx) sharedCtx = new AudioCtx();
    if (sharedCtx.state === "suspended") {
      sharedCtx.resume().catch(() => {});
    }
    return sharedCtx;
  } catch {
    return null;
  }
}

export function playGentleChime(text = "word", rate = 0.92) {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const notes = [523.25, 659.25, 783.99, 659.25, 880.0]; // Soft C-major pentatonic
    const words = String(text).trim().split(/\s+/).filter(Boolean);
    const count = Math.min(5, Math.max(2, words.length === 1 ? 2 : words.length));
    const step = Math.max(0.11, 0.19 / Math.max(0.65, rate));
    const now = ctx.currentTime;

    for (let i = 0; i < count; i += 1) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(notes[i % notes.length], now + i * step);

      gain.gain.setValueAtTime(0.0001, now + i * step);
      gain.gain.exponentialRampToValueAtTime(0.12, now + i * step + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * step + step * 1.45);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * step);
      osc.stop(now + i * step + step * 1.5);
    }
  } catch {
    // Silent safe no-op if audio hardware is unavailable
  }
}

export function pickBestEnglishVoice(accentCode = "en-US") {
  if (!("speechSynthesis" in window)) return null;
  let voices = [];
  try {
    voices = window.speechSynthesis.getVoices() || [];
  } catch {
    return null;
  }
  if (!voices.length) return null;

  const target = accentCode.toLowerCase();
  const scored = voices
    .filter((v) => (v.lang || "").toLowerCase().startsWith("en"))
    .map((v) => {
      const lang = (v.lang || "").toLowerCase();
      const name = (v.name || "").toLowerCase();
      let score = 0;
      if (lang === target) score += 100;
      if (name.includes("natural") || name.includes("neural") || name.includes("enhanced")) score += 40;
      if (name.includes("google")) score += 30;
      if (name.includes("samantha") || name.includes("daniel") || name.includes("serena") || name.includes("karen") || name.includes("moira") || name.includes("aria") || name.includes("jenny")) score += 25;
      if (v.localService) score += 10; // Prefer free offline local voices
      return { voice: v, score };
    })
    .sort((a, b) => b.score - a.score);

  return scored.length ? scored[0].voice : null;
}

export function describeActiveVoice(accentCode = "en-US") {
  if (window.KidOLNative && typeof window.KidOLNative.speak === "function") {
    return `Free Device Voice (${accentCode}) + Chime Fallback`;
  }
  const best = pickBestEnglishVoice(accentCode);
  if (best) {
    return `${best.name} (${best.lang})`;
  }
  return `Free Gentle Chime Mode (${accentCode})`;
}
