export const FIXED_DT = 1 / 60;
export const MAX_FRAME_DT = 0.05;
export const INPUT_BUFFER_SEC = 0.08;

// Vertical world bounds
export const WATER_Y = 0.0;
export const MIN_BIRD_Y = 0.52;
export const CEILING_SOFT_Y = 11.1;
export const CEILING_HARD_Y = 12.0;
export const BIRD_START_Y = 5.4;

// Bird geometry & forgiving hitbox (19.6% smaller than visual body; ignores wingtips)
export const BIRD_VISUAL_RADIUS = 0.56;
export const BIRD_HITBOX_RADIUS = 0.45;
export const BIRD_WINGSPAN_HALF = 1.05;

// Physics tuning (crisp mobile tap feel: single hop ~1.28u inside 3.85-4.45u gap)
export const GRAVITY = -26.0;
export const TAP_IMPULSE = 8.15;
export const MAX_RISE_SPEED = 9.5;
export const MAX_FALL_SPEED = -14.5;

// Forward speed & pipe spacing (~1.09s/pipe base, mild speed bumps at 20 and 40 with fair ceiling)
export const BASE_FORWARD_SPEED = 14.5;
export const MID_FORWARD_SPEED = 15.5;
export const MAX_FORWARD_SPEED = 16.3;
export const PIPE_SPACING = 15.8;
export const FIRST_PIPE_DISTANCE = 25.0;

// Pipe dimensions
export const PIPE_RADIUS = 1.25;
export const PIPE_FLANGE_RADIUS = 1.48;
export const PIPE_FLANGE_HEIGHT = 0.72;
export const PIPE_GAP_BASE = 4.45;
export const PIPE_GAP_MIN = 3.85;
export const PIPE_MIN_GAP_Y = 3.45;
export const PIPE_MAX_GAP_Y = 8.45;
export const PIPE_MAX_STEP_UP = 2.55;
export const PIPE_MAX_STEP_DOWN = 2.85;
export const PIPE_POOL_SIZE = 10;

// Dying / Splat cinematic timings
export const HITSTOP_DURATION = 0.07; // 70ms hitstop
export const SPLAT_STICK_DURATION = 0.45; // 450ms squashed on pipe face
export const SPLASH_SETTLE_DURATION = 0.55; // pause after splash before Game Over overlay
export const MAX_FALL_CINEMATIC_DURATION = 1.8;

// Camera defaults
export const CAMERA_BASE_VFOV = 54;
export const CAMERA_BACK_OFFSET = 7.4;
export const CAMERA_LOOK_AHEAD_Z = 22.0;

// Score milestones
export const SPEED_TIER_1_SCORE = 20;
export const SPEED_TIER_2_SCORE = 40;
export const BIOME_CYCLE_START_SCORE = 48;
export const BIOME_CYCLE_SPAN = 8;

export type QualityPreset = 'auto' | 'low' | 'medium' | 'high';
export type ResolvedQuality = 'low' | 'medium' | 'high';
