# Recon map: Antigravity 3D Canyon Bird (`game.js`) (Web / Mobile WebGL2)

Scope: Full 3D river-canyon arcade flight loop — progressive world loader, interactive biome-picker title screen, meandering spline canyon flight, articulated bird & 14-species wildlife ecosystem, custom water/post-FX pipeline, and dual-channel music + spatial SFX
For: Clean-room feature & UX upgrade plan for our `flappy-canyon-3d` project (preserving our existing Kart multiplayer leaderboard & Capacitor mobile shell)
Date: 2026-12-30

## Sources

| # | source | URL | notes |
| --- | --- | --- | --- |
| 1 | User Google Drive (`Antigravity/game.js`) | https://drive.google.com/drive/folders/1simfq1qV7oqUpVqOESlQJgnLRNcUsnup | User-provided target app artifact (`game.js`, file ID `1KS6XlD5xX_cvPAWGbAZt4HRnle0xVu0I`); analyzed purely for functional UX, screens, flows, states, and mechanics (zero code or assets copied) |
| 2 | Target project repository (`flappy-canyon-3d`) | https://github.com/thanhnhan2tn/flappy-canyon-3d | Existing clean-room TypeScript + React + Three.js + Capacitor codebase (`replica/recon-flappy-canyon-3d.md`) |

## Core loop

Pick any of six scenic river biomes on an orbiting 3D title screen, tap to hover at the river bend, and flap a feathered 3D bird along a meandering canyon river through pipe gates while living wildlife, spatial river acoustics, and speed motion-blur react around you.

## Screens

| ID | screen | route / how to reach | purpose | key components | states seen |
| --- | --- | --- | --- | --- | --- |
| S01 | Progressive World Loader | Initial app boot (`#load`) | Compile shaders, generate terrain/river/foliage/pipes/bird/wildlife across 6 named stages without freezing the main thread, or report WebGL failure cleanly | Progress bar (`#bar i` 0%–100%), stage caption (`#lt`), error fallback message | loading (6 stages: 18% -> 26% -> 44% -> 66% -> 82% -> 92% -> 95% -> 100%), WebGL error (`This browser could not start the game: ...`), hidden |
| S02 | Title & Biome Selector | Automatic after S01, or clicking `#place` HUD pill (`mode === 'title'`) | Showcase the hovering bird with a gentle 3D hero orbit camera while letting the player choose their starting biome and audio preferences | `#title` branding, `#places` 6-biome segmented pill bar (`Forest`, `Jungle`, `Canyon`, `Waterfall`, `Rapids`, `Lake`), `#au` (`#mu` Music toggle, `#so` Sound toggle) | default (`Forest` selected), biome-switched (live 3D backdrop jumps to selected biome), keyboard `ArrowLeft`/`ArrowRight` selection, portrait/landscape |
| S03 | Ready-to-Fly Hover | Tap/Space/Enter/ArrowUp from S02, or replay from S06 (`mode === 'ready'`) | Align camera behind the bird hovering at the first pipe's gap height so the player starts flying only on their deliberate first flap | `#score` (`0`), `#hint` flap prompt, `#place` current-biome pill button (returns to S02), `#au` audio toggles | hovering (bobbing at first pipe gap Y, distance paused), mobile touch, desktop keyboard |
| S04 | Active Canyon Flight | Tap/Space/Enter/ArrowUp from S03 (`mode === 'play'`) | Core 120 Hz flight along the curved river spline through pipe gaps with live biome progression, wildlife, spatial audio, and bird-masked motion blur | `#score` counter (with `.pop` scale animation on point), `#place` active biome button, `#au` (`#mu`, `#so`) | normal flight, score-pop, biome transition (`Forest` -> `Jungle` -> `Canyon` -> `Waterfall` -> `Rapids` -> `Lake` loop), auto-resolution step-down under GPU load |
| S05 | Crash & Water Fall Cinematic | Hit pipe or touch river surface during S04 (`mode === 'fall'`) | Physical knockback, camera shake, impact flash, nose-down spinning fall into water, 90-droplet Fresnel splash, and elevated pullback death camera | 3D pullback camera (`dc`), impact white flash, 90-instance 3D water droplets, `#score` visible | pipe-hit knockback -> air tumble -> water impact splash (1.15s total), direct water-skim splash (0.65s total) |
| S06 | Game Over Summary | Automatic after S05 timer (`mode === 'over'`) | Present run score (`1 point` / `N points`) and all-time best (`Best: N`) over a warm desaturated post-FX scene with 0.55s accidental-tap guard | `#over` overlay, `#res` points text, `#bst` best score text, `#place` button (to return to S02), `#au` toggles | 0.55s cooldown guard, ready-for-instant-restart, new-best saved |

## Flows

```
F01 Boot to first flight
    S01 (6-stage loader) -> S02 (Title orbit) -> tap/Space -> S03 (Ready hover with hint) -> tap/Space -> S04 (Active flight)
    happy path clicks: 2 (1 tap to leave Title into Ready hover, 1 tap to make first flap)
    edge: WebGL2/shader failure holds on S01 with human-readable browser error; clicking #au or #places does not accidentally trigger flight

F02 Choose starting biome & fly
    S02 (Title) -> click biome pill (or press ArrowLeft/ArrowRight) -> live 3D camera previews chosen biome -> tap canvas -> S03 -> tap -> S04
    happy path clicks: 3
    edge: choice persists across reloads in localStorage; clicking #place during S03/S04/S06 returns immediately to S02 to pick another biome

F03 Crash, splash, and instant retry
    S04 (Active flight) -> hit pipe -> S05 (knockback + spin fall + water splash + pullback camera) -> S06 (Game Over + desaturated grade) -> wait 0.55s -> tap/Space/Enter -> S03 (Ready hover at selected starting biome)
    happy path clicks: 1 (single tap/key from Game Over goes straight to S03 Ready hover — zero menu friction)
    edge: direct water collision skips pipe knockback and shortens S05 by 0.5s; taps during first 0.55s of S06 are ignored so frantic flapping never skips the score readout

F04 Independent Music & Sound FX control
    Any of S02/S03/S04/S06 -> click #mu ("Music on/off") or #so ("Sound on/off") -> WebAudio gain ramps smoothly in 50ms & persists in localStorage
    happy path clicks: 1
    edge: button blurs focus immediately on click so pressing Space/Enter next flaps the bird instead of re-toggling audio
```

## Components

| component | variants | states | used on |
| --- | --- | --- | --- |
| `LoadingBar` (`#load`, `#bar i`, `#lt`) | 6 world-building stages, error state | progressing (`0–100%`), error, hidden | S01 |
| `BiomeSelectorBar` (`#places` buttons) | 6 pills (`Forest`, `Jungle`, `Canyon`, `Waterfall`, `Rapids`, `Lake`) | `aria-pressed="true"`, `aria-pressed="false"`, hover, keyboard arrow focus | S02 |
| `BiomeReturnPill` (`#place`) | current biome label button | visible, hover, clicked (returns to S02) | S03, S04, S06 |
| `AudioTogglePair` (`#au`: `#mu`, `#so`) | Music button, Sound FX button | `on` (`Music on` / `Sound on`), `.off` (`Music off` / `Sound off`) | S02, S03, S04, S06 |
| `ScoreCounter` (`#score`) | centered HUD numeral | hidden (S02), static `0` (S03), `.pop` keyframe pulse on point (S04), frozen (S05) | S03, S04, S05 |
| `FlapHint` (`#hint`) | subtle onboarding prompt | `.on` (S03 only), hidden | S03 |
| `GameOverPanel` (`#over`, `#res`, `#bst`) | singular (`1 point`) / plural (`N points`) + `Best: N` | hidden, `.on` (0.55s lock -> interactive) | S06 |

## Inferred data model

```
PlayerPreferences   best_score (int >= 0),
                    sound_enabled (bool, default true),
                    music_enabled (bool, default true),
                    start_biome_id ('forest'|'jungle'|'canyon'|'falls'|'rapids'|'lake', default 'forest')
                    evidence: localStorage keys ('flappy-bird-best', 'flappy-bird-sound', 'flappy-bird-music', 'flappy-bird-start')
                    confidence: high

RiverTrackLoop      loop_circumference (float), pipe_slots (count m),
                    centerline_spline (s -> x, z, tangent, curvature, width, bed_depth)
                    evidence: parametric track sampler AB(s, offset), curvature banking MA, looping progress 0..1
                    confidence: high

BiomeArcSegment     id ('forest'|'jungle'|'canyon'|'falls'|'rapids'|'lake'),
                    label ('Forest'|'Jungle'|'Canyon'|'Waterfall'|'Rapids'|'Lake'),
                    spawn_t (float 0..1), preview_t (float 0..1),
                    atmosphere_weights (canopy, cliff_height, waterfall, rapids_foam, calm_lake, fog, sky, sun)
                    evidence: 6-tuple biome table nA mapped along track parameter 0.0 -> 0.845 -> 1.0
                    confidence: high

FlightSession       mode ('title'|'ready'|'play'|'fall'|'over'),
                    track_s (float), altitude_y (float), vertical_vel (float),
                    knockback_speed (float), pitch (float), roll (float),
                    flap_phase (float), wing_angle (float), wing_vel (float),
                    camera_y (float), death_cam_blend (float 0..1), hurt_grade (float 0..0.55),
                    score (int), wet_splashed (bool)
                    evidence: 120 Hz fixed-step state machine & articulated wing pose solver
                    confidence: high

WildlifeActor       species ('deer'|'fox'|'bear'|'fish'|'rabbit'|'capy'|'turtle'|'frog'|'duck'|'duckling'|'swan'|'finch'|'macaw'|'egret'),
                    behavior ('drink'|'graze'|'walk'|'nibble'|'graze2'|'swim'|'sit'|'float'|'fly'),
                    track_anchor_s, bank_offset, animation_phase, biome_affinity
                    evidence: 14 rigged/procedural wildlife species & behavioral state clips
                    confidence: high
```

Relationships: `PlayerPreferences 1-1 FlightSession`, `RiverTrackLoop 1-n BiomeArcSegment`, `RiverTrackLoop 1-n PipeGate`, `BiomeArcSegment 1-n WildlifeActor`.

## Feature matrix

See `features.csv`. Must: 14, should: 13, could: 5, skip: 2 (plus 6 `original=no` extras already unique to our `flappy-canyon-3d` project).

## Out of scope (cannot or should not be cloned)

- **Embedded binary meshes, WebP textures, and audio buffers inside `game.js`** (`skip`): proprietary bundled assets owned by the target build; our project uses our own clean-room procedural generators, WebAudio synthesizers, and our own `blender_pipeline/export_env_glb.py` assets.
- **Verbatim GLSL shader code and minified engine code** (`skip`): clean-room rule — we re-implement the visual techniques (refraction/absorption water, bird-masked radial motion blur, bloom, plumage shading) cleanly in our own modular TypeScript/Three.js architecture.

## Size

Screens 6 (+ 4 existing multiplayer/settings modals in `flappy-canyon-3d`), flows 4 (+ 2 multiplayer flows), entities 5. Hard parts: curved 3D river spline with pipe/bank placement & banking camera, custom multi-pass water refraction + bird-masked post-processing pipeline at 60fps mobile, and 14-species animated wildlife + spatial audio mixer. Size: **M** (2–3 focused engineering milestones on top of our existing `flappy-canyon-3d` foundation).
