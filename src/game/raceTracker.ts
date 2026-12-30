export interface LeaderboardEntry {
  id: string;
  name: string;
  score: number;
  bestScore: number;
  online: boolean;
  isBot?: boolean;
}

export interface RankedLeaderboardEntry extends LeaderboardEntry {
  rank: number;
}

export interface NextRivalInfo {
  rank: number;
  name: string;
  score: number;
  pipesToPass: number;
}

export interface OvertakeEvent {
  rivalName: string;
  newRank: number;
  id: number;
}

export interface KartRaceState {
  rank: number;
  totalRacers: number;
  nextRival: NextRivalInfo | null;
  isLeader: boolean;
  overtakeEvent: OvertakeEvent | null;
}

export const DEFAULT_GHOST_RIVALS: readonly LeaderboardEntry[] = [
  { id: 'bot-1', name: 'Mina', score: 2, bestScore: 2, online: true, isBot: true },
  { id: 'bot-2', name: 'Tuan', score: 5, bestScore: 5, online: true, isBot: true },
  { id: 'bot-3', name: 'Khai', score: 8, bestScore: 8, online: true, isBot: true },
  { id: 'bot-4', name: 'Linh', score: 12, bestScore: 12, online: true, isBot: true },
  { id: 'bot-5', name: 'Duc', score: 17, bestScore: 17, online: true, isBot: true },
  { id: 'bot-6', name: 'Vy', score: 23, bestScore: 23, online: true, isBot: true },
  { id: 'bot-7', name: 'Phong', score: 31, bestScore: 31, online: true, isBot: true },
  { id: 'bot-8', name: 'Ace', score: 42, bestScore: 42, online: true, isBot: true }
];

export function buildRankedLeaderboard(
  entries: readonly LeaderboardEntry[],
  self: LeaderboardEntry
): RankedLeaderboardEntry[] {
  const byId = new Map<string, LeaderboardEntry>();
  for (const e of entries) {
    if (!e.id || e.id === self.id) continue;
    byId.set(e.id, e);
  }
  byId.set(self.id, self);

  const sorted = Array.from(byId.values()).sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (b.bestScore !== a.bestScore) return b.bestScore - a.bestScore;
    if (a.id === self.id) return -1;
    if (b.id === self.id) return 1;
    return a.name.localeCompare(b.name);
  });

  return sorted.map((entry, idx) => ({
    ...entry,
    rank: idx + 1
  }));
}

export function evaluateKartRace(
  prevRank: number | null,
  currentScore: number,
  selfBest: number,
  selfId: string,
  selfName: string,
  rivals: readonly LeaderboardEntry[],
  nextEventId: number
): KartRaceState {
  const safeScore = Math.max(0, Math.floor(currentScore));
  const safeBest = Math.max(safeScore, Math.floor(selfBest));

  const ranked = buildRankedLeaderboard(rivals, {
    id: selfId,
    name: selfName,
    score: safeScore,
    bestScore: safeBest,
    online: true
  });

  const selfIdx = ranked.findIndex((e) => e.id === selfId);
  const rank = selfIdx >= 0 ? selfIdx + 1 : ranked.length;
  const totalRacers = ranked.length;
  const isLeader = rank === 1;

  let nextRival: NextRivalInfo | null = null;
  if (selfIdx > 0) {
    const ahead = ranked[selfIdx - 1];
    nextRival = {
      rank: ahead.rank,
      name: ahead.name,
      score: ahead.score,
      pipesToPass: Math.max(1, ahead.score - safeScore + 1)
    };
  }

  let overtakeEvent: OvertakeEvent | null = null;
  if (prevRank !== null && rank < prevRank && selfIdx < ranked.length - 1) {
    const passed = ranked[selfIdx + 1];
    overtakeEvent = {
      rivalName: passed.name,
      newRank: rank,
      id: nextEventId
    };
  }

  return {
    rank,
    totalRacers,
    nextRival,
    isLeader,
    overtakeEvent
  };
}
