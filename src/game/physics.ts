import {
  BASE_FORWARD_SPEED,
  BIRD_START_Y,
  CEILING_HARD_Y,
  CEILING_SOFT_Y,
  FIXED_DT,
  GRAVITY,
  INPUT_BUFFER_SEC,
  MAX_FALL_SPEED,
  MAX_FRAME_DT,
  MAX_RISE_SPEED,
  TAP_IMPULSE
} from './constants';

export interface BirdPhysicsState {
  y: number;
  z: number;
  vy: number;
  speed: number;
  pitch: number;
  roll: number;
  wingPhase: number;
  flapVisualTimer: number;
  tapBufferTimer: number;
  accumulator: number;
  elapsed: number;
  idleTime: number;
}

export interface StepPhysicsResult {
  ticks: number;
  tapped: boolean;
}

export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  if (value < min) return min;
  if (value > max) return max;
  return value;
}

export function createBirdPhysicsState(): BirdPhysicsState {
  return {
    y: BIRD_START_Y,
    z: 0,
    vy: 0,
    speed: BASE_FORWARD_SPEED,
    pitch: 0,
    roll: 0,
    wingPhase: 0,
    flapVisualTimer: 0,
    tapBufferTimer: 0,
    accumulator: 0,
    elapsed: 0,
    idleTime: 0
  };
}

export function resetBirdPhysics(state: BirdPhysicsState): void {
  state.y = BIRD_START_Y;
  state.z = 0;
  state.vy = 0;
  state.speed = BASE_FORWARD_SPEED;
  state.pitch = 0;
  state.roll = 0;
  state.wingPhase = 0;
  state.flapVisualTimer = 0;
  state.tapBufferTimer = 0;
  state.accumulator = 0;
  state.elapsed = 0;
  state.idleTime = 0;
}

export function bufferTap(state: BirdPhysicsState): void {
  state.tapBufferTimer = INPUT_BUFFER_SEC;
}

export function applyTapImpulse(state: BirdPhysicsState): void {
  state.vy = clamp(TAP_IMPULSE, MAX_FALL_SPEED, MAX_RISE_SPEED);
  state.flapVisualTimer = 0.24;
  state.tapBufferTimer = 0;
}

export function stepSinglePhysicsTick(
  state: BirdPhysicsState,
  forwardSpeed: number,
  dt: number = FIXED_DT
): boolean {
  let tapped = false;
  state.speed = forwardSpeed;

  if (state.tapBufferTimer > 0) {
    applyTapImpulse(state);
    tapped = true;
  } else {
    state.vy = clamp(state.vy + GRAVITY * dt, MAX_FALL_SPEED, MAX_RISE_SPEED);
  }

  // Soft ceiling spring/damping above CEILING_SOFT_Y so bird never leaves camera cleanly
  if (state.y > CEILING_SOFT_Y && state.vy > 0) {
    const excess = (state.y - CEILING_SOFT_Y) / (CEILING_HARD_Y - CEILING_SOFT_Y);
    state.vy *= Math.max(0.25, 1 - excess * 0.45);
  }

  state.y += state.vy * dt;

  if (state.y >= CEILING_HARD_Y) {
    state.y = CEILING_HARD_Y;
    if (state.vy > 0) {
      state.vy = 0;
    }
  }

  // Advance forward along -Z
  state.z -= forwardSpeed * dt;
  state.elapsed += dt;

  // Guard against any numerical anomaly
  if (!Number.isFinite(state.y)) state.y = BIRD_START_Y;
  if (!Number.isFinite(state.z)) state.z = 0;
  if (!Number.isFinite(state.vy)) state.vy = 0;

  // Visual orientation & wing beat
  if (state.flapVisualTimer > 0) {
    state.flapVisualTimer = Math.max(0, state.flapVisualTimer - dt);
  }
  const targetPitch = clamp(state.vy * 0.055, -0.68, 0.52);
  state.pitch += (targetPitch - state.pitch) * Math.min(1, dt * 12);
  const wingSpeed = state.flapVisualTimer > 0 ? 28.0 : 12.0;
  state.wingPhase += wingSpeed * dt;

  // Gentle banking roll into river bends
  const bendRoll = Math.sin(state.z * 0.021) * 0.14;
  state.roll += (bendRoll - state.roll) * Math.min(1, dt * 6);

  return tapped;
}

export function stepIdleHover(state: BirdPhysicsState, rawDt: number): void {
  const dt = clamp(rawDt, 0, MAX_FRAME_DT);
  state.idleTime += dt;
  state.z -= BASE_FORWARD_SPEED * 0.48 * dt;
  state.y = BIRD_START_Y + Math.sin(state.idleTime * 3.1) * 0.42;
  state.vy = Math.cos(state.idleTime * 3.1) * 0.42 * 3.1;
  state.pitch = Math.cos(state.idleTime * 3.1) * 0.12;
  state.roll = Math.sin(state.idleTime * 1.55) * 0.08;
  state.wingPhase += 14.0 * dt;
}

export function stepPlayingPhysics(
  state: BirdPhysicsState,
  rawDt: number,
  forwardSpeed: number,
  onTick?: (tapped: boolean) => boolean | void
): StepPhysicsResult {
  const dt = clamp(rawDt, 0, MAX_FRAME_DT);
  state.accumulator += dt;

  // Decay tap buffer across frame if no tick runs yet
  let ticks = 0;
  let anyTap = false;

  while (state.accumulator >= FIXED_DT) {
    state.accumulator -= FIXED_DT;
    const tapped = stepSinglePhysicsTick(state, forwardSpeed, FIXED_DT);
    if (tapped) anyTap = true;
    ticks += 1;

    if (onTick) {
      const stop = onTick(tapped);
      if (stop === true) {
        state.accumulator = 0;
        break;
      }
    }
  }

  if (ticks === 0 && state.tapBufferTimer > 0) {
    state.tapBufferTimer = Math.max(0, state.tapBufferTimer - dt);
  }

  return { ticks, tapped: anyTap };
}
