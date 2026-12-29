import { BIOME_CYCLE_SPAN, BIOME_CYCLE_START_SCORE } from './constants';

export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

export interface BiomeDefinition {
  index: number;
  id: string;
  name: string;
  minScore: number;
  skyTop: RgbColor;
  skyHorizon: RgbColor;
  fogColor: RgbColor;
  fogNear: number;
  fogFar: number;
  waterShallow: RgbColor;
  waterDeep: RgbColor;
  waterFoam: number;
  sunColor: RgbColor;
  sunIntensity: number;
  hemiSky: RgbColor;
  hemiGround: RgbColor;
  hemiIntensity: number;
  bankGrass: RgbColor;
  cliffRock: RgbColor;
  canyonWidth: number;
  // Feature weights 0..1
  willows: number;
  wildflowers: number;
  deer: number;
  gorgeCliffs: number;
  leftWaterfall: number;
  rightWaterfall: number;
  stoneBridge: number;
  parrots: number;
  rapidsFoam: number;
  brownBear: number;
  singleRainbow: number;
  doubleRainbow: number;
  jungleCanopy: number;
  godRays: number;
  lilyPads: number;
  snowPeaks: number;
  swans: number;
  birdFlock: number;
}

function hex(h: number): RgbColor {
  return {
    r: ((h >> 16) & 255) / 255,
    g: ((h >> 8) & 255) / 255,
    b: (h & 255) / 255
  };
}

export const BIOMES: readonly BiomeDefinition[] = [
  // 0: 0-6 Suối rừng nắng sớm
  {
    index: 0,
    id: 'forest-stream',
    name: 'Sunlit Forest Stream',
    minScore: 0,
    skyTop: hex(0x4eaee8),
    skyHorizon: hex(0xdaf3ff),
    fogColor: hex(0xbce8df),
    fogNear: 24,
    fogFar: 92,
    waterShallow: hex(0x28b8a0),
    waterDeep: hex(0x116b68),
    waterFoam: 0.14,
    sunColor: hex(0xfff4d6),
    sunIntensity: 1.85,
    hemiSky: hex(0xb6e8ff),
    hemiGround: hex(0x3f7a4a),
    hemiIntensity: 1.05,
    bankGrass: hex(0x48a842),
    cliffRock: hex(0x6e766b),
    canyonWidth: 16.5,
    willows: 1,
    wildflowers: 1,
    deer: 1,
    gorgeCliffs: 0.2,
    leftWaterfall: 0,
    rightWaterfall: 0,
    stoneBridge: 0,
    parrots: 0,
    rapidsFoam: 0,
    brownBear: 0,
    singleRainbow: 0,
    doubleRainbow: 0,
    jungleCanopy: 0,
    godRays: 0.15,
    lilyPads: 0,
    snowPeaks: 0,
    swans: 0,
    birdFlock: 0
  },
  // 1: 7-13 Hẻm đá & cầu vòm
  {
    index: 1,
    id: 'mossy-gorge',
    name: 'Mossy Gorge & Stone Arch',
    minScore: 7,
    skyTop: hex(0x3e96d8),
    skyHorizon: hex(0xbfe4f2),
    fogColor: hex(0xa2d4d8),
    fogNear: 22,
    fogFar: 86,
    waterShallow: hex(0x1d9fb0),
    waterDeep: hex(0x0c4c64),
    waterFoam: 0.25,
    sunColor: hex(0xffeacc),
    sunIntensity: 1.75,
    hemiSky: hex(0xa5d8f3),
    hemiGround: hex(0x3d5c4c),
    hemiIntensity: 1.0,
    bankGrass: hex(0x3a8b48),
    cliffRock: hex(0x5d6766),
    canyonWidth: 14.5,
    willows: 0.25,
    wildflowers: 0.2,
    deer: 0,
    gorgeCliffs: 1,
    leftWaterfall: 1,
    rightWaterfall: 0,
    stoneBridge: 1,
    parrots: 1,
    rapidsFoam: 0.2,
    brownBear: 0,
    singleRainbow: 0,
    doubleRainbow: 0,
    jungleCanopy: 0,
    godRays: 0.2,
    lilyPads: 0,
    snowPeaks: 0,
    swans: 0,
    birdFlock: 0
  },
  // 2: 14-20 Ghềnh nước xiết & cầu vồng
  {
    index: 2,
    id: 'rapids-rainbow',
    name: 'White-Water Rapids & Rainbow',
    minScore: 14,
    skyTop: hex(0x319ce8),
    skyHorizon: hex(0xcdf0ff),
    fogColor: hex(0xb5e6f4),
    fogNear: 24,
    fogFar: 92,
    waterShallow: hex(0x2ec4d6),
    waterDeep: hex(0x106a8a),
    waterFoam: 0.72,
    sunColor: hex(0xfff5db),
    sunIntensity: 1.95,
    hemiSky: hex(0xbfe8ff),
    hemiGround: hex(0x4c7c58),
    hemiIntensity: 1.1,
    bankGrass: hex(0x4ba64c),
    cliffRock: hex(0x6e6960),
    canyonWidth: 16.0,
    willows: 0.2,
    wildflowers: 0.3,
    deer: 0,
    gorgeCliffs: 0.75,
    leftWaterfall: 0.5,
    rightWaterfall: 0,
    stoneBridge: 0,
    parrots: 0.2,
    rapidsFoam: 1,
    brownBear: 1,
    singleRainbow: 1,
    doubleRainbow: 0,
    jungleCanopy: 0,
    godRays: 0.25,
    lilyPads: 0,
    snowPeaks: 0.15,
    swans: 0,
    birdFlock: 0
  },
  // 3: 21-27 Rừng cổ thụ nguyên sinh
  {
    index: 3,
    id: 'ancient-jungle',
    name: 'Ancient Jungle Canopy',
    minScore: 21,
    skyTop: hex(0x2c8369),
    skyHorizon: hex(0x9be0ba),
    fogColor: hex(0x88cba8),
    fogNear: 20,
    fogFar: 80,
    waterShallow: hex(0x1ca382),
    waterDeep: hex(0x0b4c42),
    waterFoam: 0.16,
    sunColor: hex(0xffe7a8),
    sunIntensity: 1.8,
    hemiSky: hex(0x9fe0b0),
    hemiGround: hex(0x2a5732),
    hemiIntensity: 0.98,
    bankGrass: hex(0x2d8a3c),
    cliffRock: hex(0x4a5b48),
    canyonWidth: 14.0,
    willows: 0.6,
    wildflowers: 0.4,
    deer: 0,
    gorgeCliffs: 0.3,
    leftWaterfall: 0,
    rightWaterfall: 0,
    stoneBridge: 0,
    parrots: 0.6,
    rapidsFoam: 0,
    brownBear: 0,
    singleRainbow: 0,
    doubleRainbow: 0,
    jungleCanopy: 1,
    godRays: 1,
    lilyPads: 0.2,
    snowPeaks: 0,
    swans: 0,
    birdFlock: 0
  },
  // 4: 28-35 Hồ núi mở rộng
  {
    index: 4,
    id: 'alpine-lake',
    name: 'Alpine Emerald Lake',
    minScore: 28,
    skyTop: hex(0x3a8fe0),
    skyHorizon: hex(0xd4f2ff),
    fogColor: hex(0xbee8f4),
    fogNear: 28,
    fogFar: 108,
    waterShallow: hex(0x1cc4a5),
    waterDeep: hex(0x0b7375),
    waterFoam: 0.1,
    sunColor: hex(0xfff9e8),
    sunIntensity: 1.9,
    hemiSky: hex(0xc7ecff),
    hemiGround: hex(0x498468),
    hemiIntensity: 1.15,
    bankGrass: hex(0x52ad56),
    cliffRock: hex(0x7d8a96),
    canyonWidth: 23.5,
    willows: 0.35,
    wildflowers: 0.55,
    deer: 0.2,
    gorgeCliffs: 0.1,
    leftWaterfall: 0,
    rightWaterfall: 0,
    stoneBridge: 0,
    parrots: 0,
    rapidsFoam: 0,
    brownBear: 0,
    singleRainbow: 0,
    doubleRainbow: 0,
    jungleCanopy: 0,
    godRays: 0.15,
    lilyPads: 1,
    snowPeaks: 1,
    swans: 1,
    birdFlock: 0.2
  },
  // 5: 36+ Vịnh thác đôi & cầu vồng kép
  {
    index: 5,
    id: 'twin-waterfalls',
    name: 'Twin Waterfalls & Double Rainbow',
    minScore: 36,
    skyTop: hex(0x2890e8),
    skyHorizon: hex(0xd6f4ff),
    fogColor: hex(0xb6e8f6),
    fogNear: 25,
    fogFar: 98,
    waterShallow: hex(0x22c8d0),
    waterDeep: hex(0x0d5c86),
    waterFoam: 0.52,
    sunColor: hex(0xfff6d2),
    sunIntensity: 2.05,
    hemiSky: hex(0xc4eeff),
    hemiGround: hex(0x3e7d62),
    hemiIntensity: 1.15,
    bankGrass: hex(0x44ad4f),
    cliffRock: hex(0x63737c),
    canyonWidth: 19.5,
    willows: 0.4,
    wildflowers: 0.65,
    deer: 0,
    gorgeCliffs: 0.85,
    leftWaterfall: 1,
    rightWaterfall: 1,
    stoneBridge: 0.2,
    parrots: 0.4,
    rapidsFoam: 0.65,
    brownBear: 0,
    singleRainbow: 0,
    doubleRainbow: 1,
    jungleCanopy: 0,
    godRays: 0.5,
    lilyPads: 0.3,
    snowPeaks: 0.75,
    swans: 0.3,
    birdFlock: 1
  }
];

export interface BiomeBlendResult {
  primaryIndex: number;
  secondaryIndex: number;
  blendAlpha: number;
  radianceBoost: number;
  blended: BiomeDefinition;
}

export function getBiomeIndexForScore(score: number): number {
  const s = Math.max(0, Math.floor(score));
  if (s < 7) return 0;
  if (s < 14) return 1;
  if (s < 21) return 2;
  if (s < 28) return 3;
  if (s < 36) return 4;
  if (s < BIOME_CYCLE_START_SCORE) return 5;
  const cycleStep = Math.floor((s - BIOME_CYCLE_START_SCORE) / BIOME_CYCLE_SPAN);
  return cycleStep % BIOMES.length;
}

export function getRadianceBoostForScore(score: number): number {
  if (score < BIOME_CYCLE_START_SCORE) return 0;
  const cycles = 1 + Math.floor((score - BIOME_CYCLE_START_SCORE) / (BIOME_CYCLE_SPAN * BIOMES.length));
  return Math.min(0.28, cycles * 0.14);
}

function lerpNum(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpRgb(a: RgbColor, b: RgbColor, t: number, boost = 0): RgbColor {
  const mult = 1 + boost * 0.25;
  return {
    r: Math.min(1, lerpNum(a.r, b.r, t) * mult),
    g: Math.min(1, lerpNum(a.g, b.g, t) * mult),
    b: Math.min(1, lerpNum(a.b, b.b, t) * mult)
  };
}

export function blendBiomes(a: BiomeDefinition, b: BiomeDefinition, t: number, radianceBoost = 0): BiomeDefinition {
  const k = Math.max(0, Math.min(1, t));
  return {
    index: k < 0.5 ? a.index : b.index,
    id: k < 0.5 ? a.id : b.id,
    name: k < 0.5 ? a.name : b.name,
    minScore: k < 0.5 ? a.minScore : b.minScore,
    skyTop: lerpRgb(a.skyTop, b.skyTop, k, radianceBoost),
    skyHorizon: lerpRgb(a.skyHorizon, b.skyHorizon, k, radianceBoost),
    fogColor: lerpRgb(a.fogColor, b.fogColor, k, radianceBoost * 0.5),
    fogNear: lerpNum(a.fogNear, b.fogNear, k),
    fogFar: lerpNum(a.fogFar, b.fogFar, k),
    waterShallow: lerpRgb(a.waterShallow, b.waterShallow, k, radianceBoost * 0.5),
    waterDeep: lerpRgb(a.waterDeep, b.waterDeep, k, radianceBoost * 0.4),
    waterFoam: lerpNum(a.waterFoam, b.waterFoam, k),
    sunColor: lerpRgb(a.sunColor, b.sunColor, k, radianceBoost),
    sunIntensity: lerpNum(a.sunIntensity, b.sunIntensity, k) * (1 + radianceBoost * 0.5),
    hemiSky: lerpRgb(a.hemiSky, b.hemiSky, k, radianceBoost * 0.4),
    hemiGround: lerpRgb(a.hemiGround, b.hemiGround, k),
    hemiIntensity: lerpNum(a.hemiIntensity, b.hemiIntensity, k),
    bankGrass: lerpRgb(a.bankGrass, b.bankGrass, k, radianceBoost * 0.3),
    cliffRock: lerpRgb(a.cliffRock, b.cliffRock, k),
    canyonWidth: lerpNum(a.canyonWidth, b.canyonWidth, k),
    willows: lerpNum(a.willows, b.willows, k),
    wildflowers: lerpNum(a.wildflowers, b.wildflowers, k),
    deer: lerpNum(a.deer, b.deer, k),
    gorgeCliffs: lerpNum(a.gorgeCliffs, b.gorgeCliffs, k),
    leftWaterfall: lerpNum(a.leftWaterfall, b.leftWaterfall, k),
    rightWaterfall: lerpNum(a.rightWaterfall, b.rightWaterfall, k),
    stoneBridge: lerpNum(a.stoneBridge, b.stoneBridge, k),
    parrots: lerpNum(a.parrots, b.parrots, k),
    rapidsFoam: lerpNum(a.rapidsFoam, b.rapidsFoam, k),
    brownBear: lerpNum(a.brownBear, b.brownBear, k),
    singleRainbow: lerpNum(a.singleRainbow, b.singleRainbow, k),
    doubleRainbow: lerpNum(a.doubleRainbow, b.doubleRainbow, k),
    jungleCanopy: lerpNum(a.jungleCanopy, b.jungleCanopy, k),
    godRays: lerpNum(a.godRays, b.godRays, k),
    lilyPads: lerpNum(a.lilyPads, b.lilyPads, k),
    snowPeaks: lerpNum(a.snowPeaks, b.snowPeaks, k),
    swans: lerpNum(a.swans, b.swans, k),
    birdFlock: lerpNum(a.birdFlock, b.birdFlock, k)
  };
}

/**
 * Evaluates smooth biome state at a continuous score progress (or discrete score).
 */
export function evaluateBiomeAtScore(score: number): BiomeBlendResult {
  const primaryIndex = getBiomeIndexForScore(score);
  const radianceBoost = getRadianceBoostForScore(score);
  const primary = BIOMES[primaryIndex];
  return {
    primaryIndex,
    secondaryIndex: primaryIndex,
    blendAlpha: 0,
    radianceBoost,
    blended: blendBiomes(primary, primary, 0, radianceBoost)
  };
}
