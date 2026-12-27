import { prefersReducedMotion } from '../a11y/focus.js';

export type MimasSoundType = 'click' | 'success' | 'error' | 'warning' | 'info';

export interface MimasSoundOptions {
  /** Override master volume (0.0 to 1.0). Default 0.14 for subtle, refined UI feedback. */
  volume?: number;
  /** Respect OS prefers-reduced-motion setting (default true). */
  respectReducedMotion?: boolean;
}

let audioCtx: AudioContext | null = null;
let globalMuted = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) {
    audioCtx = new Ctor();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  ctx: AudioContext,
  freq: number,
  startOffsetSec: number,
  durationSec: number,
  type: OscillatorType,
  peakGain: number
): void {
  const now = ctx.currentTime + startOffsetSec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peakGain), now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + durationSec + 0.01);
}

/**
 * Zero-asset procedural UI sound synthesizer powered by Web Audio API.
 * Ships <2KB with zero MP3/WAV fetches or bundler asset path failures.
 */
export function playMimasSound(type: MimasSoundType, options: MimasSoundOptions = {}): void {
  if (globalMuted) return;
  if ((options.respectReducedMotion ?? true) && prefersReducedMotion()) return;

  const ctx = getAudioContext();
  if (!ctx) return;

  const vol = Math.min(0.4, Math.max(0.01, options.volume ?? 0.14));

  switch (type) {
    case 'click':
      playTone(ctx, 560, 0, 0.045, 'sine', vol * 0.55);
      break;
    case 'success':
      // Crisp ascending major third chime (C5 -> E5 -> G5)
      playTone(ctx, 523.25, 0, 0.11, 'sine', vol);
      playTone(ctx, 659.25, 0.075, 0.15, 'sine', vol);
      break;
    case 'error':
      // Muted low double thud
      playTone(ctx, 210, 0, 0.11, 'triangle', vol);
      playTone(ctx, 155, 0.095, 0.14, 'triangle', vol);
      break;
    case 'warning':
      // Gentle double ping
      playTone(ctx, 440, 0, 0.09, 'sine', vol * 0.9);
      playTone(ctx, 440, 0.11, 0.09, 'sine', vol * 0.9);
      break;
    case 'info':
      // Single clean orbital crystal tap
      playTone(ctx, 620, 0, 0.11, 'sine', vol * 0.85);
      break;
  }
}

export function setMimasSoundMuted(muted: boolean): void {
  globalMuted = muted;
}

export function isMimasSoundMuted(): boolean {
  return globalMuted;
}
