import { DEFAULT_GHOST_RIVALS, type LeaderboardEntry } from './raceTracker';
import { sanitizePlayerName } from './storage';

export type LeaderboardMode = 'live' | 'local';

export interface LeaderboardSnapshot {
  mode: LeaderboardMode;
  onlineCount: number;
  entries: LeaderboardEntry[];
  sessionDay: string;
}

interface ServerStateMessage {
  type?: string;
  onlineCount?: number;
  sessionDay?: string;
  leaderboard?: Array<{
    id?: string;
    name?: string;
    score?: number;
    bestScore?: number;
    online?: boolean;
  }>;
}

type Listener = (snapshot: LeaderboardSnapshot) => void;

const RECONNECT_DELAYS_MS = [2000, 4000, 8000, 15000];

function getTodayUtc(): string {
  return new Date().toISOString().slice(0, 10);
}

function resolveWsUrl(): string {
  try {
    const raw = import.meta.env.VITE_LEADERBOARD_WS_URL;
    if (typeof raw === 'string') {
      const trimmed = raw.trim();
      if (trimmed.startsWith('ws://') || trimmed.startsWith('wss://')) {
        return trimmed;
      }
    }
  } catch {
    // ignore
  }
  return '';
}

export class LeaderboardClient {
  private readonly wsUrl: string;
  private readonly listeners = new Set<Listener>();
  private sessionId: string;
  private playerName: string;
  private bestScore: number;
  private ws: WebSocket | null = null;
  private reconnectTimer: number | null = null;
  private reconnectAttempt = 0;
  private disposed = false;

  private snapshot: LeaderboardSnapshot = {
    mode: 'local',
    onlineCount: 1,
    entries: DEFAULT_GHOST_RIVALS.map((e) => ({ ...e })),
    sessionDay: getTodayUtc()
  };

  constructor(sessionId: string, playerName: string, bestScore: number) {
    this.sessionId = sessionId;
    this.playerName = sanitizePlayerName(playerName, 'Bird');
    this.bestScore = Math.max(0, Math.floor(bestScore));
    this.wsUrl = resolveWsUrl();
    if (this.wsUrl) {
      this.connect();
    }
  }

  public getSnapshot(): LeaderboardSnapshot {
    return this.snapshot;
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.snapshot);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public setPlayerName(name: string): void {
    const clean = sanitizePlayerName(name, this.playerName);
    if (clean === this.playerName) return;
    this.playerName = clean;
    this.send({ type: 'rename', name: clean });
  }

  public reportScore(liveScore: number, bestScore: number, phase: string): void {
    const safeLive = Math.max(0, Math.floor(liveScore));
    const safeBest = Math.max(safeLive, Math.floor(bestScore));
    this.bestScore = Math.max(this.bestScore, safeBest);
    this.send({
      type: 'score',
      score: safeLive,
      bestScore: this.bestScore,
      phase
    });
  }

  private emit(): void {
    for (const listener of this.listeners) {
      listener(this.snapshot);
    }
  }

  private send(payload: Record<string, unknown>): void {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
    try {
      this.ws.send(JSON.stringify(payload));
    } catch {
      // Ignore send failure on closing socket
    }
  }

  private connect(): void {
    if (this.disposed || !this.wsUrl || typeof WebSocket === 'undefined') return;
    this.clearReconnectTimer();

    try {
      const sep = this.wsUrl.includes('?') ? '&' : '?';
      const url = `${this.wsUrl}${sep}id=${encodeURIComponent(this.sessionId)}&name=${encodeURIComponent(this.playerName)}`;
      const ws = new WebSocket(url);
      this.ws = ws;

      ws.onopen = () => {
        if (this.disposed) {
          ws.close();
          return;
        }
        this.reconnectAttempt = 0;
        this.send({
          type: 'join',
          id: this.sessionId,
          name: this.playerName,
          bestScore: this.bestScore
        });
      };

      ws.onmessage = (event) => {
        if (typeof event.data !== 'string') return;
        try {
          const msg = JSON.parse(event.data) as ServerStateMessage;
          if (msg.type !== 'state' || !Array.isArray(msg.leaderboard)) return;
          const entries: LeaderboardEntry[] = [];
          for (const item of msg.leaderboard) {
            if (!item || typeof item.id !== 'string') continue;
            entries.push({
              id: item.id,
              name: sanitizePlayerName(item.name ?? 'Pilot', 'Pilot'),
              score: Math.max(0, Math.floor(item.bestScore ?? item.score ?? 0)),
              bestScore: Math.max(0, Math.floor(item.bestScore ?? item.score ?? 0)),
              online: Boolean(item.online)
            });
          }
          this.snapshot = {
            mode: 'live',
            onlineCount: Math.max(1, Math.floor(msg.onlineCount ?? 1)),
            entries: entries.length > 0 ? entries : DEFAULT_GHOST_RIVALS.map((e) => ({ ...e })),
            sessionDay: typeof msg.sessionDay === 'string' ? msg.sessionDay : getTodayUtc()
          };
          this.emit();
        } catch {
          // Ignore malformed payloads
        }
      };

      ws.onerror = () => {
        // Handled cleanly by onclose fallback
      };

      ws.onclose = () => {
        this.ws = null;
        if (this.disposed) return;
        this.snapshot = {
          mode: 'local',
          onlineCount: 1,
          entries: DEFAULT_GHOST_RIVALS.map((e) => ({ ...e })),
          sessionDay: getTodayUtc()
        };
        this.emit();
        this.scheduleReconnect();
      };
    } catch {
      this.scheduleReconnect();
    }
  }

  private scheduleReconnect(): void {
    if (this.disposed || !this.wsUrl || typeof window === 'undefined') return;
    const delay =
      RECONNECT_DELAYS_MS[Math.min(this.reconnectAttempt, RECONNECT_DELAYS_MS.length - 1)];
    this.reconnectAttempt += 1;
    this.reconnectTimer = window.setTimeout(() => {
      this.connect();
    }, delay);
  }

  private clearReconnectTimer(): void {
    if (this.reconnectTimer !== null && typeof window !== 'undefined') {
      window.clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
  }

  public dispose(): void {
    this.disposed = true;
    this.clearReconnectTimer();
    if (this.ws) {
      try {
        this.ws.close();
      } catch {
        // ignore
      }
      this.ws = null;
    }
    this.listeners.clear();
  }
}
