## Parity: 86.3 / 100

features 86.3  (32 counted, must-haves 14 of 14 done)

## By area, weakest first
- rendering & post-fx           40.0  (6 features)
- bird & animation              75.0  (2 features)
- crash & game over             75.0  (3 features)
- audio                         90.0  (4 features)
- loading                      100.0  (2 features)
- title & biome picker         100.0  (2 features)
- core flight                  100.0  (5 features)
- hud & navigation             100.0  (3 features)
- world & biomes               100.0  (2 features)
- wildlife & ambiance          100.0  (2 features)
- testing & debug              100.0  (1 features)

## Missing, in build order
- [should] crash & game over: Elevated pullback death camera looking down at water splash site, no  (Camera shakes on hit in flappy-canyon-3d but does not smoothly pull back and elevate over splash)
- [should] rendering & post-fx: Post-processing pass with bird-masked radial speed motion blur (canyon blurs while bird stays sharp), no  (No post-processing pipeline in worldRenderer.ts yet)
- [should] audio: Continuous spatial biome soundscape mixing river rush + waterfall roar + rapids + wind + bird chirps, partial  (audio.ts shifts a single bandpass pink-noise filter frequency per biome without spatial multi-layer mix)
- [should] bird & animation: Multi-layer fluffy plumage / fur shell shading on bird and mammals, partial  (birdModel.ts has 8 outer alpha shell cards; can be upgraded to custom rim/sheen shell shader)
- [should] rendering & post-fx: Automatic dynamic resolution scaling when frame time exceeds 19.5ms, partial  (engine.ts steps quality preset down after 2.5s < 45fps; continuous DPR scaling is smoother)
- [should] rendering & post-fx: Multi-mip bloom + volumetric god-rays + ACES Filmic tone mapping + vignette, partial  (ACESFilmicToneMapping + additive god-ray planes exist; lacks mip bloom and vignette pass)
- [should] rendering & post-fx: Physically-inspired water shader with riverbed refraction + Beer-Lambert depth absorption + planar/screen reflection + GGX sun specular + shoreline/rapids foam, partial  (Currently MeshStandardMaterial with vertex waves + foam strip + simple bird reflection blob)
- [could] rendering & post-fx: Impact white flash and warm desaturated hurt color grade on Game Over, no  (Needs post-processing uniform integration on crash and gameover states)

## Left out on purpose (not scored)
- Embedded base64 meshes / WebP textures / audio blobs from game.js bundle: Proprietary bundled assets owned by target build; use our own procedural & Blender GLB pipeline
- Minified shader & engine source code inside game.js: Clean-room rule: rebuild techniques in modular TypeScript without copying target code

## Yours, not in the original (not scored)
- Kart-style live rival rank HUD and overtake toast notifications
- Dual-tier realtime session leaderboard (Cloudflare Worker WS + zero-config MQTT WSS + Ghost Rivals)
- Editable player nickname persisted and synced to live leaderboard
- Pause modal with Escape/P shortcut and automatic tab-hide pause
- Manual Graphics Quality selector popover (Auto / Low / Med / High)
- Capacitor iOS & Android native shell with haptics + PWA offline manifest
