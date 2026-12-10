type AudioContextConstructor = typeof AudioContext;

interface ToneStep {
  frequency: number;
  duration: number;
  delay?: number;
  type?: OscillatorType;
  gain?: number;
}

/**
 * Synthesizes crisp, lightweight game audio using the browser Web Audio API.
 * Never autoplays before user interaction; AudioContext unlocks on gesture.
 */
class SoundEffectsService {
  private context: AudioContext | null = null;
  private muted = false;

  private getAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') {
      return null;
    }

    if (this.context) {
      return this.context;
    }

    const AudioCtx: AudioContextConstructor | undefined =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: AudioContextConstructor })
        .webkitAudioContext;

    if (!AudioCtx) {
      return null;
    }

    try {
      this.context = new AudioCtx();
      return this.context;
    } catch {
      return null;
    }
  }

  public unlock(): void {
    const ctx = this.getAudioContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private playSequence(steps: ToneStep[]): void {
    if (this.muted) {
      return;
    }

    const ctx = this.getAudioContext();
    if (!ctx) {
      return;
    }

    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const baseTime = ctx.currentTime;

    for (const step of steps) {
      const startTime = baseTime + (step.delay ?? 0);
      const duration = step.duration;
      const peakGain = step.gain ?? 0.09;

      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.type = step.type ?? 'sine';
      oscillator.frequency.setValueAtTime(step.frequency, startTime);

      gainNode.gain.setValueAtTime(0.0001, startTime);
      gainNode.gain.linearRampToValueAtTime(peakGain, startTime + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.start(startTime);
      oscillator.stop(startTime + duration + 0.02);
    }
  }

  public playClick(): void {
    this.playSequence([{ frequency: 420, duration: 0.045, type: 'sine', gain: 0.05 }]);
  }

  public playHint(): void {
    this.playSequence([
      { frequency: 587.33, duration: 0.08, delay: 0, type: 'sine', gain: 0.07 },
      { frequency: 880, duration: 0.12, delay: 0.06, type: 'sine', gain: 0.08 },
    ]);
  }

  public playCorrect(): void {
    this.playSequence([
      { frequency: 523.25, duration: 0.085, delay: 0, type: 'sine', gain: 0.09 },
      { frequency: 659.25, duration: 0.13, delay: 0.065, type: 'sine', gain: 0.1 },
    ]);
  }

  public playIncorrect(): void {
    this.playSequence([
      { frequency: 220, duration: 0.09, delay: 0, type: 'triangle', gain: 0.08 },
      { frequency: 164.81, duration: 0.14, delay: 0.075, type: 'triangle', gain: 0.08 },
    ]);
  }

  public playWin(): void {
    this.playSequence([
      { frequency: 523.25, duration: 0.1, delay: 0, type: 'sine', gain: 0.1 },
      { frequency: 659.25, duration: 0.1, delay: 0.085, type: 'sine', gain: 0.1 },
      { frequency: 783.99, duration: 0.11, delay: 0.17, type: 'sine', gain: 0.11 },
      { frequency: 1046.5, duration: 0.25, delay: 0.255, type: 'sine', gain: 0.11 },
    ]);
  }

  public playLoss(): void {
    this.playSequence([
      { frequency: 329.63, duration: 0.12, delay: 0, type: 'triangle', gain: 0.08 },
      { frequency: 293.66, duration: 0.12, delay: 0.11, type: 'triangle', gain: 0.08 },
      { frequency: 261.63, duration: 0.14, delay: 0.22, type: 'triangle', gain: 0.08 },
      { frequency: 220, duration: 0.26, delay: 0.34, type: 'triangle', gain: 0.08 },
    ]);
  }
}

export const soundEffects = new SoundEffectsService();
