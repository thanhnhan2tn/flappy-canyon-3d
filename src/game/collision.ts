import {
  BIRD_HITBOX_RADIUS,
  MIN_BIRD_Y
} from './constants';
import type { PipeData } from './pipeGenerator';

export type CollisionTarget = 'none' | 'top-pipe' | 'bottom-pipe' | 'water';

export interface CollisionResult {
  hit: boolean;
  target: CollisionTarget;
  pipe: PipeData | null;
  impactY: number;
  impactZ: number;
}

/**
 * Closest-point distance check between a circle (bird forgiving sphere in YZ plane)
 * and an axis-aligned rectangle (pipe cylinder cross-section in YZ plane).
 */
function circleIntersectsRectYZ(
  cy: number,
  cz: number,
  radius: number,
  minY: number,
  maxY: number,
  minZ: number,
  maxZ: number
): boolean {
  const closestY = Math.max(minY, Math.min(cy, maxY));
  const closestZ = Math.max(minZ, Math.min(cz, maxZ));
  const dy = cy - closestY;
  const dz = cz - closestZ;
  return dy * dy + dz * dz < radius * radius;
}

/**
 * Checks forgiving sphere hitbox (ignores wingtips, 19.6% smaller than visual body)
 * against water surface and active pipes.
 */
export function checkBirdCollision(
  birdY: number,
  birdZ: number,
  pipes: readonly PipeData[],
  hitboxRadius: number = BIRD_HITBOX_RADIUS
): CollisionResult {
  if (birdY <= MIN_BIRD_Y) {
    return {
      hit: true,
      target: 'water',
      pipe: null,
      impactY: MIN_BIRD_Y,
      impactZ: birdZ
    };
  }

  for (let i = 0; i < pipes.length; i++) {
    const pipe = pipes[i];
    // Quick broadphase reject in Z
    const broadZ = pipe.flangeRadius + hitboxRadius + 0.1;
    if (Math.abs(birdZ - pipe.z) > broadZ) {
      continue;
    }

    const gapBottom = pipe.gapY - pipe.gapSize * 0.5;
    const gapTop = pipe.gapY + pipe.gapSize * 0.5;

    // Slight vertical forgiveness on flange rim (0.06u) so near-misses feel thrilling & fair
    const shaftMinZ = pipe.z - pipe.radius;
    const shaftMaxZ = pipe.z + pipe.radius;
    const flangeMinZ = pipe.z - (pipe.flangeRadius - 0.08);
    const flangeMaxZ = pipe.z + (pipe.flangeRadius - 0.08);

    // Bottom pipe shaft + flange
    const hitBottomShaft = circleIntersectsRectYZ(
      birdY,
      birdZ,
      hitboxRadius,
      -5,
      gapBottom - pipe.flangeHeight,
      shaftMinZ,
      shaftMaxZ
    );
    const hitBottomFlange = circleIntersectsRectYZ(
      birdY,
      birdZ,
      hitboxRadius,
      gapBottom - pipe.flangeHeight,
      gapBottom - 0.04,
      flangeMinZ,
      flangeMaxZ
    );

    if (hitBottomShaft || hitBottomFlange) {
      return {
        hit: true,
        target: 'bottom-pipe',
        pipe,
        impactY: Math.min(birdY, gapBottom - 0.15),
        impactZ: pipe.z + (hitBottomFlange ? pipe.flangeRadius : pipe.radius)
      };
    }

    // Top pipe shaft + flange
    const hitTopShaft = circleIntersectsRectYZ(
      birdY,
      birdZ,
      hitboxRadius,
      gapTop + pipe.flangeHeight,
      30,
      shaftMinZ,
      shaftMaxZ
    );
    const hitTopFlange = circleIntersectsRectYZ(
      birdY,
      birdZ,
      hitboxRadius,
      gapTop + 0.04,
      gapTop + pipe.flangeHeight,
      flangeMinZ,
      flangeMaxZ
    );

    if (hitTopShaft || hitTopFlange) {
      return {
        hit: true,
        target: 'top-pipe',
        pipe,
        impactY: Math.max(birdY, gapTop + 0.18),
        impactZ: pipe.z + (hitTopFlange ? pipe.flangeRadius : pipe.radius)
      };
    }
  }

  return {
    hit: false,
    target: 'none',
    pipe: null,
    impactY: birdY,
    impactZ: birdZ
  };
}

/**
 * Evaluates score gates: each pipe fires +1 strictly once when bird crosses its center Z.
 */
export function evaluateScoreGates(birdZ: number, pipes: PipeData[]): PipeData[] {
  const newlyPassed: PipeData[] = [];
  for (let i = 0; i < pipes.length; i++) {
    const pipe = pipes[i];
    if (!pipe.passed && birdZ <= pipe.z) {
      pipe.passed = true;
      newlyPassed.push(pipe);
    }
  }
  return newlyPassed;
}
