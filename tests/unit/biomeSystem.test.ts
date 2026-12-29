import { describe, expect, it } from 'vitest';
import {
  BIOMES,
  blendBiomes,
  getBiomeIndexForScore,
  getRadianceBoostForScore
} from '../../src/game/biomeSystem';

describe('biomeSystem boundaries and blending', () => {
  it('maps exact score boundaries 0, 7, 14, 21, 28, 36 to the 6 biomes', () => {
    expect(getBiomeIndexForScore(0)).toBe(0);
    expect(getBiomeIndexForScore(6)).toBe(0);

    expect(getBiomeIndexForScore(7)).toBe(1);
    expect(getBiomeIndexForScore(13)).toBe(1);

    expect(getBiomeIndexForScore(14)).toBe(2);
    expect(getBiomeIndexForScore(20)).toBe(2);

    expect(getBiomeIndexForScore(21)).toBe(3);
    expect(getBiomeIndexForScore(27)).toBe(3);

    expect(getBiomeIndexForScore(28)).toBe(4);
    expect(getBiomeIndexForScore(35)).toBe(4);

    expect(getBiomeIndexForScore(36)).toBe(5);
    expect(getBiomeIndexForScore(47)).toBe(5);
  });

  it('cycles back smoothly after score 48 with increased radiance boost', () => {
    expect(getRadianceBoostForScore(47)).toBe(0);
    expect(getBiomeIndexForScore(48)).toBe(0);
    expect(getRadianceBoostForScore(48)).toBeGreaterThan(0);
    expect(getBiomeIndexForScore(56)).toBe(1);
    expect(getBiomeIndexForScore(64)).toBe(2);
  });

  it('interpolates biome lighting, fog, and feature weights smoothly', () => {
    const mid = blendBiomes(BIOMES[0], BIOMES[1], 0.5, 0);
    expect(mid.fogNear).toBeCloseTo((BIOMES[0].fogNear + BIOMES[1].fogNear) / 2, 5);
    expect(mid.leftWaterfall).toBeCloseTo(0.5, 5);
    expect(mid.stoneBridge).toBeCloseTo(0.5, 5);
    expect(mid.deer).toBeCloseTo(0.5, 5);
  });
});
