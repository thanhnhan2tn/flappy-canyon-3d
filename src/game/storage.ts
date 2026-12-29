import type { QualityPreset } from './constants';

const STORAGE_KEY = 'flappy_canyon_3d_prefs_v1';

export interface StoredPrefs {
  bestScore: number;
  muted: boolean;
  quality: QualityPreset;
}

const DEFAULT_PREFS: StoredPrefs = {
  bestScore: 0,
  muted: false,
  quality: 'auto'
};

export function loadPrefs(): StoredPrefs {
  if (typeof window === 'undefined' || !window.localStorage) {
    return { ...DEFAULT_PREFS };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PREFS };
    const parsed = JSON.parse(raw) as Partial<StoredPrefs>;
    const bestScore =
      typeof parsed.bestScore === 'number' && Number.isFinite(parsed.bestScore) && parsed.bestScore >= 0
        ? Math.floor(parsed.bestScore)
        : 0;
    const muted = Boolean(parsed.muted);
    const quality: QualityPreset =
      parsed.quality === 'low' ||
      parsed.quality === 'medium' ||
      parsed.quality === 'high' ||
      parsed.quality === 'auto'
        ? parsed.quality
        : 'auto';
    return { bestScore, muted, quality };
  } catch {
    return { ...DEFAULT_PREFS };
  }
}

export function savePrefs(prefs: StoredPrefs): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        bestScore: Math.max(0, Math.floor(prefs.bestScore)),
        muted: Boolean(prefs.muted),
        quality: prefs.quality
      })
    );
  } catch {
    // Ignore private browsing / storage quota errors
  }
}
