import { describe, expect, it } from 'vitest';
import {
  buildRankedLeaderboard,
  evaluateKartRace,
  type LeaderboardEntry
} from '../../src/game/raceTracker';
import { sanitizePlayerName } from '../../src/game/storage';

const RIVALS: LeaderboardEntry[] = [
  { id: 'r1', name: 'Mina', score: 3, bestScore: 3, online: true },
  { id: 'r2', name: 'Tuan', score: 7, bestScore: 7, online: true },
  { id: 'r3', name: 'Ace', score: 12, bestScore: 12, online: true }
];

describe('sanitizePlayerName', () => {
  it('trims, strips unsafe characters, and clamps to 12 chars', () => {
    expect(sanitizePlayerName('  <Nhan>  1234567890  ')).toBe('Nhan 1234567');
    expect(sanitizePlayerName('   ', 'Pilot')).toBe('Pilot');
  });
});

describe('buildRankedLeaderboard', () => {
  it('dedupes self id, sorts descending by score, and assigns ranks', () => {
    const ranked = buildRankedLeaderboard(
      [...RIVALS, { id: 'me', name: 'OldMe', score: 1, bestScore: 1, online: true }],
      { id: 'me', name: 'Nhan', score: 8, bestScore: 8, online: true }
    );
    expect(ranked.map((r) => [r.rank, r.name, r.score])).toEqual([
      [1, 'Ace', 12],
      [2, 'Nhan', 8],
      [3, 'Tuan', 7],
      [4, 'Mina', 3]
    ]);
  });
});

describe('evaluateKartRace', () => {
  it('reports next rival and pipes needed to overtake', () => {
    const state = evaluateKartRace(null, 5, 5, 'me', 'Nhan', RIVALS, 1);
    expect(state.rank).toBe(3);
    expect(state.totalRacers).toBe(4);
    expect(state.isLeader).toBe(false);
    expect(state.nextRival).toEqual({
      rank: 2,
      name: 'Tuan',
      score: 7,
      pipesToPass: 3
    });
    expect(state.overtakeEvent).toBeNull();
  });

  it('emits overtake event when improving rank', () => {
    const state = evaluateKartRace(3, 8, 8, 'me', 'Nhan', RIVALS, 42);
    expect(state.rank).toBe(2);
    expect(state.overtakeEvent).toEqual({
      rivalName: 'Tuan',
      newRank: 2,
      id: 42
    });
  });

  it('marks leader when ranked #1', () => {
    const state = evaluateKartRace(2, 15, 15, 'me', 'Nhan', RIVALS, 7);
    expect(state.rank).toBe(1);
    expect(state.isLeader).toBe(true);
    expect(state.nextRival).toBeNull();
    expect(state.overtakeEvent?.rivalName).toBe('Ace');
  });
});
