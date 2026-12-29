import { describe, expect, it } from 'vitest';
import { checkBirdCollision, evaluateScoreGates } from '../../src/game/collision';
import {
  BIRD_HITBOX_RADIUS,
  BIRD_VISUAL_RADIUS,
  MIN_BIRD_Y,
  PIPE_FLANGE_HEIGHT,
  PIPE_FLANGE_RADIUS,
  PIPE_RADIUS
} from '../../src/game/constants';
import type { PipeData } from '../../src/game/pipeGenerator';

function makePipe(z: number, gapY = 5.5, gapSize = 4.2): PipeData {
  return {
    id: 1,
    index: 0,
    z,
    gapY,
    gapSize,
    radius: PIPE_RADIUS,
    flangeRadius: PIPE_FLANGE_RADIUS,
    flangeHeight: PIPE_FLANGE_HEIGHT,
    elbowSide: 1,
    passed: false
  };
}

describe('forgiving hitbox collision and score gates', () => {
  it('uses a forgiving sphere hitbox 15-20% smaller than visual bird body', () => {
    const reduction = 1 - BIRD_HITBOX_RADIUS / BIRD_VISUAL_RADIUS;
    expect(reduction).toBeGreaterThanOrEqual(0.15);
    expect(reduction).toBeLessThanOrEqual(0.22);
  });

  it('passes safely through center of gap and survives a light wing/visual graze', () => {
    const pipe = makePipe(-20, 5.5, 4.2);
    const gapTop = pipe.gapY + pipe.gapSize * 0.5; // 7.6
    const gapBottom = pipe.gapY - pipe.gapSize * 0.5; // 3.4

    // Center of gap
    expect(checkBirdCollision(5.5, -20, [pipe]).hit).toBe(false);

    // Wing / visual-body outer edge graze near upper mouth (within visual radius 0.56 but outside forgiving hitbox 0.45)
    const grazeY = gapTop - 0.5; // 7.1 -> distance to gapTop+0.04 is 0.54 > 0.45 hitbox, < 0.56 visual!
    expect(checkBirdCollision(grazeY, -20, [pipe]).hit).toBe(false);

    // Same near bottom mouth
    const lowGrazeY = gapBottom + 0.5;
    expect(checkBirdCollision(lowGrazeY, -20, [pipe]).hit).toBe(false);
  });

  it('reliably detects solid body contact with top pipe, bottom pipe, and water', () => {
    const pipe = makePipe(-20, 5.5, 4.2);
    const gapTop = pipe.gapY + pipe.gapSize * 0.5; // 7.6
    const gapBottom = pipe.gapY - pipe.gapSize * 0.5; // 3.4

    const topHit = checkBirdCollision(gapTop - 0.1, -20, [pipe]);
    expect(topHit.hit).toBe(true);
    expect(topHit.target).toBe('top-pipe');

    const bottomHit = checkBirdCollision(gapBottom + 0.1, -20, [pipe]);
    expect(bottomHit.hit).toBe(true);
    expect(bottomHit.target).toBe('bottom-pipe');

    const waterHit = checkBirdCollision(MIN_BIRD_Y - 0.05, -5, [pipe]);
    expect(waterHit.hit).toBe(true);
    expect(waterHit.target).toBe('water');
  });

  it('increments score gate strictly once when crossing pipe center Z', () => {
    const pipe = makePipe(-20);

    // Before crossing center
    expect(evaluateScoreGates(-19.5, [pipe])).toHaveLength(0);
    expect(pipe.passed).toBe(false);

    // Exact cross
    const firstCross = evaluateScoreGates(-20.0, [pipe]);
    expect(firstCross).toHaveLength(1);
    expect(pipe.passed).toBe(true);

    // Further frames must NOT score again
    expect(evaluateScoreGates(-20.5, [pipe])).toHaveLength(0);
    expect(evaluateScoreGates(-25.0, [pipe])).toHaveLength(0);
  });
});
