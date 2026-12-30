import { MqttWssClient } from './mqttWssClient';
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

interface MqttScorePayload {
  id?: string;
  n?: string;
  s?: number;
  b?: number;
  t?: number;
}

type Listener = (snapshot: LeaderboardSnapshot) => void;

const PUBLIC_MQTT_WSS_URL = 'wss://broker.emqx.io:8084/mqtt';
const TOPIC_PREFIX = 'flappy-canyon-3d/v1';
const RECONNECT_DELAYS_MS = [3000, 6000, 12000, 20000];
const MAX_SCORE = 9999;

function getTodayUtc(): string {
  return new Date().toISOString().slice(0, 10);
}

function resolveWorkerWsUrl(): string {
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

function isAutomatedTestEnv(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    if (navigator.webdriver) return true;
    return new URLSearchParams(window.location.search).has('test');
  } catch {
    return false;
  }
}

export class LeaderboardClient {
  private readonly workerWsUrl: string;
  private readonly listeners = new Set<Listener>();
  private readonly sessionId: string;
  private readonly sessionDay: string;
  private playerName: string;
  private bestScore: number;
  private liveScore = 0;

  // Tier 1: Private Cloudflare Worker WebSocket
  private ws: WebSocket | null = null;
  // Tier 2: Zero-account MQTT over WSS relay (for GitHub Pages / zero-config online)
  private mqtt: MqttWssClient | null = null;
  private mqttOnlineIds = new Set<string>();
  private mqttScores = new Map<string, LeaderboardEntry>();
  private lastMqttPublishAt = 0;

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
    this.sessionDay = getTodayUtc();
    this.playerName = sanitizePlayerName(playerName, 'Bird');
    this.bestScore = Math.max(0, Math.min(MAX_SCORE, Math.floor(bestScore)));
    this.workerWsUrl = resolveWorkerWsUrl();

    if (typeof window !== 'undefined') {
      window.addEventListener('pagehide', this.handleUnload);
      window.addEventListener('beforeunload', this.handleUnload);
    }

    if (this.workerWsUrl) {
      this.connectWorker();
    } else if (!isAutomatedTestEnv()) {
      this.connectMqtt();
    }
  }

  private readonly handleUnload = (): void => {
    this.publishMqttPresence(false);
  };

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
    this.sendWorker({ type: 'rename', name: clean });
    this.publishMqttPresence(true);
    this.publishMqttScore(true);
    if (this.mqtt) this.rebuildMqttSnapshot();
  }

  public reportScore(liveScore: number, bestScore: number, phase: string): void {
    const safeLive = Math.max(0, Math.min(MAX_SCORE, Math.floor(liveScore)));
    const safeBest = Math.max(safeLive, Math.min(MAX_SCORE, Math.floor(bestScore)));
    const changedBest = safeBest > this.bestScore;
    const changedLive = safeLive !== this.liveScore;
    this.liveScore = safeLive;
    this.bestScore = Math.max(this.bestScore, safeBest);

    this.sendWorker({
      type: 'score',
      score: safeLive,
      bestScore: this.bestScore,
      phase
    });

    if (this.mqtt && (changedBest || phase === 'gameover' || changedLive)) {
      this.publishMqttScore(changedBest || phase === 'gameover');
    }
  }

  private emit(): void {
    for (const listener of this.listeners) {
      listener(this.snapshot);
    }
  }

  private sendWorker(payload: Record<string, unknown>): void {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
    try {
      this.ws.send(JSON.stringify(payload));
    } catch {
      // Ignore send failure on closing socket
    }
  }

  private connectWorker(): void {
    if (this.disposed || !this.workerWsUrl || typeof WebSocket === 'undefined') return;
    this.clearReconnectTimer();

    try {
      const sep = this.workerWsUrl.includes('?') ? '&' : '?';
      const url = `${this.workerWsUrl}${sep}id=${encodeURIComponent(this.sessionId)}&name=${encodeURIComponent(this.playerName)}`;
      const ws = new WebSocket(url);
      this.ws = ws;

      ws.onopen = () => {
        if (this.disposed) {
          ws.close();
          return;
        }
        this.reconnectAttempt = 0;
        this.sendWorker({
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
            sessionDay: typeof msg.sessionDay === 'string' ? msg.sessionDay : this.sessionDay
          };
          this.emit();
        } catch {
          // Ignore malformed payloads
        }
      };

      ws.onerror = () => {
        // Handled cleanly by onclose
      };

      ws.onclose = () => {
        this.ws = null;
        if (this.disposed) return;
        this.fallbackLocalAndReconnect(() => this.connectWorker());
      };
    } catch {
      this.fallbackLocalAndReconnect(() => this.connectWorker());
    }
  }

  private presenceTopic(id = this.sessionId): string {
    return `${TOPIC_PREFIX}/p/${id}`;
  }

  private scoreTopic(id = this.sessionId): string {
    return `${TOPIC_PREFIX}/s/${this.sessionDay}/${id}`;
  }

  private publishMqttPresence(online: boolean): void {
    if (!this.mqtt) return;
    const payload = online
      ? JSON.stringify({ id: this.sessionId, n: this.playerName, t: Date.now() })
      : '';
    this.mqtt.publish(this.presenceTopic(), payload, true);
  }

  private publishMqttScore(force: boolean): void {
    if (!this.mqtt) return;
    const now = Date.now();
    if (!force && now - this.lastMqttPublishAt < 650) return;
    this.lastMqttPublishAt = now;

    const payload: MqttScorePayload = {
      id: this.sessionId,
      n: this.playerName,
      s: Math.max(this.liveScore, this.bestScore),
      b: this.bestScore,
      t: now
    };
    this.mqtt.publish(this.scoreTopic(), JSON.stringify(payload), true);
  }

  private connectMqtt(): void {
    if (this.disposed || typeof WebSocket === 'undefined') return;
    this.clearReconnectTimer();

    const presenceWildcard = `${TOPIC_PREFIX}/p/+`;
    const scoreWildcard = `${TOPIC_PREFIX}/s/${this.sessionDay}/+`;
    const client = new MqttWssClient({
      url: PUBLIC_MQTT_WSS_URL,
      clientId: `fc3d_${this.sessionId}_${Math.floor(Math.random() * 9999)}`,
      topics: [presenceWildcard, scoreWildcard],
      willTopic: this.presenceTopic(),
      keepAliveSec: 30,
      onConnect: () => {
        if (this.disposed) return;
        this.reconnectAttempt = 0;
        this.mqttOnlineIds.clear();
        this.mqttOnlineIds.add(this.sessionId);
        this.publishMqttPresence(true);
        this.publishMqttScore(true);
        this.rebuildMqttSnapshot();
      },
      onMessage: (topic, payload) => {
        if (topic.startsWith(`${TOPIC_PREFIX}/p/`)) {
          const id = topic.slice(`${TOPIC_PREFIX}/p/`.length).trim();
          if (!id) return;
          if (!payload) {
            this.mqttOnlineIds.delete(id);
          } else {
            this.mqttOnlineIds.add(id);
          }
          this.rebuildMqttSnapshot();
          return;
        }
        if (topic.startsWith(`${TOPIC_PREFIX}/s/${this.sessionDay}/`)) {
          const id = topic.slice(`${TOPIC_PREFIX}/s/${this.sessionDay}/`.length).trim();
          if (!id || !payload) return;
          try {
            const parsed = JSON.parse(payload) as MqttScorePayload;
            const best = Math.max(0, Math.min(MAX_SCORE, Math.floor(parsed.b ?? parsed.s ?? 0)));
            const score = Math.max(best, Math.min(MAX_SCORE, Math.floor(parsed.s ?? 0)));
            const name = sanitizePlayerName(parsed.n ?? 'Pilot', 'Pilot');
            this.mqttScores.set(id, {
              id,
              name,
              score,
              bestScore: best,
              online: this.mqttOnlineIds.has(id)
            });
            this.rebuildMqttSnapshot();
          } catch {
            // Ignore malformed relay payloads
          }
        }
      },
      onClose: () => {
        this.mqtt = null;
        if (this.disposed) return;
        this.fallbackLocalAndReconnect(() => this.connectMqtt());
      }
    });

    this.mqtt = client;
    client.connect();
  }

  private rebuildMqttSnapshot(): void {
    const merged: LeaderboardEntry[] = [];
    const seen = new Set<string>();

    for (const [id, entry] of this.mqttScores.entries()) {
      if (id === this.sessionId) continue;
      seen.add(id);
      merged.push({
        ...entry,
        online: this.mqttOnlineIds.has(id)
      });
    }

    // Pad with a few Ghost Rivals if fewer than 3 real players have scores yet so Kart racing stays lively
    if (merged.length < 3) {
      for (const bot of DEFAULT_GHOST_RIVALS) {
        if (merged.length >= 6) break;
        if (!seen.has(bot.id)) {
          merged.push({ ...bot });
        }
      }
    }

    this.snapshot = {
      mode: 'live',
      onlineCount: Math.max(1, this.mqttOnlineIds.size),
      entries: merged,
      sessionDay: this.sessionDay
    };
    this.emit();
  }

  private fallbackLocalAndReconnect(retry: () => void): void {
    this.snapshot = {
      mode: 'local',
      onlineCount: 1,
      entries: DEFAULT_GHOST_RIVALS.map((e) => ({ ...e })),
      sessionDay: this.sessionDay
    };
    this.emit();
    if (typeof window === 'undefined') return;
    const delay =
      RECONNECT_DELAYS_MS[Math.min(this.reconnectAttempt, RECONNECT_DELAYS_MS.length - 1)];
    this.reconnectAttempt += 1;
    this.reconnectTimer = window.setTimeout(retry, delay);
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
    if (typeof window !== 'undefined') {
      window.removeEventListener('pagehide', this.handleUnload);
      window.removeEventListener('beforeunload', this.handleUnload);
    }
    if (this.ws) {
      try {
        this.ws.close();
      } catch {
        // ignore
      }
      this.ws = null;
    }
    if (this.mqtt) {
      this.mqtt.close();
      this.mqtt = null;
    }
    this.listeners.clear();
  }
}
