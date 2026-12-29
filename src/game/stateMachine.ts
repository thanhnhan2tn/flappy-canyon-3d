export type GamePhase = 'ready' | 'playing' | 'dying' | 'gameover' | 'paused';

export type DyingStage = 'none' | 'hitstop' | 'splat' | 'fall' | 'splash';

export interface GameStateMachine {
  phase: GamePhase;
  previousPhase: GamePhase;
  dyingStage: DyingStage;
  dyingTimer: number;
  score: number;
  bestScore: number;
  runCount: number;
}

export function createStateMachine(initialBestScore = 0): GameStateMachine {
  return {
    phase: 'ready',
    previousPhase: 'ready',
    dyingStage: 'none',
    dyingTimer: 0,
    score: 0,
    bestScore: Math.max(0, Math.floor(initialBestScore)),
    runCount: 0
  };
}

export function canTransition(from: GamePhase, to: GamePhase): boolean {
  if (from === to) return false;
  switch (from) {
    case 'ready':
      return to === 'playing';
    case 'playing':
      return to === 'paused' || to === 'dying';
    case 'paused':
      return to === 'playing' || to === 'ready';
    case 'dying':
      return to === 'gameover' || to === 'ready';
    case 'gameover':
      return to === 'ready' || to === 'playing';
    default:
      return false;
  }
}

export function transitionPhase(sm: GameStateMachine, to: GamePhase): boolean {
  if (!canTransition(sm.phase, to)) {
    return false;
  }
  sm.previousPhase = sm.phase;
  sm.phase = to;
  if (to === 'playing' && sm.previousPhase === 'ready') {
    sm.runCount += 1;
  }
  if (to !== 'dying') {
    sm.dyingStage = 'none';
    sm.dyingTimer = 0;
  }
  return true;
}

export function startPlaying(sm: GameStateMachine): boolean {
  if (sm.phase === 'ready') {
    return transitionPhase(sm, 'playing');
  }
  if (sm.phase === 'paused') {
    return transitionPhase(sm, 'playing');
  }
  return false;
}

export function pauseGame(sm: GameStateMachine): boolean {
  if (sm.phase !== 'playing') return false;
  return transitionPhase(sm, 'paused');
}

export function resumeGame(sm: GameStateMachine): boolean {
  if (sm.phase !== 'paused') return false;
  return transitionPhase(sm, 'playing');
}

export function beginDying(sm: GameStateMachine, initialStage: DyingStage = 'hitstop'): boolean {
  if (sm.phase !== 'playing') return false;
  sm.previousPhase = sm.phase;
  sm.phase = 'dying';
  sm.dyingStage = initialStage;
  sm.dyingTimer = 0;
  return true;
}

export function finishDying(sm: GameStateMachine): boolean {
  if (sm.phase !== 'dying') return false;
  sm.previousPhase = 'dying';
  sm.phase = 'gameover';
  sm.dyingStage = 'none';
  sm.dyingTimer = 0;
  if (sm.score > sm.bestScore) {
    sm.bestScore = sm.score;
  }
  return true;
}

export function incrementScore(sm: GameStateMachine): boolean {
  if (sm.phase !== 'playing') return false;
  sm.score += 1;
  if (sm.score > sm.bestScore) {
    sm.bestScore = sm.score;
    return true; // new record
  }
  return false;
}

export function resetForReplay(sm: GameStateMachine): void {
  sm.previousPhase = sm.phase;
  sm.phase = 'ready';
  sm.dyingStage = 'none';
  sm.dyingTimer = 0;
  sm.score = 0;
}
