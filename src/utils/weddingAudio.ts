import { MusicPresetId } from '../config/wedding';

/**
 * Synthesizes serene polyphonic wedding melodies (Harp, Piano Waltz, Warm Strings)
 * via Web Audio API and also supports custom uploaded/linked audio files.
 */
class WeddingAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isRunning = false;
  private stepIndex = 0;
  private timerId: number | null = null;
  private preset: MusicPresetId = 'harp';
  private customUrl = '';
  private htmlAudio: HTMLAudioElement | null = null;

  private readonly trackChords: Record<
    Exclude<MusicPresetId, 'custom'>,
    { chords: number[][]; intervalMs: number; pattern: number[] }
  > = {
    harp: {
      chords: [
        [146.83, 220.0, 293.66, 369.99, 440.0, 587.33], // Dmaj9
        [123.47, 185.0, 246.94, 293.66, 369.99, 493.88], // Bm7
        [196.0, 246.94, 293.66, 369.99, 440.0, 587.33], // Gmaj9
        [110.0, 164.81, 220.0, 277.18, 329.63, 440.0], // A6/A
      ],
      intervalMs: 540,
      pattern: [0, 2, 3, 4, 5, 4, 3, 2],
    },
    piano: {
      chords: [
        [130.81, 196.0, 261.63, 329.63, 392.0, 523.25], // Cmaj7
        [110.0, 164.81, 220.0, 261.63, 329.63, 440.0], // Am7
        [174.61, 220.0, 261.63, 349.23, 440.0, 523.25], // Fmaj7
        [196.0, 246.94, 293.66, 392.0, 493.88, 587.33], // G6
      ],
      intervalMs: 620,
      pattern: [0, 3, 4, 2, 5, 3],
    },
    strings: {
      chords: [
        [164.81, 246.94, 329.63, 415.3, 493.88, 659.25], // Emaj7
        [138.59, 207.65, 277.18, 329.63, 415.3, 554.37], // C#m7
        [220.0, 277.18, 329.63, 415.3, 493.88, 659.25], // Amaj9
        [123.47, 185.0, 246.94, 311.13, 369.99, 493.88], // B6
      ],
      intervalMs: 760,
      pattern: [0, 2, 4, 5, 4, 3],
    },
  };

  public configure(preset: MusicPresetId, customAudioUrl?: string): void {
    const nextUrl = customAudioUrl?.trim() || '';
    const changed = this.preset !== preset || this.customUrl !== nextUrl;
    this.preset = preset;
    this.customUrl = nextUrl;

    if (changed && this.isRunning) {
      this.pause();
      void this.start();
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private playNote(
    freq: number,
    duration: number,
    volume: number,
    type: OscillatorType
  ) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const noteGain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(type === 'triangle' ? 1600 : 950, now);
    filter.Q.setValueAtTime(0.8, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(volume, now + 0.09);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.06);
  }

  private tick = () => {
    if (!this.isRunning || !this.ctx) return;

    const activePreset: Exclude<MusicPresetId, 'custom'> =
      this.preset === 'custom' ? 'harp' : this.preset;
    const config = this.trackChords[activePreset];
    const len = config.pattern.length;
    const chordIdx = Math.floor(this.stepIndex / len) % config.chords.length;
    const notePos = this.stepIndex % len;
    const chord = config.chords[chordIdx];

    if (notePos === 0) {
      this.playNote(chord[0], 4.4, 0.14, 'sine');
      this.playNote(chord[1], 4.2, 0.09, 'sine');
    }

    const arpFreq = chord[config.pattern[notePos]];
    const leadWave: OscillatorType =
      activePreset === 'strings' ? 'sine' : 'triangle';
    this.playNote(arpFreq, activePreset === 'strings' ? 2.6 : 1.9, 0.09, leadWave);

    if (notePos === Math.floor(len / 2)) {
      this.playNote(chord[5] * 2, 2.2, 0.026, 'sine');
    }

    this.stepIndex += 1;
    this.timerId = window.setTimeout(this.tick, config.intervalMs);
  };

  public async start(): Promise<boolean> {
    if (this.preset === 'custom' && this.customUrl) {
      try {
        if (!this.htmlAudio || this.htmlAudio.src !== this.customUrl) {
          this.htmlAudio?.pause();
          this.htmlAudio = new Audio(this.customUrl);
          this.htmlAudio.loop = true;
          this.htmlAudio.volume = 0.55;
        }
        await this.htmlAudio.play();
        this.isRunning = true;
        return true;
      } catch {
        // Fall back smoothly to synthesized harp if custom audio blocked
      }
    }

    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;

    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }

    if (this.isRunning) return true;
    this.isRunning = true;

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(
      Math.max(this.masterGain.gain.value, 0.0001),
      now
    );
    this.masterGain.gain.exponentialRampToValueAtTime(0.45, now + 1.2);

    this.tick();
    return true;
  }

  public pause(): void {
    this.isRunning = false;
    if (this.htmlAudio) {
      this.htmlAudio.pause();
    }
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(
        Math.max(this.masterGain.gain.value, 0.0001),
        now
      );
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
    }
  }

  public playOpenChime(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    const chimeNotes = [587.33, 739.99, 880.0, 1174.66];
    chimeNotes.forEach((freq, idx) => {
      window.setTimeout(() => {
        this.playNote(freq, 1.8, 0.07, 'sine');
      }, idx * 90);
    });
  }
}

export const weddingAudio = new WeddingAudioEngine();
