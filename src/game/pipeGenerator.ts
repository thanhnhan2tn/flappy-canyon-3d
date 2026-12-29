import {
  BASE_FORWARD_SPEED,
  BIRD_HITBOX_RADIUS,
  CEILING_HARD_Y,
  FIRST_PIPE_DISTANCE,
  FIXED_DT,
  MAX_FORWARD_SPEED,
  MID_FORWARD_SPEED,
  MIN_BIRD_Y,
  PIPE_FLANGE_HEIGHT,
  PIPE_FLANGE_RADIUS,
  PIPE_GAP_BASE,
  PIPE_GAP_MIN,
  PIPE_MAX_GAP_Y,
  PIPE_MAX_STEP_DOWN,
  PIPE_MAX_STEP_UP,
  PIPE_MIN_GAP_Y,
  PIPE_RADIUS,
  PIPE_SPACING,
  SPEED_TIER_1_SCORE,
  SPEED_TIER_2_SCORE
} from './constants';
import {
  applyTapImpulse,
  clamp,
  createBirdPhysicsState,
  stepSinglePhysicsTick
} from './physics';

export interface PipeData {
  id: number;
  index: number;
  z: number;
  gapY: number;
  gapSize: number;
  radius: number;
  flangeRadius: number;
  flangeHeight: number;
  elbowSide: -1 | 1;
  passed: boolean;
}

export function createSeededRng(seed: number): () => number {
  let state = (seed >>> 0) || 1;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function getForwardSpeedForScore(score: number): number {
  const s = Math.max(0, score);
  if (s < SPEED_TIER_1_SCORE) {
    return BASE_FORWARD_SPEED;
  }
  if (s < SPEED_TIER_2_SCORE) {
    const t = (s - SPEED_TIER_1_SCORE) / (SPEED_TIER_2_SCORE - SPEED_TIER_1_SCORE);
    return BASE_FORWARD_SPEED + (MID_FORWARD_SPEED - BASE_FORWARD_SPEED) * t;
  }
  const t = clamp((s - SPEED_TIER_2_SCORE) / 20, 0, 1);
  return MID_FORWARD_SPEED + (MAX_FORWARD_SPEED - MID_FORWARD_SPEED) * t;
}

export function getGapSizeForScore(score: number): number {
  const t = clamp(score / 40, 0, 1);
  return PIPE_GAP_BASE - (PIPE_GAP_BASE - PIPE_GAP_MIN) * t;
}

/**
 * Verifies with actual 60Hz game physics whether a player exiting `prevPipe`
 * can safely fly through `nextPipe` without hitting either pipe, water, or ceiling.
 */
export function verifyTransitionReachable(
  prevPipe: Pick<PipeData, 'z' | 'gapY' | 'gapSize' | 'radius'>,
  nextPipe: Pick<PipeData, 'z' | 'gapY' | 'gapSize' | 'radius'>,
  speed: number = MAX_FORWARD_SPEED
): boolean {
  const distance = prevPipe.z - nextPipe.z;
  if (distance <= prevPipe.radius * 2) return false;

  const targetMargin = BIRD_HITBOX_RADIUS + 0.35;
  const targetLow = nextPipe.gapY - nextPipe.gapSize * 0.5 + targetMargin;
  const targetHigh = nextPipe.gapY + nextPipe.gapSize * 0.5 - targetMargin;
  if (targetLow >= targetHigh) return false;

  // Test starting from prevPipe gap center with realistic human tap strategies
  const startVelocities = [-1.5, 0, 1.5];
  const strategies: Array<{ aimOffset: number; vyCap: number; lookAhead: number }> = [
    { aimOffset: -0.65, vyCap: 2.5, lookAhead: 0.12 },
    { aimOffset: -0.45, vyCap: 3.5, lookAhead: 0.14 },
    { aimOffset: -0.25, vyCap: 5.0, lookAhead: 0.16 },
    { aimOffset: 0.0, vyCap: 6.2, lookAhead: 0.18 }
  ];

  for (const startVy of startVelocities) {
    for (const strat of strategies) {
      const sim = createBirdPhysicsState();
      sim.y = prevPipe.gapY;
      sim.z = prevPipe.z;
      sim.vy = startVy;

      const aimY = clamp(nextPipe.gapY + strat.aimOffset, targetLow, targetHigh - 0.15);
      const prevSafeHigh = prevPipe.gapY + prevPipe.gapSize * 0.5 - BIRD_HITBOX_RADIUS - 0.12;
      let ok = true;
      let passed = false;
      let tapCooldown = 0;

      const maxTicks = Math.ceil((distance + nextPipe.radius * 3) / (speed * FIXED_DT)) + 20;
      for (let tick = 0; tick < maxTicks; tick++) {
        tapCooldown = Math.max(0, tapCooldown - FIXED_DT);

        const insidePrev = sim.z >= prevPipe.z - prevPipe.radius - BIRD_HITBOX_RADIUS;
        const activeTargetY = insidePrev
          ? clamp(aimY, prevPipe.gapY - 0.75, prevPipe.gapY - 0.15)
          : aimY;
        const activeCeiling = insidePrev ? prevSafeHigh - 0.8 : CEILING_HARD_Y - 1.15;

        const dtLook = strat.lookAhead;
        const projectedY = sim.y + sim.vy * dtLook - 0.5 * 26.0 * dtLook * dtLook;
        if (
          tapCooldown <= 0 &&
          projectedY < activeTargetY &&
          sim.vy < strat.vyCap &&
          sim.y < activeCeiling
        ) {
          applyTapImpulse(sim);
          tapCooldown = 0.12;
        }

        stepSinglePhysicsTick(sim, speed, FIXED_DT);

        if (sim.y <= MIN_BIRD_Y + 0.05) {
          ok = false;
          break;
        }

        // Check pipe clearance while overlapping nextPipe cylinder in Z
        const dz = Math.abs(sim.z - nextPipe.z);
        if (dz <= nextPipe.radius + BIRD_HITBOX_RADIUS) {
          const clearanceLow = nextPipe.gapY - nextPipe.gapSize * 0.5 + BIRD_HITBOX_RADIUS + 0.08;
          const clearanceHigh = nextPipe.gapY + nextPipe.gapSize * 0.5 - BIRD_HITBOX_RADIUS - 0.08;
          if (sim.y < clearanceLow || sim.y > clearanceHigh) {
            ok = false;
            break;
          }
        }

        // Also ensure we cleared the exit of prevPipe safely
        const dzPrev = Math.abs(sim.z - prevPipe.z);
        if (dzPrev <= prevPipe.radius + BIRD_HITBOX_RADIUS) {
          const prevLow = prevPipe.gapY - prevPipe.gapSize * 0.5 + BIRD_HITBOX_RADIUS + 0.05;
          const prevHigh = prevPipe.gapY + prevPipe.gapSize * 0.5 - BIRD_HITBOX_RADIUS - 0.05;
          if (sim.y < prevLow || sim.y > prevHigh) {
            ok = false;
            break;
          }
        }

        if (sim.z < nextPipe.z - nextPipe.radius - BIRD_HITBOX_RADIUS) {
          passed = true;
          break;
        }
      }

      if (ok && passed) {
        return true;
      }
    }
  }

  return false;
}

export class PipeGenerator {
  private rng: () => number;
  private seed: number;
  private nextIndex = 0;
  private lastPipe: PipeData | null = null;

  constructor(seed = 202501) {
    this.seed = seed;
    this.rng = createSeededRng(seed);
  }

  public reset(seed?: number, startZ = 0): void {
    if (typeof seed === 'number' && Number.isFinite(seed)) {
      this.seed = seed;
    }
    this.rng = createSeededRng(this.seed);
    this.nextIndex = 0;
    this.lastPipe = null;
    this.baseStartZ = startZ;
  }

  private baseStartZ = 0;

  public getSeed(): number {
    return this.seed;
  }

  public generateNext(): PipeData {
    const index = this.nextIndex;
    const z = this.lastPipe
      ? this.lastPipe.z - PIPE_SPACING
      : this.baseStartZ - FIRST_PIPE_DISTANCE;

    const gapSize = getGapSizeForScore(index);
    const minY = Math.max(PIPE_MIN_GAP_Y, gapSize * 0.5 + 1.25);
    const maxY = Math.min(PIPE_MAX_GAP_Y, CEILING_HARD_Y - gapSize * 0.5 - 1.25);

    let gapY: number;
    if (index === 0 || !this.lastPipe) {
      // First pipe is welcoming and near bird hover altitude
      gapY = clamp(5.2 + (this.rng() - 0.5) * 1.4, minY, maxY);
    } else {
      const prevY = this.lastPipe.gapY;
      // Encourage interesting rhythm rather than flat lines
      const lowBound = Math.max(minY, prevY - PIPE_MAX_STEP_DOWN);
      const highBound = Math.min(maxY, prevY + PIPE_MAX_STEP_UP);
      const raw = lowBound + this.rng() * (highBound - lowBound);
      gapY = clamp(raw, minY, maxY);

      const candidate: PipeData = {
        id: index + 1,
        index,
        z,
        gapY,
        gapSize,
        radius: PIPE_RADIUS,
        flangeRadius: PIPE_FLANGE_RADIUS,
        flangeHeight: PIPE_FLANGE_HEIGHT,
        elbowSide: index % 2 === 0 ? 1 : -1,
        passed: false
      };

      const actualSpeed = getForwardSpeedForScore(index);
      const isBothReachable = (cand: PipeData) =>
        verifyTransitionReachable(this.lastPipe!, cand, actualSpeed) &&
        verifyTransitionReachable(this.lastPipe!, cand, MAX_FORWARD_SPEED);

      if (!isBothReachable(candidate)) {
        // Pull candidate smoothly toward previous gap until guaranteed reachable
        for (let step = 1; step <= 8; step++) {
          const blend = step / 8;
          candidate.gapY = clamp(
            gapY + (prevY - gapY) * blend,
            minY,
            maxY
          );
          if (isBothReachable(candidate)) {
            break;
          }
        }
        gapY = candidate.gapY;
      }
    }

    const pipe: PipeData = {
      id: index + 1,
      index,
      z,
      gapY,
      gapSize,
      radius: PIPE_RADIUS,
      flangeRadius: PIPE_FLANGE_RADIUS,
      flangeHeight: PIPE_FLANGE_HEIGHT,
      elbowSide: index % 2 === 0 ? 1 : -1,
      passed: false
    };

    this.lastPipe = pipe;
    this.nextIndex += 1;
    return pipe;
  }
}
