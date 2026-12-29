import { describe, expect, it } from 'vitest';
import {
  BASE_FORWARD_SPEED,
  BIRD_START_Y,
  CEILING_HARD_Y,
  CEILING_SOFT_Y,
  FIXED_DT,
  GRAVITY,
  MAX_FALL_SPEED,
  MAX_RISE_SPEED,
  TAP_IMPULSE
} from '../../src/game/constants';
import {
  applyTapImpulse,
  bufferTap,
  createBirdPhysicsState,
  resetBirdPhysics,
  stepPlayingPhysics,
  stepSinglePhysicsTick
} from '../../src/game/physics';

describe('physics simulation', () => {
  it('applies gravity and clamps maximum fall speed', () => {
    const bird = createBirdPhysicsState();
    bird.y = 10;
    bird.vy = 0;

    stepSinglePhysicsTick(bird, BASE_FORWARD_SPEED, FIXED_DT);
    expect(bird.vy).toBeCloseTo(GRAVITY * FIXED_DT, 5);
    expect(bird.y).toBeLessThan(10);

    // Fall for 2 seconds -> must clamp cleanly at MAX_FALL_SPEED
    for (let i = 0; i < 120; i++) {
      stepSinglePhysicsTick(bird, BASE_FORWARD_SPEED, FIXED_DT);
    }
    expect(bird.vy).toBe(MAX_FALL_SPEED);
  });

  it('applies tap impulse and never exceeds MAX_RISE_SPEED even when spammed', () => {
    const bird = createBirdPhysicsState();
    applyTapImpulse(bird);
    expect(bird.vy).toBe(TAP_IMPULSE);
    expect(bird.vy).toBeLessThanOrEqual(MAX_RISE_SPEED);

    // Spam tap 20 times in a row -> velocity remains bounded
    for (let i = 0; i < 20; i++) {
      bufferTap(bird);
      stepSinglePhysicsTick(bird, BASE_FORWARD_SPEED, FIXED_DT);
      expect(bird.vy).toBeLessThanOrEqual(MAX_RISE_SPEED);
      expect(Number.isFinite(bird.y)).toBe(true);
    }
  });

  it('enforces ceiling soft-clamp and hard ceiling limit', () => {
    const bird = createBirdPhysicsState();
    bird.y = CEILING_SOFT_Y + 0.3;
    bird.vy = TAP_IMPULSE;

    // Soft-clamp damps upward velocity above CEILING_SOFT_Y
    stepSinglePhysicsTick(bird, BASE_FORWARD_SPEED, FIXED_DT);
    expect(bird.vy).toBeLessThan(TAP_IMPULSE);

    // Repeated tapping near ceiling must never exceed CEILING_HARD_Y
    for (let i = 0; i < 40; i++) {
      bufferTap(bird);
      stepSinglePhysicsTick(bird, BASE_FORWARD_SPEED, FIXED_DT);
      expect(bird.y).toBeLessThanOrEqual(CEILING_HARD_Y);
    }
  });

  it('clamps large frame dt spikes (<= 0.05s) and consumes 80ms tap buffer', () => {
    const bird = createBirdPhysicsState();
    bufferTap(bird);

    // Huge lag spike of 1.5s must be clamped to MAX_FRAME_DT (0.05s -> 3 fixed ticks at 60Hz)
    const res = stepPlayingPhysics(bird, 1.5, BASE_FORWARD_SPEED);
    expect(res.ticks).toBe(3);
    expect(res.tapped).toBe(true);
    expect(Number.isFinite(bird.y)).toBe(true);
    expect(Number.isFinite(bird.z)).toBe(true);
  });

  it('resets all kinematics cleanly on resetBirdPhysics', () => {
    const bird = createBirdPhysicsState();
    bufferTap(bird);
    stepPlayingPhysics(bird, 0.05, BASE_FORWARD_SPEED);
    expect(bird.z).toBeLessThan(0);

    resetBirdPhysics(bird);
    expect(bird.y).toBe(BIRD_START_Y);
    expect(bird.z).toBe(0);
    expect(bird.vy).toBe(0);
    expect(bird.tapBufferTimer).toBe(0);
    expect(bird.accumulator).toBe(0);
    expect(bird.elapsed).toBe(0);
  });
});
