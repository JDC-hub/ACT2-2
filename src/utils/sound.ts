export type SoundtrackAct = 'prologue' | 'act1' | 'act2';

interface ActThemeConfig {
  stepMs: number;
  bassNotes: number[];
  leadNotes: number[];
  harmonyNotes: number[];
  bassWave: OscillatorType;
  leadWave: OscillatorType;
  leadGain: number;
  bassGain: number;
}

const ACT_THEMES: Record<SoundtrackAct, ActThemeConfig> = {
  // Prologue — "Ashen Curfew": sparse Dorian/minor bell arpeggios & foghorn sub-drone
  prologue: {
    stepMs: 325,
    bassNotes: [73.42, 0, 0, 0, 65.41, 0, 0, 0, 82.41, 0, 0, 0, 61.74, 0, 0, 0], // D2 -> C2 -> E2 -> B1
    leadNotes: [293.66, 0, 349.23, 0, 440.0, 0, 329.63, 0, 293.66, 0, 261.63, 0, 220.0, 0, 246.94, 0],
    harmonyNotes: [0, 0, 220.0, 0, 0, 0, 261.63, 0, 0, 0, 196.0, 0, 0, 0, 164.81, 0],
    bassWave: 'triangle',
    leadWave: 'sine',
    leadGain: 0.022,
    bassGain: 0.028,
  },
  // Act I (Pelagos) — "Sunken Canticle": rolling 6/8 sea swell, hollow pelagic melody & sonar chimes
  act1: {
    stepMs: 340,
    bassNotes: [65.41, 0, 0, 98.0, 0, 0, 73.42, 0, 0, 87.31, 0, 0], // C2 -> G2 -> D2 -> F2
    leadNotes: [261.63, 0, 311.13, 392.0, 0, 349.23, 293.66, 0, 261.63, 233.08, 0, 196.0],
    harmonyNotes: [0, 392.0, 0, 0, 523.25, 0, 0, 440.0, 0, 0, 349.23, 0],
    bassWave: 'sine',
    leadWave: 'triangle',
    leadGain: 0.02,
    bassGain: 0.03,
  },
  // Act II (Terravora) — "Scorched Mesas": Phrygian dominant metallic plucks & deep frame pulse
  act2: {
    stepMs: 280,
    bassNotes: [82.41, 0, 82.41, 0, 87.31, 0, 82.41, 0, 98.0, 0, 87.31, 0, 73.42, 0, 82.41, 0], // E2-F2 Phrygian pulse
    leadNotes: [329.63, 349.23, 0, 415.3, 440.0, 0, 349.23, 329.63, 0, 293.66, 329.63, 0, 246.94, 0, 220.0, 0],
    harmonyNotes: [164.81, 0, 0, 0, 174.61, 0, 0, 0, 196.0, 0, 0, 0, 146.83, 0, 0, 0],
    bassWave: 'sawtooth',
    leadWave: 'triangle',
    leadGain: 0.018,
    bassGain: 0.016,
  },
};

class SoundEngine {
  private ctx: AudioContext | null = null;
  private musicTimer: number | null = null;
  private stepIdx = 0;
  private activeTrack: SoundtrackAct = 'prologue';
  private bossTension = false;

  public enabled = true;
  public musicEnabled = true;

  private ensureCtx(): AudioContext | null {
    if ((!this.enabled && !this.musicEnabled) || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public unlockAudio() {
    const ctx = this.ensureCtx();
    if (ctx && this.musicEnabled && this.musicTimer === null) {
      this.startMusicLoop();
    }
  }

  public setSoundtrack(track: SoundtrackAct, isBoss = false) {
    const trackChanged = this.activeTrack !== track;
    this.activeTrack = track;
    this.bossTension = isBoss;
    if (trackChanged) {
      this.stepIdx = 0;
      if (this.musicTimer !== null) {
        window.clearInterval(this.musicTimer);
        this.musicTimer = null;
      }
    }
    if (this.musicEnabled && this.ctx && this.ctx.state === 'running' && this.musicTimer === null) {
      this.startMusicLoop();
    }
  }

  public setMusicEnabled(enabled: boolean) {
    this.musicEnabled = enabled;
    if (!enabled) {
      this.stopMusic();
    } else {
      const ctx = this.ensureCtx();
      if (ctx) {
        this.startMusicLoop();
      }
    }
  }

  public stopMusic() {
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  private startMusicLoop() {
    if (this.musicTimer !== null || !this.musicEnabled) return;
    const cfg = ACT_THEMES[this.activeTrack];
    this.musicTimer = window.setInterval(() => {
      if (!this.musicEnabled || !this.ctx || this.ctx.state !== 'running') return;
      this.playMusicStep();
    }, cfg.stepMs);
  }

  private playMusicStep() {
    const ctx = this.ctx;
    if (!ctx || !this.musicEnabled) return;
    const cfg = ACT_THEMES[this.activeTrack];
    const now = ctx.currentTime;
    const len = cfg.bassNotes.length;
    const idx = this.stepIdx % len;
    this.stepIdx = (this.stepIdx + 1) % 4096;

    const bassFreq = cfg.bassNotes[idx];
    const leadFreq = cfg.leadNotes[idx % cfg.leadNotes.length];
    const harmFreq = cfg.harmonyNotes[idx % cfg.harmonyNotes.length];

    if (bassFreq > 0) {
      this.scheduleNote(ctx, bassFreq, now, cfg.stepMs * 0.0022, cfg.bassWave, cfg.bassGain);
    }
    if (leadFreq > 0) {
      this.scheduleNote(ctx, leadFreq, now, cfg.stepMs * 0.0017, cfg.leadWave, cfg.leadGain);
    }
    if (harmFreq > 0) {
      this.scheduleNote(ctx, harmFreq, now, cfg.stepMs * 0.0014, 'sine', cfg.leadGain * 0.55);
    }
    // Dynamic boss tension pulse: subtle low fifth/tritone undertone when facing a General or Harbinger
    if (this.bossTension && idx % 2 === 0 && bassFreq > 0) {
      this.scheduleNote(ctx, bassFreq * 1.498, now + 0.02, 0.24, 'triangle', 0.014);
    }
  }

  private scheduleNote(
    ctx: AudioContext,
    freq: number,
    startTime: number,
    durationSec: number,
    wave: OscillatorType,
    peakGain: number
  ) {
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, startTime);
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.max(0.08, durationSec));
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(startTime);
      osc.stop(startTime + Math.max(0.1, durationSec) + 0.02);
    } catch {
      // ignore audio scheduling failure
    }
  }

  public playHit(isCrit = false) {
    if (!this.enabled) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = isCrit ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(isCrit ? 520 : 280, now);
    osc.frequency.exponentialRampToValueAtTime(isCrit ? 190 : 95, now + 0.09);
    gain.gain.setValueAtTime(isCrit ? 0.14 : 0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  public playSkill(type: 'swordsman' | 'mage' | 'light' | 'sword' | 'staff' | 'dual' = 'mage') {
    if (!this.enabled) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const isSword = type === 'swordsman' || type === 'sword';
    const isLight = type === 'light' || type === 'dual';
    const freqs = isSword ? [340, 620] : isLight ? [440, 660, 880] : [520, 780];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = isSword ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(f, now + idx * 0.04);
      osc.frequency.exponentialRampToValueAtTime(f * 1.35, now + idx * 0.04 + 0.16);
      gain.gain.setValueAtTime(0.06, now + idx * 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.04 + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.04);
      osc.stop(now + idx * 0.04 + 0.19);
    });
  }

  public playUpgrade() {
    if (!this.enabled) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.055);
      gain.gain.setValueAtTime(0.08, now + i * 0.055);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.055 + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.055);
      osc.stop(now + i * 0.055 + 0.2);
    });
  }

  public playClick() {
    if (!this.enabled) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.04);
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);
  }
}

export const sound = new SoundEngine();
