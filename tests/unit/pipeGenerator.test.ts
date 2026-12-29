import { describe, expect, it } from 'vitest';
import {
  BASE_FORWARD_SPEED,
  MAX_FORWARD_SPEED,
  MID_FORWARD_SPEED,
  PIPE_SPACING
} from '../../src/game/constants';
import {
  getForwardSpeedForScore,
  PipeGenerator,
  verifyTransitionReachable
} from '../../src/game/pipeGenerator';

describe('pipeGenerator and reachability invariant', () => {
  it('generates deterministic sequences for the same seed', () => {
    const a = new PipeGenerator(12345);
    const b = new PipeGenerator(12345);
    for (let i = 0; i < 30; i++) {
      const pa = a.generateNext();
      const pb = b.generateNext();
      expect(pa.gapY).toBe(pb.gapY);
      expect(pa.gapSize).toBe(pb.gapSize);
      expect(pa.z).toBe(pb.z);
    }
  });

  it('maintains base rhythm ~1.0-1.15s/pipe and caps speed mildly after 20 and 40', () => {
    const baseRhythm = PIPE_SPACING / getForwardSpeedForScore(0);
    expect(baseRhythm).toBeGreaterThanOrEqual(1.0);
    expect(baseRhythm).toBeLessThanOrEqual(1.15);

    expect(getForwardSpeedForScore(0)).toBe(BASE_FORWARD_SPEED);
    expect(getForwardSpeedForScore(19)).toBe(BASE_FORWARD_SPEED);
    expect(getForwardSpeedForScore(30)).toBeGreaterThan(BASE_FORWARD_SPEED);
    expect(getForwardSpeedForScore(40)).toBe(MID_FORWARD_SPEED);
    expect(getForwardSpeedForScore(100)).toBe(MAX_FORWARD_SPEED);
    expect(getForwardSpeedForScore(500)).toBe(MAX_FORWARD_SPEED);
  });

  it('Reachability Invariant: 1,000 consecutive pipes x 5 seeds are 100% physically reachable', () => {
    const seeds = [12345, 77777, 99991, 424242, 8675309];

    for (const seed of seeds) {
      const gen = new PipeGenerator(seed);
      let prev = gen.generateNext();
      for (let i = 1; i < 1000; i++) {
        const next = gen.generateNext();
        const speed = getForwardSpeedForScore(i);
        const reachableAtActualSpeed = verifyTransitionReachable(prev, next, speed);
        const reachableAtMaxSpeed = verifyTransitionReachable(prev, next, MAX_FORWARD_SPEED);
        expect(reachableAtActualSpeed, `seed=${seed} pipe ${i - 1}->${i} failed at actual speed`).toBe(true);
        expect(reachableAtMaxSpeed, `seed=${seed} pipe ${i - 1}->${i} failed at max speed`).toBe(true);
        prev = next;
      }
    }
  });
});
