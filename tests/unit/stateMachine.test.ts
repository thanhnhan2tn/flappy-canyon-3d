import { describe, expect, it } from 'vitest';
import {
  beginDying,
  createStateMachine,
  finishDying,
  incrementScore,
  pauseGame,
  resetForReplay,
  resumeGame,
  startPlaying
} from '../../src/game/stateMachine';

describe('game state machine and instant replay reset', () => {
  it('handles valid lifecycle transitions and rejects invalid ones', () => {
    const sm = createStateMachine(5);
    expect(sm.phase).toBe('ready');
    expect(sm.bestScore).toBe(5);

    // Cannot pause or die while ready
    expect(pauseGame(sm)).toBe(false);
    expect(beginDying(sm)).toBe(false);

    // ready -> playing
    expect(startPlaying(sm)).toBe(true);
    expect(sm.phase).toBe('playing');
    expect(sm.runCount).toBe(1);

    // playing -> paused -> playing
    expect(pauseGame(sm)).toBe(true);
    expect(sm.phase).toBe('paused');
    expect(incrementScore(sm)).toBe(false); // cannot score while paused
    expect(resumeGame(sm)).toBe(true);
    expect(sm.phase).toBe('playing');

    // Score increments and updates bestScore
    for (let i = 0; i < 7; i++) {
      incrementScore(sm);
    }
    expect(sm.score).toBe(7);
    expect(sm.bestScore).toBe(7);

    // playing -> dying -> gameover
    expect(beginDying(sm, 'hitstop')).toBe(true);
    expect(sm.phase).toBe('dying');
    expect(sm.dyingStage).toBe('hitstop');
    expect(incrementScore(sm)).toBe(false);

    expect(finishDying(sm)).toBe(true);
    expect(sm.phase).toBe('gameover');
    expect(sm.dyingStage).toBe('none');
  });

  it('cleanly resets score, timers, and phase on instant replay while preserving bestScore', () => {
    const sm = createStateMachine(2);
    startPlaying(sm);
    for (let i = 0; i < 6; i++) incrementScore(sm);
    beginDying(sm, 'splat');
    sm.dyingTimer = 0.32;
    finishDying(sm);

    resetForReplay(sm);
    expect(sm.phase).toBe('ready');
    expect(sm.score).toBe(0);
    expect(sm.bestScore).toBe(6);
    expect(sm.dyingStage).toBe('none');
    expect(sm.dyingTimer).toBe(0);
  });
});
