import { ProceduralAudio } from './audio';
import {
  BIOMES,
  BIOME_SHORT_LABELS,
  getBiomeIndexForScore,
  getRadianceBoostForScore
} from './biomeSystem';
import { checkBirdCollision, evaluateScoreGates } from './collision';
import {
  GRAVITY,
  HITSTOP_DURATION,
  MAX_FALL_CINEMATIC_DURATION,
  MAX_FRAME_DT,
  MIN_BIRD_Y,
  PIPE_POOL_SIZE,
  SPLASH_SETTLE_DURATION,
  SPLAT_STICK_DURATION,
  WATER_Y,
  type QualityPreset,
  type ResolvedQuality
} from './constants';
import {
  initMobileShell,
  triggerHapticHeavy,
  triggerHapticScore,
  triggerHapticTap
} from './haptics';
import {
  bufferTap,
  clamp,
  createBirdPhysicsState,
  resetBirdPhysics,
  stepIdleHover,
  stepPlayingPhysics,
  type BirdPhysicsState
} from './physics';
import {
  getForwardSpeedForScore,
  PipeGenerator,
  type PipeData
} from './pipeGenerator';
import {
  beginDying,
  createStateMachine,
  enterTitle,
  finishDying,
  incrementScore,
  pauseGame,
  resetForReplay,
  resumeGame,
  startPlaying,
  transitionPhase,
  type GamePhase,
  type GameStateMachine
} from './stateMachine';
import { loadPrefs, savePrefs, type StoredPrefs } from './storage';
import { WorldRenderer } from './worldRenderer';

export interface GameHudSnapshot {
  phase: GamePhase;
  score: number;
  bestScore: number;
  isNewBest: boolean;
  muted: boolean;
  musicMuted: boolean;
  startBiomeIndex: number;
  quality: QualityPreset;
  resolvedQuality: ResolvedQuality;
  biomeIndex: number;
  biomeName: string;
  biomeShortLabel: string;
  scorePulseId: number;
  loadProgress: number;
  loadLabel: string;
  bootError: string | null;
}

export interface GameDebugState {
  phase: GamePhase;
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

export interface GameDebugHook {
  getState: () => GameDebugState;
  tap: () => void;
  setScoreForTest: (n: number) => void;
  forceCrash: () => void;
}

declare global {
  interface Window {
    __GAME_DEBUG__?: GameDebugHook;
  }
}

function isDebugEnabled(): boolean {
  if (typeof window === 'undefined') return false;
  if (import.meta.env.DEV) return true;
  try {
    return new URLSearchParams(window.location.search).has('test');
  } catch {
    return false;
  }
}

function getQuerySeed(): number {
  if (typeof window === 'undefined') return 202501;
  try {
    const raw = new URLSearchParams(window.location.search).get('seed');
    if (raw !== null) {
      const parsed = Number.parseInt(raw, 10);
      if (Number.isFinite(parsed)) return parsed;
    }
  } catch {
    // ignore
  }
  return Math.floor(Date.now() % 1_000_000) || 202501;
}

function detectInitialQuality(): ResolvedQuality {
  if (typeof navigator === 'undefined') return 'high';
  const cores = navigator.hardwareConcurrency || 4;
  if (cores <= 2) return 'low';
  if (cores <= 4) return 'medium';
  return 'high';
}

export class FlappyCanyonEngine {
  private readonly container: HTMLElement;
  private readonly onHudChange: (hud: GameHudSnapshot) => void;
  private readonly renderer: WorldRenderer;
  private readonly audio: ProceduralAudio;
  private readonly sm: GameStateMachine;
  private readonly bird: BirdPhysicsState;
  private readonly pipeGen: PipeGenerator;
  private readonly pipes: PipeData[] = [];

  private prefs: StoredPrefs;
  private resolvedQuality: ResolvedQuality;
  private isNewBestRun = false;
  private scorePulseId = 0;
  private loadProgress = 18;
  private loadLabel = 'Digging the river';
  private bootError: string | null = null;

  // Dying / Splat cinematic state
  private splatPipeZ = 0;
  private splatPipeY = 5.4;
  private hitWasWater = false;
  private fallVy = 0;
  private cameraShake = 0;

  // Frame loop & FPS telemetry
  private rafId = 0;
  private lastFrameTime = 0;
  private elapsed = 0;
  private fps = 60;
  private fpsAccum = 0;
  private fpsFrames = 0;
  private lowFpsSeconds = 0;
  private skimTimer = 0;
  private lastBiomeIndex = 0;
  private disposed = false;

  constructor(container: HTMLElement, onHudChange: (hud: GameHudSnapshot) => void) {
    this.container = container;
    this.onHudChange = onHudChange;

    this.prefs = loadPrefs();
    this.resolvedQuality =
      this.prefs.quality === 'auto' ? detectInitialQuality() : this.prefs.quality;

    this.sm = createStateMachine(this.prefs.bestScore, 'loading');
    this.bird = createBirdPhysicsState();
    this.pipeGen = new PipeGenerator(getQuerySeed());
    this.audio = new ProceduralAudio(this.prefs.muted, this.prefs.musicMuted);

    try {
      this.renderer = new WorldRenderer(container, this.resolvedQuality);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'WebGL initialization failed';
      this.bootError = `This browser could not start the game: ${msg}`;
      this.emitHud();
      throw err;
    }

    this.lastBiomeIndex = this.prefs.startBiomeIndex;
    this.refillPipePool(0);
    this.renderer.resetEffects(this.prefs.startBiomeIndex, 0);
    this.audio.setBiome(this.prefs.startBiomeIndex);

    void initMobileShell();
    this.bindEvents();
    this.registerDebugHook();
    this.emitHud();

    this.lastFrameTime = performance.now();
    this.rafId = requestAnimationFrame(this.loop);
    void this.runBootSequence();
  }

  private async runBootSequence(): Promise<void> {
    const stages: Array<[number, string]> = [
      [26, 'Digging the river'],
      [44, 'Growing the forest'],
      [66, 'Letting the sun in'],
      [82, 'Polishing the pipes'],
      [92, 'Waking the bird'],
      [100, 'Calling the animals']
    ];
    for (const [pct, label] of stages) {
      if (this.disposed) return;
      this.loadProgress = pct;
      this.loadLabel = label;
      this.emitHud();
      await new Promise((resolve) => setTimeout(resolve, 45));
    }
    if (this.disposed) return;
    transitionPhase(this.sm, 'title');
    this.emitHud();
  }

  private bindEvents(): void {
    window.addEventListener('resize', this.handleResize);
    window.addEventListener('orientationchange', this.handleResize);
    window.addEventListener('keydown', this.handleKeyDown);
    document.addEventListener('visibilitychange', this.handleVisibilityChange);
  }

  private registerDebugHook(): void {
    if (!isDebugEnabled()) return;
    window.__GAME_DEBUG__ = {
      getState: () => this.getDebugState(),
      tap: () => this.handleTap(),
      setScoreForTest: (n: number) => this.setScoreForTest(n),
      forceCrash: () => this.forceCrashForTest()
    };
  }

  private refillPipePool(startZ: number): void {
    this.pipes.length = 0;
    this.pipeGen.reset(this.pipeGen.getSeed(), startZ);
    for (let i = 0; i < PIPE_POOL_SIZE; i++) {
      this.pipes.push(this.pipeGen.generateNext());
    }
  }

  private recyclePassedPipes(): void {
    while (this.pipes.length > 0 && this.pipes[0].z > this.bird.z + 18) {
      this.pipes.shift();
      this.pipes.push(this.pipeGen.generateNext());
    }
  }

  private getNextPipe(): PipeData | null {
    for (let i = 0; i < this.pipes.length; i++) {
      if (!this.pipes[i].passed) return this.pipes[i];
    }
    return this.pipes[0] ?? null;
  }

  public handleTap(): void {
    if (this.disposed || this.sm.phase === 'loading') return;
    this.audio.unlock();

    if (this.sm.phase === 'title') {
      transitionPhase(this.sm, 'ready');
      this.audio.setAmbientPaused(false);
      this.emitHud();
      return;
    }

    if (this.sm.phase === 'gameover') {
      if (performance.now() - this.sm.gameoverEnteredAt > 550) {
        this.replay();
      }
      return;
    }

    if (this.sm.phase === 'ready') {
      // Align first pipes right ahead of current idle hover Z so transition is seamless
      this.refillPipePool(this.bird.z);
      this.isNewBestRun = false;
      startPlaying(this.sm);
      bufferTap(this.bird);
      this.audio.setAmbientPaused(false);
      this.emitHud();
      return;
    }

    if (this.sm.phase === 'playing') {
      bufferTap(this.bird);
      return;
    }
  }

  public togglePause(): void {
    if (this.sm.phase === 'playing') {
      pauseGame(this.sm);
      this.audio.setAmbientPaused(true);
      this.emitHud();
    } else if (this.sm.phase === 'paused') {
      resumeGame(this.sm);
      this.audio.setAmbientPaused(false);
      this.lastFrameTime = performance.now();
      this.emitHud();
    }
  }

  public toggleMute(): void {
    this.audio.unlock();
    this.prefs.muted = !this.prefs.muted;
    this.audio.setMuted(this.prefs.muted);
    savePrefs(this.prefs);
    this.emitHud();
  }

  public toggleMusic(): void {
    this.audio.unlock();
    this.prefs.musicMuted = !this.prefs.musicMuted;
    this.audio.setMusicMuted(this.prefs.musicMuted);
    savePrefs(this.prefs);
    this.emitHud();
  }

  public setStartBiome(index: number): void {
    const clamped = ((Math.floor(index) % BIOMES.length) + BIOMES.length) % BIOMES.length;
    this.prefs.startBiomeIndex = clamped;
    this.lastBiomeIndex = clamped;
    savePrefs(this.prefs);
    this.renderer.snapBiome(clamped, 0);
    this.audio.setBiome(clamped);
    this.emitHud();
  }

  public returnToTitle(): void {
    this.audio.unlock();
    enterTitle(this.sm);
    resetBirdPhysics(this.bird);
    this.isNewBestRun = false;
    this.cameraShake = 0;
    this.hitWasWater = false;
    this.fallVy = 0;
    this.skimTimer = 0;
    this.lastBiomeIndex = this.prefs.startBiomeIndex;
    this.refillPipePool(0);
    this.renderer.resetEffects(this.prefs.startBiomeIndex, 0);
    this.audio.setBiome(this.prefs.startBiomeIndex);
    this.audio.setAmbientPaused(false);
    this.emitHud();
  }

  public setQualityPreset(preset: QualityPreset): void {
    this.prefs.quality = preset;
    this.resolvedQuality = preset === 'auto' ? detectInitialQuality() : preset;
    this.renderer.setQuality(this.resolvedQuality);
    savePrefs(this.prefs);
    this.emitHud();
  }

  public replay(): void {
    this.audio.unlock();
    resetForReplay(this.sm);
    resetBirdPhysics(this.bird);
    this.isNewBestRun = false;
    this.cameraShake = 0;
    this.hitWasWater = false;
    this.fallVy = 0;
    this.skimTimer = 0;
    this.lastBiomeIndex = this.prefs.startBiomeIndex;
    this.refillPipePool(0);
    this.renderer.resetEffects(this.prefs.startBiomeIndex, 0);
    this.audio.setBiome(this.prefs.startBiomeIndex);
    this.audio.setAmbientPaused(false);
    this.emitHud();
  }

  private setScoreForTest(n: number): void {
    if (!isDebugEnabled()) return;
    const score = Math.max(0, Math.floor(n));
    this.sm.score = score;
    if (score > this.sm.bestScore) {
      this.sm.bestScore = score;
    }
    const biomeIdx = getBiomeIndexForScore(score);
    const boost = getRadianceBoostForScore(score);
    this.renderer.snapBiome(biomeIdx, boost);
    this.emitHud();
  }

  private forceCrashForTest(): void {
    if (!isDebugEnabled()) return;
    if (this.sm.phase === 'gameover' || this.sm.phase === 'dying' || this.sm.phase === 'paused') {
      const savedScore = this.sm.score;
      resetForReplay(this.sm);
      resetBirdPhysics(this.bird);
      this.sm.score = savedScore;
      this.refillPipePool(0);
      startPlaying(this.sm);
    } else if (this.sm.phase === 'ready') {
      this.refillPipePool(this.bird.z);
      startPlaying(this.sm);
    }
    if (this.sm.phase !== 'playing') return;

    const targetPipe = this.getNextPipe();
    if (targetPipe) {
      const gapTop = targetPipe.gapY + targetPipe.gapSize * 0.5;
      this.bird.z = targetPipe.z + targetPipe.flangeRadius + 0.12;
      this.bird.y = gapTop + 0.42;
      this.triggerDeath('top-pipe', this.bird.y, targetPipe.z + targetPipe.flangeRadius);
    } else {
      this.triggerDeath('top-pipe', this.bird.y, this.bird.z - 0.5);
    }
  }

  private triggerDeath(target: 'top-pipe' | 'bottom-pipe' | 'water', impactY: number, impactZ: number): void {
    if (!beginDying(this.sm, 'hitstop')) return;

    this.hitWasWater = target === 'water';
    this.splatPipeY = impactY;
    this.splatPipeZ = impactZ;
    this.bird.y = impactY;
    this.bird.z = impactZ;
    this.bird.vy = 0;
    this.fallVy = 0;
    this.cameraShake = 0.28;

    triggerHapticHeavy();
    if (this.hitWasWater) {
      this.audio.playSplash();
      this.renderer.triggerWaterSplash(0, this.bird.z);
    } else {
      this.audio.playSplat();
      this.renderer.triggerFeatherBurst(0, impactY, impactZ);
    }

    if (this.sm.score > this.prefs.bestScore) {
      this.prefs.bestScore = this.sm.score;
      this.sm.bestScore = this.sm.score;
      savePrefs(this.prefs);
    }

    this.emitHud();
  }

  private stepDyingCinematic(dt: number): void {
    this.sm.dyingTimer += dt;
    this.cameraShake = Math.max(0, this.cameraShake - dt * 1.4);

    if (this.sm.dyingStage === 'hitstop') {
      if (this.sm.dyingTimer >= HITSTOP_DURATION) {
        this.sm.dyingTimer = 0;
        if (this.hitWasWater) {
          this.sm.dyingStage = 'splash';
        } else {
          this.sm.dyingStage = 'splat';
        }
      }
      return;
    }

    if (this.sm.dyingStage === 'splat') {
      // Bird remains squashed against front face of pipe for ~0.45s
      this.bird.y = this.splatPipeY;
      this.bird.z = this.splatPipeZ;
      if (this.sm.dyingTimer >= SPLAT_STICK_DURATION) {
        this.sm.dyingStage = 'fall';
        this.sm.dyingTimer = 0;
        this.fallVy = 1.6; // slight pop-off before falling down the pipe
      }
      return;
    }

    if (this.sm.dyingStage === 'fall') {
      this.fallVy = clamp(this.fallVy + GRAVITY * 0.85 * dt, -18, 8);
      this.bird.y += this.fallVy * dt;
      this.bird.z += 1.45 * dt; // peel back slightly away from pipe shaft

      if (this.bird.y <= WATER_Y + 0.15 || this.sm.dyingTimer >= MAX_FALL_CINEMATIC_DURATION) {
        this.bird.y = WATER_Y + 0.12;
        this.sm.dyingStage = 'splash';
        this.sm.dyingTimer = 0;
        this.audio.playSplash();
        this.renderer.triggerWaterSplash(0, this.bird.z);
      }
      return;
    }

    if (this.sm.dyingStage === 'splash') {
      if (this.sm.dyingTimer >= SPLASH_SETTLE_DURATION) {
        finishDying(this.sm, performance.now());
        if (this.sm.score > this.prefs.bestScore) {
          this.prefs.bestScore = this.sm.score;
          savePrefs(this.prefs);
        }
        this.emitHud();
      }
    }
  }

  private loop = (now: number): void => {
    if (this.disposed) return;

    const rawDt = (now - this.lastFrameTime) / 1000;
    this.lastFrameTime = now;
    const dt = clamp(Number.isFinite(rawDt) ? rawDt : 1 / 60, 0, MAX_FRAME_DT);

    // FPS tracking + Auto Quality adaptation
    this.fpsAccum += rawDt > 0 && rawDt < 1 ? rawDt : 1 / 60;
    this.fpsFrames += 1;
    if (this.fpsAccum >= 0.5) {
      this.fps = Math.round(this.fpsFrames / this.fpsAccum);
      this.fpsAccum = 0;
      this.fpsFrames = 0;

      if (this.prefs.quality === 'auto' && this.sm.phase === 'playing') {
        if (this.fps < 36) {
          this.lowFpsSeconds += 0.5;
          if (this.lowFpsSeconds >= 2.5 && this.resolvedQuality !== 'low') {
            this.resolvedQuality = this.resolvedQuality === 'high' ? 'medium' : 'low';
            this.renderer.setQuality(this.resolvedQuality);
            this.lowFpsSeconds = 0;
            this.emitHud();
          }
        } else {
          this.lowFpsSeconds = 0;
        }
      }
    }

    if (this.sm.phase !== 'paused') {
      this.elapsed += dt;
    }

    if (this.sm.phase === 'ready' || this.sm.phase === 'title' || this.sm.phase === 'loading') {
      stepIdleHover(this.bird, dt);
      // Keep pipes gently streaming far ahead in background preview
      if (this.pipes.length === 0 || this.pipes[0].z > this.bird.z + 18) {
        this.recyclePassedPipes();
      }
    } else if (this.sm.phase === 'playing') {
      const speed = getForwardSpeedForScore(this.sm.score);
      stepPlayingPhysics(this.bird, dt, speed, (tapped) => {
        if (tapped) {
          this.audio.playFlap();
          triggerHapticTap();
        }

        // Check forgiving sphere collision
        const hit = checkBirdCollision(this.bird.y, this.bird.z, this.pipes);
        if (hit.hit && hit.target !== 'none') {
          this.triggerDeath(hit.target, hit.impactY, hit.impactZ);
          return true; // stop remaining fixed ticks this frame
        }

        // Evaluate score gates (+1 strictly once per pipe)
        const passed = evaluateScoreGates(this.bird.z, this.pipes);
        if (passed.length > 0) {
          for (let i = 0; i < passed.length; i++) {
            const isRecord = incrementScore(this.sm);
            if (isRecord) {
              this.isNewBestRun = true;
              this.prefs.bestScore = this.sm.bestScore;
              savePrefs(this.prefs);
            }
            this.scorePulseId += 1;
            this.audio.playScore(this.sm.score);
            if (this.sm.score % 5 === 0) {
              triggerHapticScore();
            }
          }
          this.emitHud();
        }

        this.recyclePassedPipes();
        return false;
      });
    } else if (this.sm.phase === 'dying') {
      this.stepDyingCinematic(dt);
    }

    const nextPipe = this.getNextPipe();
    const biomeIdx = getBiomeIndexForScore(this.sm.score, this.prefs.startBiomeIndex);
    const radianceBoost = getRadianceBoostForScore(this.sm.score);

    if (biomeIdx !== this.lastBiomeIndex) {
      this.lastBiomeIndex = biomeIdx;
      this.audio.setBiome(biomeIdx);
    }

    if (this.sm.phase === 'playing') {
      if (this.skimTimer > 0) {
        this.skimTimer -= dt;
      }
      if (this.bird.y < 1.6 && this.skimTimer <= 0) {
        this.renderer.triggerSkimSpray(this.bird.z);
        this.skimTimer = 0.12;
      }
    }

    if (this.sm.phase !== 'paused') {
      this.audio.tick(this.elapsed, this.sm.phase === 'playing');
    }

    this.renderer.render({
      phase: this.sm.phase,
      dyingStage: this.sm.dyingStage,
      dyingTimer: this.sm.dyingTimer,
      birdY: this.bird.y,
      birdZ: this.bird.z,
      birdPitch: this.bird.pitch,
      birdRoll: this.bird.roll,
      birdWingPhase: this.bird.wingPhase,
      birdFlapTimer: this.bird.flapVisualTimer,
      pipes: this.pipes,
      nextPipe,
      targetBiomeIndex: biomeIdx,
      radianceBoost,
      cameraShake: this.cameraShake,
      splatPipeZ: this.splatPipeZ,
      splatPipeY: this.splatPipeY,
      dt: this.sm.phase === 'paused' ? 0 : dt,
      elapsed: this.elapsed
    });

    this.rafId = requestAnimationFrame(this.loop);
  };

  private getDebugState(): GameDebugState {
    const nextPipe = this.getNextPipe();
    return {
      phase: this.sm.phase,
      score: this.sm.score,
      bestScore: this.sm.bestScore,
      birdY: Number(this.bird.y.toFixed(4)),
      birdZ: Number(this.bird.z.toFixed(4)),
      birdVy: Number(this.bird.vy.toFixed(4)),
      nextPipeZ: nextPipe ? Number(nextPipe.z.toFixed(4)) : 0,
      nextPipeGapY: nextPipe ? Number(nextPipe.gapY.toFixed(4)) : 5.4,
      nextPipeGapSize: nextPipe ? Number(nextPipe.gapSize.toFixed(4)) : 4.4,
      biomeIndex: getBiomeIndexForScore(this.sm.score),
      fps: this.fps,
      drawCalls: this.renderer.getDrawCalls(),
      activePipes: this.pipes.length,
      dyingStage: this.sm.dyingStage,
      webglContextLost: this.renderer.isContextLost()
    };
  }

  private emitHud(): void {
    const biomeIndex = getBiomeIndexForScore(this.sm.score, this.prefs.startBiomeIndex);
    this.onHudChange({
      phase: this.sm.phase,
      score: this.sm.score,
      bestScore: this.sm.bestScore,
      isNewBest: this.isNewBestRun,
      muted: this.prefs.muted,
      musicMuted: this.prefs.musicMuted,
      startBiomeIndex: this.prefs.startBiomeIndex,
      quality: this.prefs.quality,
      resolvedQuality: this.resolvedQuality,
      biomeIndex,
      biomeName: BIOMES[biomeIndex]?.name ?? 'Sunlit Forest Stream',
      biomeShortLabel: BIOME_SHORT_LABELS[biomeIndex] ?? 'Forest',
      scorePulseId: this.scorePulseId,
      loadProgress: this.loadProgress,
      loadLabel: this.loadLabel,
      bootError: this.bootError
    });
  }

  private handleResize = (): void => {
    const rect = this.container.getBoundingClientRect();
    this.renderer.resize(
      rect.width || window.innerWidth,
      rect.height || window.innerHeight
    );
  };

  private handleKeyDown = (e: KeyboardEvent): void => {
    if (this.sm.phase === 'title' && (e.code === 'ArrowLeft' || e.code === 'ArrowRight')) {
      e.preventDefault();
      this.setStartBiome(this.prefs.startBiomeIndex + (e.code === 'ArrowRight' ? 1 : -1));
      return;
    }
    if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'Enter' || e.code === 'KeyW') {
      e.preventDefault();
      this.handleTap();
    } else if (e.code === 'Escape' || e.code === 'KeyP') {
      if (this.sm.phase === 'playing' || this.sm.phase === 'paused') {
        e.preventDefault();
        this.togglePause();
      }
    } else if (e.code === 'KeyM') {
      this.toggleMute();
    }
  };

  private handleVisibilityChange = (): void => {
    if (document.hidden) {
      if (this.sm.phase === 'playing') {
        pauseGame(this.sm);
        this.audio.setAmbientPaused(true);
        this.emitHud();
      } else {
        this.audio.setAmbientPaused(true);
      }
    } else {
      this.lastFrameTime = performance.now();
      if (this.sm.phase !== 'paused') {
        this.audio.setAmbientPaused(false);
      }
    }
  };

  public dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('orientationchange', this.handleResize);
    window.removeEventListener('keydown', this.handleKeyDown);
    document.removeEventListener('visibilitychange', this.handleVisibilityChange);
    if (window.__GAME_DEBUG__) {
      delete window.__GAME_DEBUG__;
    }
    this.audio.dispose();
    this.renderer.dispose();
  }
}

export { MIN_BIRD_Y };
