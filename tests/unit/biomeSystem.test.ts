import { describe, expect, it } from 'vitest';
import {
  BIOMES,
  blendBiomes,
  getBiomeIndexForScore,
  getRadianceBoostForScore
} from '../../src/game/biomeSystem';

describe('biomeSystem boundaries and blending', () => {
  it('locks all score boundaries to Canyon (index 1)', () => {
    for (const s of [0, 6, 7, 13, 14, 20, 21, 27, 28, 35, 36, 47]) {
      expect(getBiomeIndexForScore(s)).toBe(1);
    }
  });

  it('keeps Canyon after score 48 with increased radiance boost', () => {
    expect(getRadianceBoostForScore(47)).toBe(0);
    expect(getBiomeIndexForScore(48)).toBe(1);
    expect(getRadianceBoostForScore(48)).toBeGreaterThan(0);
    expect(getBiomeIndexForScore(56)).toBe(1);
    expect(getBiomeIndexForScore(64)).toBe(1);
  });

  it('interpolates biome lighting, fog, and feature weights smoothly', () => {
    const mid = blendBiomes(BIOMES[0], BIOMES[1], 0.5, 0);
    expect(mid.fogNear).toBeCloseTo((BIOMES[0].fogNear + BIOMES[1].fogNear) / 2, 5);
    expect(mid.leftWaterfall).toBeCloseTo(0.5, 5);
    expect(mid.stoneBridge).toBeCloseTo(0.5, 5);
    expect(mid.deer).toBeCloseTo(0.5, 5);
  });
});
