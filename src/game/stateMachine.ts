export type GamePhase = 'loading' | 'title' | 'ready' | 'playing' | 'dying' | 'gameover' | 'paused';

export type DyingStage = 'none' | 'hitstop' | 'splat' | 'fall' | 'splash';

export interface GameStateMachine {
  phase: GamePhase;
  previousPhase: GamePhase;
  dyingStage: DyingStage;
  dyingTimer: number;
  gameoverEnteredAt: number;
  score: number;
  bestScore: number;
  runCount: number;
}

export function createStateMachine(initialBestScore = 0, initialPhase: GamePhase = 'ready'): GameStateMachine {
  return {
    phase: initialPhase,
    previousPhase: initialPhase,
    dyingStage: 'none',
    dyingTimer: 0,
    gameoverEnteredAt: 0,
    score: 0,
    bestScore: Math.max(0, Math.floor(initialBestScore)),
    runCount: 0
  };
}

export function canTransition(from: GamePhase, to: GamePhase): boolean {
  if (from === to) return false;
  switch (from) {
    case 'loading':
      return to === 'title' || to === 'ready';
    case 'title':
      return to === 'ready' || to === 'playing';
    case 'ready':
      return to === 'playing' || to === 'title';
    case 'playing':
      return to === 'paused' || to === 'dying' || to === 'title';
    case 'paused':
      return to === 'playing' || to === 'ready' || to === 'title';
    case 'dying':
      return to === 'gameover' || to === 'ready' || to === 'title';
    case 'gameover':
      return to === 'ready' || to === 'playing' || to === 'title';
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
  if (to === 'playing' && (sm.previousPhase === 'ready' || sm.previousPhase === 'title')) {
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

export function finishDying(sm: GameStateMachine, nowMs = Date.now()): boolean {
  if (sm.phase !== 'dying') return false;
  sm.previousPhase = 'dying';
  sm.phase = 'gameover';
  sm.dyingStage = 'none';
  sm.dyingTimer = 0;
  sm.gameoverEnteredAt = nowMs;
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

export function enterTitle(sm: GameStateMachine): void {
  sm.previousPhase = sm.phase;
  sm.phase = 'title';
  sm.dyingStage = 'none';
  sm.dyingTimer = 0;
  sm.score = 0;
}
