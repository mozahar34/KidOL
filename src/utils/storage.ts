import type { UserProgress } from '../types';

const STORAGE_KEY = 'kidol_platform_progress_v1';

export function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function createDefaultProgress(): UserProgress {
  return {
    lang: 'en',
    accent: 'en-US',
    ageGroup: 'ages_3_4',
    reducedMotion: false,
    stars: 0,
    streakDays: 1,
    lastActiveDate: todayIso(),
    learnedWordIds: [],
    savedWordIds: [],
    completedStoryIds: [],
    heardAzKeys: [],
  };
}

export function loadProgress(): UserProgress {
  const defaults = createDefaultProgress();
  if (typeof window === 'undefined') return defaults;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const today = todayIso();
    let streakDays = typeof parsed.streakDays === 'number' && parsed.streakDays >= 1 ? parsed.streakDays : 1;
    if (parsed.lastActiveDate && parsed.lastActiveDate !== today) {
      const diffMs = new Date(today).getTime() - new Date(parsed.lastActiveDate).getTime();
      const diffDays = Math.round(diffMs / 86400000);
      if (diffDays === 1) streakDays += 1;
      else if (diffDays > 1) streakDays = 1;
    }
    return {
      ...defaults,
      ...parsed,
      streakDays,
      lastActiveDate: today,
      learnedWordIds: Array.isArray(parsed.learnedWordIds) ? parsed.learnedWordIds : [],
      savedWordIds: Array.isArray(parsed.savedWordIds) ? parsed.savedWordIds : [],
      completedStoryIds: Array.isArray(parsed.completedStoryIds) ? parsed.completedStoryIds : [],
      heardAzKeys: Array.isArray(parsed.heardAzKeys) ? parsed.heardAzKeys : [],
    };
  } catch {
    return defaults;
  }
}

export function saveProgress(state: UserProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors safely
  }
}
