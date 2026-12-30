# Replica Build Log: Flappy Canyon 3D

| Screen | Date | Status | Notes |
| --- | --- | --- | --- |
| S01 Progressive World Loader | 2026-12-30 | done | 6-stage async loader (`0%–100%`) + WebGL error fallback card using `tokens.css` |
| S02 Title & Hero Orbit | 2026-12-30 | done | 3D hero orbit camera around our plush yellow bird, locked to Canyon with extracted PBR assets (`moss`, `rock`, `leaf`, `bark`, `peb`, `jlf` + normals) |
| S03 Ready Hover | 2026-12-30 | done | Centered `0` score + flap hint over Canyon river before first flap |
| S04 Active Canyon Flight | 2026-12-30 | done | 60fps flight with river spline banking, smart pipe-gap framing, scrolling willow/fern/rock props, 14-species extracted wildlife meshes/textures, 110 GPU ambient particles, and dual Music/Sound audio |
| S05 Crash & Splash Cinematic | 2026-12-30 | done | Hitstop, pipe-face splat squash, tumble fall, feather burst, and water splash |
| S06 Game Over Summary | 2026-12-30 | done | `0.55s` accidental-tap guard, 1-tap restart, and top-3 Kart leaderboard summary |
