# Architecture & Implementation Plan: `Antigravity/game.js` -> `flappy-canyon-3d`

Reads: `replica/recon.md`, `replica/recon-flappy-canyon-3d.md`, `replica/features.csv`, `replica/parity.md`
Baseline Parity: **43.8 / 100** (5 / 14 must-haves done, +6 unique multiplayer/mobile extras preserved)
Target Parity: **95+ / 100** (14 / 14 must-haves + all core rendering, audio, and wildlife should-haves)

## 1. Stack (Existing `flappy-canyon-3d` Stack — Kept & Extended)

| layer | choice | why |
| --- | --- | --- |
| UI & HUD shell | React 18 + TypeScript + CSS (`src/App.tsx`, `src/styles.css`) | Already drives our Kart HUD, Leaderboard modal, Pause modal, and responsive safe-areas cleanly |
| 3D engine | Three.js `0.170` (`src/game/worldRenderer.ts`) | Already powers our pooled pipes, instanced foliage, Blender GLBs, and dynamic FOV; supports `WebGLRenderTarget` + `DepthTexture` for water refraction & post-FX |
| Simulation & physics | 120 Hz fixed-substep TypeScript (`src/game/physics.ts`, `src/game/riverSpline.ts`) | Upgrade from 60 Hz straight `-Z` motion to 120 Hz parametric 3D river spline `(s -> x, z, tangent, curvature)` |
| Audio | Dual-bus WebAudio (`src/game/audio.ts`) | Split into `musicGain` (generative pentatonic/ambient river accompaniment) + `sfxGain` (wingbeat, chime, hit, splash, spatial biome layers) |
| Persistence | `localStorage` + `sessionStorage` (`src/game/storage.ts`) | Extend `StoredPrefs` with `musicMuted`, `sfxMuted`, `startBiomeIndex` while remaining backwards-compatible with existing `muted` & multiplayer session keys |
| Multiplayer & mobile | Cloudflare Worker WS + MQTT WSS + Capacitor 6 (`ios/`, `android/`) | Keep 100% intact; disable/adjust Ghost Rival score baseline when starting from non-Forest practice biomes or track biome-adjusted distance |
| Testing | Vitest (`tests/unit/`) + Playwright (`tests/e2e/`) | Existing unit + E2E test suites verify state transitions, reachability, biome progression, and HUD flows |

## 2. Data Model Upgrades (`src/game/storage.ts` & `src/game/stateMachine.ts`)

```ts
// Extended GamePhase: adds 'loading' and 'title' before 'ready'
export type GamePhase = 'loading' | 'title' | 'ready' | 'playing' | 'dying' | 'gameover' | 'paused';

// Extended StoredPrefs in localStorage ('flappy_canyon_3d_prefs_v1')
export interface StoredPrefs {
  bestScore: number;
  sfxMuted: boolean;      // migrated from legacy `muted`
  musicMuted: boolean;    // independent music toggle
  startBiomeIndex: number; // 0..5 (Forest, Gorge/Canyon, Rapids, Jungle, Lake, Waterfall)
  quality: QualityPreset;
  playerName: string;
}
```

## 3. Hard Constraints & Parts That Bite

1. **Multiplayer Fairness with Biome Picker**: Choosing a later starting biome (`Waterfall`, `Lake`, etc.) changes visual scenery and spatial audio immediately (`biomeOffset`), while `score` still starts at `0` pipes passed so daily multiplayer leaderboards and Kart Rival rankings remain 100% fair!
2. **Pipe Reachability Along a Curved River Spline**: Arc-length parameterization `s` ensures longitudinal spacing (`PIPE_SPACING = 15.8`) along the river curve stays identical to the 1D physics solver in `verifyTransitionReachable`, so curved canyon bends never break guaranteed pipe solvability.
3. **Mobile GPU Budget for Post-FX & Refraction**: On `low` quality (or when dynamic DPR monitor sees frame times `> 19.5ms`), bypass the offscreen refraction/motion-blur render targets cleanly while keeping full multi-pass water absorption + bird-masked radial motion blur + mip bloom on `medium`/`high`.
4. **Focus & Accidental-Tap Guards**: Blur every HUD button (`#mu`, `#so`, `#places`, `#place`, leaderboard) on click so `Space`/`Enter` never double-triggers UI controls, and enforce a `0.55s` timestamp guard entering `gameover` before canvas tap restarts into `ready`.

## 4. Phased Build Order (Vertical Slices Mapped to `S-IDs`)

1. **Milestone 1 — UX State Machine, Loader, Title Hero Orbit & Biome Picker (`S01`, `S02`, `S03`, `S06`)**:
   - Add 6-stage async boot loader (`S01`) with WebGL fallback card.
   - Add `'title'` hero-orbit camera phase (`S02`) + 6-biome selector pill bar (`ArrowLeft`/`ArrowRight` + click + persisted `startBiomeIndex`) + clickable active-biome HUD pill (`#place`) returning to Title.
   - Separate `'title'` -> `'ready'` (hovering at first pipe gap Y with `#hint` prompt, `S03`) -> `'playing'` (`S04`), and add `0.55s` guard + single-tap canvas restart on `gameover` (`S06`).
2. **Milestone 2 — Dual-Channel Audio & Spatial Soundscape (`F04`)**:
   - Split audio into `Music on/off` + `Sound on/off` HUD controls (`src/game/audio.ts`, `src/App.tsx`).
   - Add procedural ambient/melodic background music + multi-layer spatial biome mixer (stream rush, waterfall roar, rapids foam, wind, wildlife chirps).
3. **Milestone 3 — Meandering 3D River Spline, Smart Gap Camera & Articulated Bird (`S04`, `S05`)**:
   - Introduce `src/game/riverSpline.ts` curved river centerline; place banks, cliffs, props, and pipe gates orthogonal to spline tangent; bank bird roll into river turns; upgrade physics to `120 Hz` substeps.
   - Add upcoming pipe-gap smart camera Y framing during flight and elevated pullback death camera (`S05`) over the 90-droplet Fresnel water splash.
   - Upgrade `src/game/birdModel.ts` with multi-joint wing lag, wrist fold, feather flex, and rim/sheen plumage shell shader.
4. **Milestone 4 — Multi-Pass Water Refraction, Bird-Masked Motion Blur & Post-FX (`S04`, `S06`)**:
   - Upgrade water to depth-based Beer-Lambert absorption + riverbed refraction + planar/screen reflection + GGX sun glint + dynamic DPR scaler (`19.5ms` threshold).
   - Add post-processing pass: bird-masked speed motion blur, multi-mip bloom, vignette, crash impact flash, and warm desaturated `gameover` grade.
5. **Milestone 5 — 14-Species Behavioral Wildlife & 110 GPU Ambient Particles (`S02`, `S04`)**:
   - Expand wildlife pool in `src/game/wildlifeSystem.ts` to all 14 species (`deer`, `fox`, `bear`, `fish`, `rabbit`, `capybara`, `turtle`, `frog`, `duck` + `ducklings`, `swan`, `finch`, `macaw`, `egret`) with biome affinities and idle/locomotion loops.
   - Add 110-instance GPU ambient particle system (fireflies/sun-motes, drifting leaves, fluttering butterflies).
