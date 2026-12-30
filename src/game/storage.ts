import type { QualityPreset } from './constants';

const STORAGE_KEY = 'flappy_canyon_3d_prefs_v1';
const NAME_KEY = 'flappy_canyon_3d_name_v1';
const SESSION_KEY = 'flappy_canyon_3d_session_v1';

export interface StoredPrefs {
  bestScore: number;
  muted: boolean;
  musicMuted: boolean;
  startBiomeIndex: number;
  quality: QualityPreset;
  playerName: string;
}

export interface SessionState {
  sessionId: string;
  sessionBest: number;
  sessionRuns: number;
}

function generateDefaultName(): string {
  const num = 100 + Math.floor(Math.random() * 899);
  return `Bird#${num}`;
}

function generateSessionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID().replace(/-/g, '').slice(0, 16);
  }
  return `s_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export function sanitizePlayerName(raw: string, fallback = 'Bird'): string {
  const cleaned = raw
    .replace(/[\u0000-\u001F\u007F<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 12);
  return cleaned || fallback;
}

const DEFAULT_PREFS: StoredPrefs = {
  bestScore: 0,
  muted: false,
  musicMuted: false,
  startBiomeIndex: 0,
  quality: 'auto',
  playerName: ''
};

export function loadPrefs(): StoredPrefs {
  const fallbackName = generateDefaultName();
  if (typeof window === 'undefined' || !window.localStorage) {
    return { ...DEFAULT_PREFS, playerName: fallbackName };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PREFS, playerName: fallbackName };
    const parsed = JSON.parse(raw) as Partial<StoredPrefs>;
    const bestScore =
      typeof parsed.bestScore === 'number' && Number.isFinite(parsed.bestScore) && parsed.bestScore >= 0
        ? Math.floor(parsed.bestScore)
        : 0;
    const muted = Boolean(parsed.muted);
    const musicMuted = parsed.musicMuted !== undefined ? Boolean(parsed.musicMuted) : muted;
    const startBiomeIndex =
      typeof parsed.startBiomeIndex === 'number' &&
      Number.isFinite(parsed.startBiomeIndex) &&
      parsed.startBiomeIndex >= 0 &&
      parsed.startBiomeIndex <= 5
        ? Math.floor(parsed.startBiomeIndex)
        : 0;
    const quality: QualityPreset =
      parsed.quality === 'low' ||
      parsed.quality === 'medium' ||
      parsed.quality === 'high' ||
      parsed.quality === 'auto'
        ? parsed.quality
        : 'auto';
    const playerName =
      typeof parsed.playerName === 'string' && parsed.playerName.trim().length > 0
        ? sanitizePlayerName(parsed.playerName, fallbackName)
        : fallbackName;
    return { bestScore, muted, musicMuted, startBiomeIndex, quality, playerName };
  } catch {
    return { ...DEFAULT_PREFS, playerName: fallbackName };
  }
}

export function loadPlayerName(): string {
  const fallbackName = generateDefaultName();
  if (typeof window === 'undefined' || !window.localStorage) {
    return fallbackName;
  }
  try {
    const raw = window.localStorage.getItem(NAME_KEY);
    if (!raw || raw.trim().length === 0) {
      window.localStorage.setItem(NAME_KEY, fallbackName);
      return fallbackName;
    }
    return sanitizePlayerName(raw, fallbackName);
  } catch {
    return fallbackName;
  }
}

export function savePlayerName(name: string): string {
  const clean = sanitizePlayerName(name, 'Bird');
  if (typeof window === 'undefined' || !window.localStorage) return clean;
  try {
    window.localStorage.setItem(NAME_KEY, clean);
  } catch {
    // Ignore storage errors
  }
  return clean;
}

export function savePrefs(prefs: StoredPrefs): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        bestScore: Math.max(0, Math.floor(prefs.bestScore)),
        muted: Boolean(prefs.muted),
        musicMuted: Boolean(prefs.musicMuted),
        startBiomeIndex: Math.max(0, Math.min(5, Math.floor(prefs.startBiomeIndex ?? 0))),
        quality: prefs.quality,
        playerName: sanitizePlayerName(prefs.playerName, 'Bird')
      })
    );
  } catch {
    // Ignore private browsing / storage quota errors
  }
}

export function loadSessionState(): SessionState {
  const fallback: SessionState = {
    sessionId: generateSessionId(),
    sessionBest: 0,
    sessionRuns: 0
  };
  if (typeof window === 'undefined' || !window.sessionStorage) {
    return fallback;
  }
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY);
    if (!raw) {
      window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(fallback));
      return fallback;
    }
    const parsed = JSON.parse(raw) as Partial<SessionState>;
    const sessionId =
      typeof parsed.sessionId === 'string' && parsed.sessionId.trim().length > 0
        ? parsed.sessionId.slice(0, 48)
        : fallback.sessionId;
    const sessionBest =
      typeof parsed.sessionBest === 'number' && Number.isFinite(parsed.sessionBest) && parsed.sessionBest >= 0
        ? Math.floor(parsed.sessionBest)
        : 0;
    const sessionRuns =
      typeof parsed.sessionRuns === 'number' && Number.isFinite(parsed.sessionRuns) && parsed.sessionRuns >= 0
        ? Math.floor(parsed.sessionRuns)
        : 0;
    return { sessionId, sessionBest, sessionRuns };
  } catch {
    return fallback;
  }
}

export function saveSessionState(state: SessionState): void {
  if (typeof window === 'undefined' || !window.sessionStorage) return;
  try {
    window.sessionStorage.setItem(
      SESSION_KEY,
      JSON.stringify({
        sessionId: state.sessionId,
        sessionBest: Math.max(0, Math.floor(state.sessionBest)),
        sessionRuns: Math.max(0, Math.floor(state.sessionRuns))
      })
    );
  } catch {
    // Ignore sessionStorage errors
  }
}
