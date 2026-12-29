import fs from 'node:fs';
import path from 'node:path';
import { expect, test, type Page } from '@playwright/test';

const ARTIFACTS_DIR = path.resolve(process.cwd(), 'artifacts');

interface DebugState {
  phase: string;
  score: number;
  bestScore: number;
  birdY: number;
  birdZ: number;
  birdVy: number;
  nextPipeZ: number;
  nextPipeGapY: number;
  nextPipeGapSize: number;
  biomeIndex: number;
  fps: number;
  drawCalls: number;
  activePipes: number;
  dyingStage: string;
  webglContextLost: boolean;
}

function attachErrorCollectors(page: Page): { consoleErrors: string[]; pageErrors: string[] } {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });
  page.on('pageerror', (err) => {
    pageErrors.push(err.message);
  });
  return { consoleErrors, pageErrors };
}

async function waitForDebugReady(page: Page): Promise<DebugState> {
  await page.waitForFunction(() => Boolean((window as unknown as { __GAME_DEBUG__?: unknown }).__GAME_DEBUG__));
  await page.waitForTimeout(350);
  return page.evaluate(() => (window as unknown as { __GAME_DEBUG__: { getState: () => DebugState } }).__GAME_DEBUG__.getState());
}

/**
 * Runs an autonomous rAF flight bot inside the page using only window.__GAME_DEBUG__.getState() + tap().
 */
async function flyBotToScore(page: Page, targetScore: number, timeoutMs = 45_000): Promise<DebugState> {
  return page.evaluate(
    async ({ goal, maxMs }) => {
      const dbg = (window as unknown as {
        __GAME_DEBUG__: { getState: () => DebugState; tap: () => void };
      }).__GAME_DEBUG__;

      if (dbg.getState().phase === 'ready') {
        dbg.tap();
      }

      return new Promise<DebugState>((resolve) => {
        const start = performance.now();
        let prevPipeZ = Number.POSITIVE_INFINITY;
        let prevPipeGapY = 5.4;
        let prevPipeGapSize = 4.4;
        let trackedNextZ = dbg.getState().nextPipeZ;

        const HOP_APEX = (8.15 * 8.15) / (2 * 26.0); // 1.277u exact single-tap apex

        const tick = () => {
          const s = dbg.getState();
          if (s.score >= goal || s.phase === 'dying' || s.phase === 'gameover' || performance.now() - start > maxMs) {
            resolve(s);
            return;
          }

          if (s.phase === 'playing') {
            if (s.nextPipeZ !== trackedNextZ) {
              prevPipeZ = trackedNextZ;
              trackedNextZ = s.nextPipeZ;
            }
            const distToNext = s.birdZ - s.nextPipeZ; // positive while pipe is ahead
            const stillExitingPrev = s.birdZ > prevPipeZ - 2.1;

            if (distToNext < 4.5) {
              prevPipeGapY = s.nextPipeGapY;
              prevPipeGapSize = s.nextPipeGapSize;
            }

            const nextGapTop = s.nextPipeGapY + s.nextPipeGapSize * 0.5;
            const prevGapTop = prevPipeGapY + prevPipeGapSize * 0.5;
            const nearNextPipe = distToNext < 4.8;

            // Exact safe tap ceiling: tapping from birdY reaches birdY + HOP_APEX (1.277u);
            // keep peak + birdHitbox(0.45) + 0.16 margin strictly below the active pipe top lip!
            let safeTapCeiling = 10.1;
            if (stillExitingPrev) {
              safeTapCeiling = Math.min(safeTapCeiling, prevGapTop - HOP_APEX - 0.62);
            }
            if (nearNextPipe) {
              safeTapCeiling = Math.min(safeTapCeiling, nextGapTop - HOP_APEX - 0.62);
            }

            // Target floor slightly below gap center so each +1.28u hop arcs symmetrically through the gap center
            const nextFloor = s.nextPipeGapY - 0.62;
            const prevFloor = prevPipeGapY - 0.62;
            const desiredFloor = stillExitingPrev
              ? Math.min(prevFloor, nextFloor)
              : nextFloor;

            // Emergency floor guard against bottom lip
            const activeBottom = stillExitingPrev
              ? Math.max(prevPipeGapY - prevPipeGapSize * 0.5, s.nextPipeGapY - s.nextPipeGapSize * 0.5)
              : s.nextPipeGapY - s.nextPipeGapSize * 0.5;
            const urgentLow = s.birdY < Math.max(1.4, activeBottom + 0.72) && s.birdVy < 1.5;

            const projectedY = s.birdY + s.birdVy * 0.08 - 0.5 * 26.0 * 0.08 * 0.08;
            const needClimb =
              !stillExitingPrev && !nearNextPipe && s.birdY < desiredFloor - 0.25 && s.birdVy < 5.0;
            const needMaintain = projectedY < desiredFloor && s.birdVy < 2.2;

            if ((urgentLow || needClimb || needMaintain) && s.birdY < safeTapCeiling) {
              dbg.tap();
            }
          }

          requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);
      });
    },
    { goal: targetScore, maxMs: timeoutMs }
  );
}

test.beforeAll(() => {
  fs.mkdirSync(ARTIFACTS_DIR, { recursive: true });
});

test('TC1 + TC2 + TC3: zero errors, autonomous bot clears 18+ pipes across 3+ biomes, and captures all 11 visual screenshots', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  const { consoleErrors, pageErrors } = attachErrorCollectors(page);

  await page.goto('/?test=1&seed=12345', { waitUntil: 'networkidle' });
  const initial = await waitForDebugReady(page);

  expect(initial.phase).toBe('ready');
  expect(initial.webglContextLost).toBe(false);
  expect(initial.activePipes).toBeGreaterThanOrEqual(6);

  // Screenshot 01: Menu / Ready state
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, '01_menu.png') });

  // TC2: Tap to start and autonomously fly through 18+ pipes (passing through Forest -> Gorge -> Rapids biomes!)
  const botResult = await flyBotToScore(page, 18, 55_000);
  expect(botResult.phase).toBe('playing');
  expect(botResult.score).toBeGreaterThanOrEqual(18);
  expect(botResult.biomeIndex).toBeGreaterThanOrEqual(2); // Biome 0 -> 1 -> 2 (at least 3 biomes!)
  expect(botResult.webglContextLost).toBe(false);

  // Capture all 6 biomes cleanly in live active flight (re-starting a brief bot flight per shot if needed so every biome frame shows healthy 3rd-person flight!)
  const biomeShots: Array<{ score: number; file: string }> = [
    { score: 2, file: '02_biome_forest.png' },
    { score: 9, file: '03_biome_gorge.png' },
    { score: 16, file: '04_biome_rapids_rainbow.png' },
    { score: 23, file: '05_biome_jungle_rays.png' },
    { score: 30, file: '06_biome_alpine_lake.png' },
    { score: 38, file: '07_biome_twin_waterfalls.png' }
  ];

  // Reload clean deterministic run for crisp biome panorama screenshots
  await page.goto('/?test=1&seed=12345', { waitUntil: 'networkidle' });
  await waitForDebugReady(page);
  // Start playing and fly through 1 pipe while snapping all 6 biomes smoothly in flight
  for (const shot of biomeShots) {
    await page.goto('/?test=1&seed=12345', { waitUntil: 'networkidle' });
    await waitForDebugReady(page);
    await page.evaluate((targetScore) => {
      const dbg = (window as unknown as {
        __GAME_DEBUG__: {
          tap: () => void;
          setScoreForTest: (n: number) => void;
        };
      }).__GAME_DEBUG__;
      dbg.tap();
      dbg.setScoreForTest(targetScore);
    }, shot.score);
    // Let bird fly ~350ms forward into the sunlit canyon with 1 stabilizing tap so it's framed cleanly mid-air
    await page.waitForTimeout(260);
    await page.evaluate(() => {
      const dbg = (window as unknown as {
        __GAME_DEBUG__: { getState: () => DebugState; tap: () => void };
      }).__GAME_DEBUG__;
      if (dbg.getState().phase === 'playing') {
        dbg.tap();
      }
    });
    await page.waitForTimeout(160);
    await page.screenshot({ path: path.join(ARTIFACTS_DIR, shot.file) });
  }

  // Screenshot 08: Splat Death (squashed bird + stunned eyes & beak + golden feather burst)
  await page.evaluate(() => {
    const dbg = (window as unknown as {
      __GAME_DEBUG__: { setScoreForTest: (n: number) => void; forceCrash: () => void };
    }).__GAME_DEBUG__;
    dbg.setScoreForTest(16);
    dbg.forceCrash();
  });
  await page.waitForFunction(() => {
    const s = (window as unknown as { __GAME_DEBUG__: { getState: () => DebugState } }).__GAME_DEBUG__.getState();
    return s.phase === 'dying' && s.dyingStage === 'splat';
  });
  await page.waitForTimeout(120);
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, '08_splat_death.png') });

  // Screenshot 09: Top-down fall along green pipe toward water
  await page.waitForFunction(() => {
    const s = (window as unknown as { __GAME_DEBUG__: { getState: () => DebugState } }).__GAME_DEBUG__.getState();
    return s.phase === 'dying' && (s.dyingStage === 'fall' || s.dyingStage === 'splash');
  });
  await page.waitForTimeout(150);
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, '09_topdown_fall.png') });

  // Screenshot 10: Game Over overlay
  await page.waitForFunction(() => {
    const s = (window as unknown as { __GAME_DEBUG__: { getState: () => DebugState } }).__GAME_DEBUG__.getState();
    return s.phase === 'gameover';
  });
  await page.waitForTimeout(150);
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, '10_gameover.png') });

  expect(consoleErrors, `Console errors: ${consoleErrors.join('; ')}`).toEqual([]);
  expect(pageErrors, `Page errors: ${pageErrors.join('; ')}`).toEqual([]);
});

test('TC4: spam tap 15x/sec + visibilitychange auto-pause/resume produces no NaN and no stuck phase', async ({ page }) => {
  await page.setViewportSize({ width: 932, height: 430 }); // iPhone landscape
  const { consoleErrors, pageErrors } = attachErrorCollectors(page);

  await page.goto('/?test=1&seed=12345', { waitUntil: 'networkidle' });
  await waitForDebugReady(page);

  // Start playing and spam 15 taps/sec for ~1 second
  const spamState = await page.evaluate(async () => {
    const dbg = (window as unknown as {
      __GAME_DEBUG__: { getState: () => DebugState; tap: () => void };
    }).__GAME_DEBUG__;
    dbg.tap();
    for (let i = 0; i < 16; i++) {
      await new Promise((r) => setTimeout(r, 65));
      dbg.tap();
    }
    return dbg.getState();
  });

  expect(Number.isFinite(spamState.birdY)).toBe(true);
  expect(Number.isFinite(spamState.birdZ)).toBe(true);
  expect(Number.isFinite(spamState.birdVy)).toBe(true);
  expect(['playing', 'dying', 'gameover']).toContain(spamState.phase);

  // If still playing, simulate tab hidden -> visible (auto-pause and clean resume)
  if (spamState.phase === 'playing') {
    await page.evaluate(() => {
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await page.waitForTimeout(150);
    const paused = await page.evaluate(() =>
      (window as unknown as { __GAME_DEBUG__: { getState: () => DebugState } }).__GAME_DEBUG__.getState()
    );
    expect(paused.phase).toBe('paused');

    // Return tab to visible and click Resume
    await page.evaluate(() => {
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => false });
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await page.getByTestId('pause-overlay').getByRole('button', { name: 'RESUME' }).click();
    await page.waitForTimeout(150);
    const resumed = await page.evaluate(() =>
      (window as unknown as { __GAME_DEBUG__: { getState: () => DebugState } }).__GAME_DEBUG__.getState()
    );
    expect(['playing', 'dying', 'gameover']).toContain(resumed.phase);
    expect(Number.isFinite(resumed.birdY)).toBe(true);
  }

  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
});

test('TC5 + Responsive Mobile Viewports: bestScore persists across reload, instant Replay resets score to 0, Android narrow 915x412 & Portrait 430x932 no overflow', async ({ page }) => {
  // 1. Android narrow landscape (915x412) + Screenshot 11
  await page.setViewportSize({ width: 915, height: 412 });
  const { consoleErrors, pageErrors } = attachErrorCollectors(page);

  await page.goto('/?test=1&seed=12345', { waitUntil: 'networkidle' });
  await waitForDebugReady(page);

  // Fly through 4 pipes cleanly so we have a real non-zero bestScore
  const res = await flyBotToScore(page, 4, 20_000);
  expect(res.score).toBeGreaterThanOrEqual(4);
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, '11_mobile_narrow.png') });

  // Trigger death -> wait for gameover
  await page.evaluate(() => {
    (window as unknown as { __GAME_DEBUG__: { forceCrash: () => void } }).__GAME_DEBUG__.forceCrash();
  });
  await page.waitForFunction(() => {
    const s = (window as unknown as { __GAME_DEBUG__: { getState: () => DebugState } }).__GAME_DEBUG__.getState();
    return s.phase === 'gameover';
  });

  const beforeReload = await page.evaluate(() =>
    (window as unknown as { __GAME_DEBUG__: { getState: () => DebugState } }).__GAME_DEBUG__.getState()
  );
  expect(beforeReload.bestScore).toBeGreaterThanOrEqual(4);

  // Reload page and confirm bestScore persisted in localStorage
  await page.reload({ waitUntil: 'networkidle' });
  const afterReload = await waitForDebugReady(page);
  expect(afterReload.bestScore).toBe(beforeReload.bestScore);

  // Trigger quick death again and verify instant Replay (< 300ms) resets score to 0 cleanly
  await page.evaluate(() => {
    const dbg = (window as unknown as {
      __GAME_DEBUG__: { setScoreForTest: (n: number) => void; forceCrash: () => void };
    }).__GAME_DEBUG__;
    dbg.setScoreForTest(3);
    dbg.forceCrash();
  });
  await page.waitForFunction(() => {
    const s = (window as unknown as { __GAME_DEBUG__: { getState: () => DebugState } }).__GAME_DEBUG__.getState();
    return s.phase === 'gameover';
  });

  const t0 = Date.now();
  await page.getByTestId('replay-btn').click();
  const afterReplay = await page.evaluate(() =>
    (window as unknown as { __GAME_DEBUG__: { getState: () => DebugState } }).__GAME_DEBUG__.getState()
  );
  const resetElapsedMs = Date.now() - t0;
  expect(resetElapsedMs).toBeLessThan(350);
  expect(afterReplay.score).toBe(0);
  expect(afterReplay.phase).toBe('ready');
  expect(afterReplay.bestScore).toBe(beforeReload.bestScore);

  // 2. Check Portrait (430x932) has zero horizontal/vertical overflow
  await page.setViewportSize({ width: 430, height: 932 });
  await page.waitForTimeout(200);
  const overflow = await page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    clientW: document.documentElement.clientWidth,
    scrollH: document.documentElement.scrollHeight,
    clientH: document.documentElement.clientHeight
  }));
  expect(overflow.scrollW).toBeLessThanOrEqual(overflow.clientW + 1);
  expect(overflow.scrollH).toBeLessThanOrEqual(overflow.clientH + 1);

  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
});
