# Recon map: Flappy Canyon 3D — Current Baseline (Web / PWA / Capacitor iOS & Android)

Scope: Baseline reverse-engineering map of our existing `flappy-canyon-3d` repository prior to implementing features from `Antigravity/game.js`
For: Internal baseline comparison & gap analysis against `Antigravity/game.js`
Date: 2026-12-30

## Sources

| # | source | URL | notes |
| --- | --- | --- | --- |
| 1 | Project repository | https://github.com/thanhnhan2tn/flappy-canyon-3d | React 18 + Three.js 0.170 + TypeScript + Vite + Capacitor 6 |
| 2 | UI shell & HUD | `src/App.tsx`, `src/styles.css` | Ready overlay, live Kart rank HUD, leaderboard modal, pause modal, game-over card |
| 3 | Core engine & physics | `src/game/engine.ts`, `src/game/physics.ts`, `src/game/collision.ts`, `src/game/pipeGenerator.ts` | 60 Hz fixed-step straight `-Z` flight, reachability-verified pipes, forgiving sphere hitbox |
| 4 | 3D world & biomes | `src/game/worldRenderer.ts`, `src/game/biomeSystem.ts`, `src/game/birdModel.ts` | 6 score-gated biomes, instanced props + optional Blender GLBs, plush icosahedron bird |
| 5 | Audio & multiplayer | `src/game/audio.ts`, `src/game/leaderboardClient.ts`, `src/game/raceTracker.ts` | Single-mute WebAudio procedural SFX + Cloudflare Worker WS / MQTT WSS leaderboard |

## Core loop

Tap or press Space to flap a plush 3D bird down a straight `-Z` canyon river through reachability-verified pipe gaps while climbing a live Kart-style rival leaderboard across 6 score-gated biomes.

## Screens

| ID | screen | route / how to reach | purpose | key components | states seen |
| --- | --- | --- | --- | --- | --- |
| B01 | Ready / Title Overlay | `/` initial mount (`phase === 'ready'`) | Start run, edit nickname, inspect best score, open leaderboard or quality settings | Title heading, `BEST` pill, `PlayerNameInput`, `TAP TO FLY` prompt, `OnlinePill`, corner utility icons | default, live-online, local-ghosts, mobile |
| B02 | Active Flight HUD | Tap canvas from B01 (`phase === 'playing'`) | Live flight through pipes with score & rival rank feedback | `LiveScore` (with pulse), `KartHud` (`#rank / total`, next rival), `OvertakeToast`, Mute & Pause icons | playing, leader (`#1`), chasing rival, overtake toast |
| B03 | Dying Cinematic | Collision with pipe or water (`phase === 'dying'`) | Comedic hitstop, pipe-face splat squash, tumble fall, and water splash before Game Over | 3D canvas camera shake, feather burst, splash ring/droplets, persisted `LiveScore` & `KartHud` | `hitstop` -> `splat` -> `fall` -> `splash` |
| B04 | Pause Modal | Click Pause button, press `Escape`/`P`, or background tab (`phase === 'paused'`) | Suspend physics & ambient audio mid-run | Modal card, `RESUME` primary button, `RESTART` secondary button | paused |
| B05 | Game Over Modal | Automatic after B03 settles (`phase === 'gameover'`) | Show run score, personal best, top-3 session leaderboard, and replay CTA | `GAME OVER` card, `NEW BEST!` badge, `SCORE`/`BEST` grid, `MiniRankList`, `REPLAY` button | normal, new-best |
| B06 | Top-10 Leaderboard Modal | Click `OnlinePill` or Trophy icon outside active flight | Inspect daily session rankings & online status | Modal card, live/local status subtitle, 10 `LeaderboardRow` entries with medals & `YOU` tag | live-ws, live-mqtt, local-ghosts |
| B07 | Quality Settings Popover | Click Gear icon outside active flight | Override adaptive graphics preset | Popover card, `AUTO` / `LOW` / `MED` / `HIGH` chips | collapsed, open |

## Flows

```
F01 Instant play & replay loop
    B01 (Ready) -> tap -> B02 (Playing) -> crash -> B03 (Dying) -> B05 (Game Over) -> click REPLAY -> B01 (Ready)
    happy path clicks: 2 (1 tap to start, 1 click on REPLAY + 1 tap to fly again)
    edge: Space/Enter/ArrowUp keyboard replay from B05, tab visibility auto-pause into B04

F02 Live rival race & leaderboard check
    B01 -> click OnlinePill -> B06 (Top-10 Modal) -> close -> tap -> B02 (overtake toast on passing rival score) -> B05 (mini rank summary)
    happy path clicks: 3
    edge: WS unavailable -> auto-fallback to public MQTT WSS -> fallback to 8 local Ghost Rivals
```

## Components

| component | variants | states | used on |
| --- | --- | --- | --- |
| `IconButton` | trophy, mute/unmute, pause/resume, settings gear | default, hover, active | B01, B02, B04, B05 |
| `QualityPopover` | `auto`, `low`, `medium`, `high` | active chip, inactive chip | B07 |
| `KartHud` | `gold` (#1), `silver` (#2), `bronze` (#3), standard | leader, chasing rival | B02, B03 |
| `ModalCard` | pause, gameover, leaderboard | open, dismissed | B04, B05, B06 |

## Inferred data model

```
StoredPrefs       bestScore (int), muted (bool), quality ('auto'|'low'|'medium'|'high'), playerName (string<=12)
                  evidence: src/game/storage.ts (localStorage key flappy_canyon_3d_prefs_v1)
                  confidence: high

SessionState      sessionId (string), sessionBest (int), sessionRuns (int)
                  evidence: src/game/storage.ts (sessionStorage key flappy_canyon_3d_session_v1)
                  confidence: high

LeaderboardEntry  id, name, score, bestScore, online (bool), isBot (bool?)
                  evidence: src/game/raceTracker.ts, src/game/leaderboardClient.ts
                  confidence: high
```

## Key baseline gaps vs `Antigravity/game.js`

1. **No progressive loading screen** (`B01` mounts immediately while GLB/biome textures stream asynchronously in the background without stage feedback or WebGL error UI).
2. **No starting biome selector or Hero Orbit Title mode** (`phase === 'ready'` always starts at Biome 0 `Sunlit Forest Stream`; players cannot preview or launch directly into Jungle, Canyon, Waterfall, Rapids, or Lake).
3. **Straight `-Z` canyon instead of meandering 3D river spline** (river does not curve horizontally, bird does not bank into river bends, camera does not pre-frame upcoming pipe gaps).
4. **Single audio mute toggle & no music/spatial soundscape** (no independent `Music on/off` vs `Sound on/off`, no generative background music, and only 5 procedural animal props without 14-species behavioral animations).
5. **Standard forward WebGL pass** (no riverbed refraction + Beer-Lambert water absorption, no bird-masked radial/velocity motion blur, bloom, impact flash, or game-over desaturation grade).
