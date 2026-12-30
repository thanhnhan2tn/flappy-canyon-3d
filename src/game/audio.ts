export class ProceduralAudio {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private ambientGain: GainNode | null = null;
  private ambientFilter: BiquadFilterNode | null = null;
  private ambientSource: AudioBufferSourceNode | null = null;
  private musicGain: GainNode | null = null;
  private currentBiomeIndex = 0;
  private muted: boolean;
  private musicMuted: boolean;
  private unlocked = false;
  private nextMusicNoteAt = 0;
  private nextChirpAt = 0;
  private musicStep = 0;

  constructor(initialMuted = false, initialMusicMuted = initialMuted) {
    this.muted = initialMuted;
    this.musicMuted = initialMusicMuted;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public isMusicMuted(): boolean {
    return this.musicMuted;
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.ambientGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.ambientGain.gain.cancelScheduledValues(now);
      this.ambientGain.gain.setTargetAtTime(muted ? 0 : 0.055, now, 0.05);
    }
  }

  public setMusicMuted(musicMuted: boolean): void {
    this.musicMuted = musicMuted;
    if (this.musicGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.musicGain.gain.cancelScheduledValues(now);
      this.musicGain.gain.setTargetAtTime(musicMuted ? 0 : 0.09, now, 0.05);
    }
  }

  public unlock(): void {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtor) return;
      try {
        this.ctx = new AudioCtor();
        this.noiseBuffer = this.createNoiseBuffer(this.ctx, 2.0);
        this.musicGain = this.ctx.createGain();
        this.musicGain.gain.value = this.musicMuted ? 0 : 0.09;
        this.musicGain.connect(this.ctx.destination);
        this.startAmbientStream();
      } catch {
        return;
      }
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    this.unlocked = true;
  }

  public setAmbientPaused(paused: boolean): void {
    if (!this.ambientGain || !this.ctx) return;
    const now = this.ctx.currentTime;
    const target = paused || this.muted ? 0 : 0.055;
    this.ambientGain.gain.cancelScheduledValues(now);
    this.ambientGain.gain.setTargetAtTime(target, now, 0.05);
  }

  public tick(elapsedSec: number, isPlaying: boolean): void {
    if (!this.ctx || !this.unlocked || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;

    // Gentle generative pentatonic marimba/pad accompaniment
    if (!this.musicMuted && this.musicGain && elapsedSec >= this.nextMusicNoteAt) {
      const interval = isPlaying ? 0.42 : 0.68;
      this.nextMusicNoteAt = elapsedSec + interval;
      const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
      const pattern = [0, 2, 4, 5, 4, 2, 3, 1];
      const noteFreq = scale[pattern[this.musicStep % pattern.length]];
      this.musicStep += 1;

      try {
        const osc = this.ctx.createOscillator();
        const env = this.ctx.createGain();
        osc.type = this.musicStep % 4 === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(noteFreq, now);
        env.gain.setValueAtTime(0.001, now);
        env.gain.linearRampToValueAtTime(isPlaying ? 0.16 : 0.11, now + 0.02);
        env.gain.exponentialRampToValueAtTime(0.001, now + interval * 0.9);
        osc.connect(env);
        env.connect(this.musicGain);
        osc.start(now);
        osc.stop(now + interval);
      } catch {
        // ignore
      }
    }

    // Periodic ambient bird chirp in forest/jungle/lake biomes
    if (!this.muted && elapsedSec >= this.nextChirpAt) {
      this.nextChirpAt = elapsedSec + 2.4 + Math.random() * 2.8;
      try {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        const base = 1600 + Math.random() * 900;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(base, now);
        osc.frequency.exponentialRampToValueAtTime(base * 1.32, now + 0.07);
        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(0.032, now + 0.015);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
        osc.connect(g);
        g.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.12);
      } catch {
        // ignore
      }
    }
  }

  private createNoiseBuffer(ctx: AudioContext, seconds: number): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      // Gentle pink-ish smoothing for softer water/feather sounds
      last = (last + 0.04 * white) / 1.04;
      data[i] = last * 2.8;
    }
    return buffer;
  }

  private startAmbientStream(): void {
    if (!this.ctx || !this.noiseBuffer || this.ambientSource) return;
    try {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      src.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = this.getBiomeAmbientFreq(this.currentBiomeIndex);
      filter.Q.value = 0.7;

      const gain = this.ctx.createGain();
      gain.gain.value = this.muted ? 0 : 0.055;

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      src.start();

      this.ambientSource = src;
      this.ambientFilter = filter;
      this.ambientGain = gain;
    } catch {
      // Ignore audio startup failures on restricted contexts
    }
  }

  public playFlap(): void {
    if (this.muted || !this.ctx || !this.noiseBuffer || !this.unlocked) return;
    try {
      const now = this.ctx.currentTime;

      // Soft feather whoosh
      const noise = this.ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(520, now);
      bp.frequency.exponentialRampToValueAtTime(1180, now + 0.09);
      bp.Q.value = 1.4;

      const nGain = this.ctx.createGain();
      nGain.gain.setValueAtTime(0.001, now);
      nGain.gain.linearRampToValueAtTime(0.16, now + 0.02);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

      noise.connect(bp);
      bp.connect(nGain);
      nGain.connect(this.ctx.destination);
      noise.start(now, Math.random() * 0.8, 0.13);

      // Subtle playful pop
      const osc = this.ctx.createOscillator();
      const oGain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(410, now + 0.075);
      oGain.gain.setValueAtTime(0.06, now);
      oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
      osc.connect(oGain);
      oGain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.09);
    } catch {
      // ignore
    }
  }

  public playScore(score: number): void {
    if (this.muted || !this.ctx || !this.unlocked) return;
    try {
      const now = this.ctx.currentTime;
      // Pentatonic bright chime ascending gently over streak
      const pentatonic = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
      const baseFreq = pentatonic[(score - 1) % pentatonic.length];

      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc1.type = 'triangle';
      osc2.type = 'sine';
      osc1.frequency.setValueAtTime(baseFreq, now);
      osc2.frequency.setValueAtTime(baseFreq * 1.5, now + 0.045);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.13, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(this.ctx.destination);

      osc1.start(now);
      osc2.start(now + 0.045);
      osc1.stop(now + 0.3);
      osc2.stop(now + 0.3);
    } catch {
      // ignore
    }
  }

  public playSplat(): void {
    if (this.muted || !this.ctx || !this.noiseBuffer || !this.unlocked) return;
    try {
      const now = this.ctx.currentTime;

      // Comedic rubbery splat thud
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(195, now);
      osc.frequency.exponentialRampToValueAtTime(52, now + 0.16);

      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(640, now);
      lp.frequency.exponentialRampToValueAtTime(160, now + 0.16);

      gain.gain.setValueAtTime(0.24, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);

      osc.connect(lp);
      lp.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.2);

      // Slap noise crack
      const noise = this.ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;
      const nGain = this.ctx.createGain();
      nGain.gain.setValueAtTime(0.22, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      noise.connect(nGain);
      nGain.connect(this.ctx.destination);
      noise.start(now, 0, 0.14);
    } catch {
      // ignore
    }
  }

  public playSplash(): void {
    if (this.muted || !this.ctx || !this.noiseBuffer || !this.unlocked) return;
    try {
      const now = this.ctx.currentTime;
      const noise = this.ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;

      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1100, now);
      bp.frequency.exponentialRampToValueAtTime(340, now + 0.35);
      bp.Q.value = 0.8;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.28, now + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);

      noise.connect(bp);
      bp.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start(now, 0.2, 0.45);
    } catch {
      // ignore
    }
  }

  private getBiomeAmbientFreq(index: number): number {
    // Biomes with waterfalls/rapids (gorge=1, rapids=2, twin waterfalls=5) sound brighter & rushier
    if (index === 1 || index === 2 || index === 5) return 900;
    if (index === 3) return 520; // sheltered jungle canopy
    if (index === 4) return 560; // calm alpine lake
    return 620; // sunlit forest stream
  }

  public setBiome(index: number): void {
    this.currentBiomeIndex = index;
    if (!this.ambientFilter || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.ambientFilter.frequency.cancelScheduledValues(now);
    this.ambientFilter.frequency.setTargetAtTime(this.getBiomeAmbientFreq(index), now, 0.35);
  }

  public dispose(): void {
    try {
      this.ambientSource?.stop();
      void this.ctx?.close();
    } catch {
      // ignore
    }
    this.ambientSource = null;
    this.ambientFilter = null;
    this.ambientGain = null;
    this.ctx = null;
  }
}
