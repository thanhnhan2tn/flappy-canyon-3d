interface Env {
  CANYON_LOBBY: DurableObjectNamespace;
}

interface SessionEntry {
  id: string;
  name: string;
  score: number;
  bestScore: number;
  online: boolean;
  updatedAt: number;
}

interface SocketMeta {
  id: string;
  name: string;
}

interface ClientMessage {
  type?: string;
  id?: string;
  name?: string;
  score?: number;
  bestScore?: number;
  phase?: string;
}

const MAX_NAME_LEN = 12;
const MAX_SCORE = 9999;
const MAX_STORED_ENTRIES = 50;
const MAX_BROADCAST_ENTRIES = 30;

const CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type'
};

function getUtcDay(): string {
  return new Date().toISOString().slice(0, 10);
}

function sanitizeName(raw: unknown, fallback = 'Pilot'): string {
  if (typeof raw !== 'string') return fallback;
  const cleaned = raw
    .replace(/[\u0000-\u001F\u007F<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_NAME_LEN);
  return cleaned || fallback;
}

function clampScore(raw: unknown): number {
  if (typeof raw !== 'number' || !Number.isFinite(raw)) return 0;
  return Math.max(0, Math.min(MAX_SCORE, Math.floor(raw)));
}

function sanitizeId(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  return raw.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 48);
}

export class CanyonLobby {
  private readonly state: DurableObjectState;
  private entries = new Map<string, SessionEntry>();
  private sessionDay = getUtcDay();

  constructor(state: DurableObjectState) {
    this.state = state;
  }

  private ensureCurrentDay(): void {
    const today = getUtcDay();
    if (today !== this.sessionDay) {
      this.sessionDay = today;
      // Reset ephemeral daily session scores while keeping currently connected players
      const activeIds = this.getOnlineIdSet();
      const next = new Map<string, SessionEntry>();
      for (const [id, entry] of this.entries.entries()) {
        if (activeIds.has(id)) {
          next.set(id, { ...entry, score: 0, bestScore: 0, online: true });
        }
      }
      this.entries = next;
    }
  }

  private getOnlineIdSet(): Set<string> {
    const ids = new Set<string>();
    for (const ws of this.state.getWebSockets()) {
      const meta = ws.deserializeAttachment() as SocketMeta | null;
      if (meta?.id) ids.add(meta.id);
    }
    return ids;
  }

  private pruneEntries(): void {
    if (this.entries.size <= MAX_STORED_ENTRIES) return;
    const sorted = Array.from(this.entries.values()).sort((a, b) => {
      if (b.bestScore !== a.bestScore) return b.bestScore - a.bestScore;
      if (b.score !== a.score) return b.score - a.score;
      return b.updatedAt - a.updatedAt;
    });
    const keep = new Set(sorted.slice(0, MAX_STORED_ENTRIES).map((e) => e.id));
    for (const id of this.getOnlineIdSet()) {
      keep.add(id);
    }
    for (const id of this.entries.keys()) {
      if (!keep.has(id)) {
        this.entries.delete(id);
      }
    }
  }

  private buildStatePayload(): string {
    this.ensureCurrentDay();
    const onlineIds = this.getOnlineIdSet();
    const list: SessionEntry[] = [];
    for (const entry of this.entries.values()) {
      list.push({
        id: entry.id,
        name: entry.name,
        score: entry.score,
        bestScore: entry.bestScore,
        online: onlineIds.has(entry.id),
        updatedAt: entry.updatedAt
      });
    }
    list.sort((a, b) => {
      if (b.bestScore !== a.bestScore) return b.bestScore - a.bestScore;
      if (b.score !== a.score) return b.score - a.score;
      return a.name.localeCompare(b.name);
    });
    const onlineCount = Math.max(onlineIds.size, this.state.getWebSockets().length);
    return JSON.stringify({
      type: 'state',
      onlineCount,
      sessionDay: this.sessionDay,
      leaderboard: list.slice(0, MAX_BROADCAST_ENTRIES)
    });
  }

  private broadcast(): void {
    const payload = this.buildStatePayload();
    for (const ws of this.state.getWebSockets()) {
      try {
        ws.send(payload);
      } catch {
        // Ignore stale socket send failures
      }
    }
  }

  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    if (url.pathname === '/health') {
      return new Response(
        JSON.stringify({
          ok: true,
          onlineCount: this.state.getWebSockets().length,
          sessionDay: this.sessionDay
        }),
        { headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' } }
      );
    }

    if (url.pathname === '/leaderboard') {
      return new Response(this.buildStatePayload(), {
        headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
      });
    }

    if (url.pathname === '/ws') {
      const upgradeHeader = request.headers.get('Upgrade');
      if (!upgradeHeader || upgradeHeader.toLowerCase() !== 'websocket') {
        return new Response('Expected WebSocket upgrade', { status: 426 });
      }
      const pair = new WebSocketPair();
      const client = pair[0];
      const server = pair[1];
      const initialId = sanitizeId(url.searchParams.get('id')) || crypto.randomUUID();
      const initialName = sanitizeName(url.searchParams.get('name'), 'Pilot');

      this.state.acceptWebSocket(server);
      server.serializeAttachment({ id: initialId, name: initialName } satisfies SocketMeta);
      server.send(this.buildStatePayload());

      return new Response(null, { status: 101, webSocket: client });
    }

    return new Response('Not found', { status: 404, headers: CORS_HEADERS });
  }

  async webSocketMessage(ws: WebSocket, raw: string | ArrayBuffer): Promise<void> {
    if (typeof raw !== 'string') return;
    let msg: ClientMessage;
    try {
      msg = JSON.parse(raw) as ClientMessage;
    } catch {
      return;
    }
    this.ensureCurrentDay();
    const prevMeta = (ws.deserializeAttachment() as SocketMeta | null) ?? {
      id: crypto.randomUUID(),
      name: 'Pilot'
    };

    if (msg.type === 'ping') {
      try {
        ws.send(JSON.stringify({ type: 'pong', t: Date.now() }));
      } catch {
        // ignore
      }
      return;
    }

    if (msg.type === 'join') {
      const id = sanitizeId(msg.id) || prevMeta.id;
      const name = sanitizeName(msg.name, prevMeta.name);
      const bestScore = clampScore(msg.bestScore);
      const existing = this.entries.get(id);
      ws.serializeAttachment({ id, name } satisfies SocketMeta);
      this.entries.set(id, {
        id,
        name,
        score: existing ? Math.max(existing.score, 0) : 0,
        bestScore: Math.max(existing?.bestScore ?? 0, bestScore),
        online: true,
        updatedAt: Date.now()
      });
      this.pruneEntries();
      this.broadcast();
      return;
    }

    if (msg.type === 'rename') {
      const name = sanitizeName(msg.name, prevMeta.name);
      ws.serializeAttachment({ ...prevMeta, name } satisfies SocketMeta);
      const existing = this.entries.get(prevMeta.id);
      if (existing) {
        existing.name = name;
        existing.updatedAt = Date.now();
      } else {
        this.entries.set(prevMeta.id, {
          id: prevMeta.id,
          name,
          score: 0,
          bestScore: 0,
          online: true,
          updatedAt: Date.now()
        });
      }
      this.broadcast();
      return;
    }

    if (msg.type === 'score') {
      const liveScore = clampScore(msg.score);
      const bestScore = Math.max(clampScore(msg.bestScore), liveScore);
      const existing = this.entries.get(prevMeta.id);
      const nextBest = Math.max(existing?.bestScore ?? 0, bestScore);
      const nextScore = msg.phase === 'gameover' ? nextBest : liveScore;
      this.entries.set(prevMeta.id, {
        id: prevMeta.id,
        name: existing?.name ?? prevMeta.name,
        score: nextScore,
        bestScore: nextBest,
        online: true,
        updatedAt: Date.now()
      });
      this.pruneEntries();
      this.broadcast();
    }
  }

  async webSocketClose(): Promise<void> {
    this.broadcast();
  }

  async webSocketError(): Promise<void> {
    this.broadcast();
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const id = env.CANYON_LOBBY.idFromName('global-session');
    const stub = env.CANYON_LOBBY.get(id);
    return stub.fetch(request);
  }
};
