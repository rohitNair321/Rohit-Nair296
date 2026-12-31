import { LitElement, css, html, nothing, type PropertyValues } from 'lit';
import { property, state } from 'lit/decorators.js';
import { playMimasSound } from '@mimas-ui/core';
import { defaultTrueBooleanConverter } from '../internal/converters.js';

export type MiTimerMode = 'countdown' | 'stopwatch';
export type MiTimerVariant = 'pill' | 'ring' | 'minimal';
export type MiTimerSize = 'sm' | 'md' | 'lg';
export type MiTimerTone = 'primary' | 'success' | 'warning' | 'danger' | 'neutral';
export type MiTimerState = 'idle' | 'running' | 'paused' | 'completed';
export type MiTimerUrgency = 'normal' | 'warning' | 'danger';

export interface MiTimerTickDetail {
  remaining: number;
  elapsed: number;
  formatted: string;
  state: MiTimerState;
  urgency: MiTimerUrgency;
}

export interface MiTimerStateChangeDetail {
  state: MiTimerState;
  remaining: number;
  elapsed: number;
}

function pad2(n: number): string {
  return String(Math.max(0, Math.floor(n))).padStart(2, '0');
}

export function formatTimerSeconds(totalSeconds: number, forceHours = false): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (forceHours || hrs > 0) {
    return `${pad2(hrs)}:${pad2(mins)}:${pad2(secs)}`;
  }
  return `${pad2(mins)}:${pad2(secs)}`;
}

/**
 * Mimas UI Timer (`<mi-timer>`)
 *
 * Drift-free countdown & stopwatch primitive with circular progress ring,
 * tabular numerals, automatic warning/danger urgency shifts, optional Web Audio
 * chimes, and accessible pause/resume/reset controls.
 */
export class MiTimerElement extends LitElement {
  static styles = css`
    :host {
      display: inline-flex;
      vertical-align: middle;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      max-width: 100%;
    }

    .mi-timer {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      box-sizing: border-box;
      max-width: 100%;
      color: var(--mi-text, #0F172A);
      transition:
        background-color 180ms ease,
        border-color 180ms ease,
        color 180ms ease,
        box-shadow 180ms ease;
    }

    /* Tone token bindings */
    .mi-tone--primary {
      --_mi-t-accent: var(--mi-primary, #7C3AED);
      --_mi-t-bg: var(--mi-primary-soft, #EDE9FE);
      --_mi-t-border: color-mix(in srgb, var(--mi-primary, #7C3AED) 32%, var(--mi-border, #E2E8F0));
      --_mi-t-text: var(--mi-primary-text, #6D28D9);
    }

    .mi-tone--success {
      --_mi-t-accent: var(--mi-success, #16A34A);
      --_mi-t-bg: var(--mi-success-bg, #DCFCE7);
      --_mi-t-border: color-mix(in srgb, var(--mi-success, #16A34A) 36%, var(--mi-border, #E2E8F0));
      --_mi-t-text: var(--mi-success-text, #15803D);
    }

    .mi-tone--warning {
      --_mi-t-accent: var(--mi-warning, #D97706);
      --_mi-t-bg: var(--mi-warning-bg, #FEF3C7);
      --_mi-t-border: color-mix(in srgb, var(--mi-warning, #D97706) 42%, var(--mi-border, #E2E8F0));
      --_mi-t-text: var(--mi-warning-text, #B45309);
    }

    .mi-tone--danger {
      --_mi-t-accent: var(--mi-danger, #DC2626);
      --_mi-t-bg: var(--mi-danger-bg, #FEE2E2);
      --_mi-t-border: color-mix(in srgb, var(--mi-danger, #DC2626) 46%, var(--mi-border, #E2E8F0));
      --_mi-t-text: var(--mi-danger-text, #B91C1C);
    }

    .mi-tone--neutral {
      --_mi-t-accent: var(--mi-text-secondary, #475569);
      --_mi-t-bg: var(--mi-surface, #F8FAFC);
      --_mi-t-border: var(--mi-border, #E2E8F0);
      --_mi-t-text: var(--mi-text, #0F172A);
    }

    /* Variants */
    .mi-timer--pill {
      padding: 6px 10px;
      border-radius: 9999px;
      background: var(--mi-timer-bg, var(--_mi-t-bg));
      border: 1px solid var(--mi-timer-border, var(--_mi-t-border));
      box-shadow: var(--mi-shadow-sm, 0 1px 2px rgb(15 23 42 / 5%));
    }

    .mi-timer--ring {
      flex-direction: column;
      justify-content: center;
      padding: 16px;
      border-radius: var(--mi-radius-lg, 14px);
      background: var(--mi-timer-bg, var(--mi-surface, #FFFFFF));
      border: 1px solid var(--mi-timer-border, var(--mi-border, #E2E8F0));
    }

    .mi-timer--minimal {
      padding: 2px 4px;
      border-radius: var(--mi-radius-md, 8px);
      background: transparent;
      border: 1px solid transparent;
    }

    /* Sizes */
    .mi-size--sm.mi-timer--pill {
      padding: 4px 8px;
      gap: 7px;
    }

    .mi-size--lg.mi-timer--pill {
      padding: 8px 14px;
      gap: 12px;
    }

    .mi-ring-box {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .mi-ring-svg {
      display: block;
      transform: rotate(-90deg);
    }

    .mi-ring-track {
      stroke: color-mix(in srgb, var(--_mi-t-accent) 22%, transparent);
    }

    .mi-ring-arc {
      stroke: var(--_mi-t-accent);
      transition: stroke-dashoffset 240ms linear, stroke 180ms ease;
    }

    .mi-ring-center {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      pointer-events: none;
    }

    .mi-readout {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: center;
      line-height: 1.08;
      min-width: 0;
    }

    .mi-timer--ring .mi-readout {
      align-items: center;
    }

    .mi-digits {
      font-family: var(--mi-font-mono, 'JetBrains Mono', ui-monospace, monospace);
      font-variant-numeric: tabular-nums;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: var(--mi-timer-digits-color, var(--mi-text, #0F172A));
    }

    .mi-timer--pill .mi-digits,
    .mi-timer--minimal .mi-digits {
      color: var(--mi-timer-digits-color, var(--_mi-t-text));
    }

    .mi-size--sm .mi-digits { font-size: 0.875rem; }
    .mi-size--md .mi-digits { font-size: 1.05rem; }
    .mi-size--lg .mi-digits { font-size: 1.35rem; }

    .mi-timer--ring.mi-size--sm .mi-digits { font-size: 1rem; }
    .mi-timer--ring.mi-size--md .mi-digits { font-size: 1.35rem; }
    .mi-timer--ring.mi-size--lg .mi-digits { font-size: 1.7rem; }

    .mi-caption {
      font-size: 0.625rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--mi-text-muted, #475569);
      margin-top: 2px;
    }

    .mi-timer--pill .mi-caption {
      color: color-mix(in srgb, var(--_mi-t-text) 78%, var(--mi-text-muted, #475569));
    }

    .mi-actions {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }

    .mi-ctrl {
      width: 30px;
      height: 30px;
      border-radius: 9999px;
      border: 1px solid color-mix(in srgb, var(--_mi-t-accent) 26%, var(--mi-border, #E2E8F0));
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text, #0F172A);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      cursor: pointer;
      touch-action: manipulation;
      transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease, transform 140ms ease;
    }

    .mi-size--sm .mi-ctrl {
      width: 26px;
      height: 26px;
    }

    .mi-size--lg .mi-ctrl {
      width: 36px;
      height: 36px;
    }

    .mi-ctrl:hover:not(:disabled) {
      border-color: var(--_mi-t-accent);
      color: var(--_mi-t-text);
      background: var(--mi-surface, #F8FAFC);
    }

    .mi-ctrl:active:not(:disabled) {
      transform: scale(0.95);
    }

    .mi-ctrl:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    .mi-ctrl:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-is-danger .mi-ring-arc {
      animation: mi-timer-pulse 1s ease-in-out infinite;
    }

    @keyframes mi-timer-pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.55; }
    }

    @media (pointer: coarse) {
      .mi-ctrl {
        min-width: 44px;
        min-height: 44px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-timer,
      .mi-ring-arc,
      .mi-ctrl {
        transition: none;
      }
      .mi-is-danger .mi-ring-arc {
        animation: none;
      }
    }
  `;

  @property({ type: String, reflect: true }) mode: MiTimerMode = 'countdown';
  @property({ type: String, reflect: true }) variant: MiTimerVariant = 'pill';
  @property({ type: String, reflect: true }) size: MiTimerSize = 'md';
  @property({ type: String }) tone: MiTimerTone = 'primary';
  /** Duration in seconds for countdown mode (or reference ring ceiling in stopwatch mode). */
  @property({ type: Number }) duration = 3600;
  @property({ type: Boolean, attribute: 'auto-start' }) autoStart = false;
  @property({ type: String }) label = '';
  @property({ attribute: 'show-label', converter: defaultTrueBooleanConverter }) showLabel = true;
  @property({ attribute: 'show-ring', converter: defaultTrueBooleanConverter }) showRing = true;
  @property({ attribute: 'show-controls', converter: defaultTrueBooleanConverter }) showControls = true;
  @property({ type: Boolean, attribute: 'show-reset' }) showReset = false;
  @property({ type: Boolean, attribute: 'show-hours' }) showHours = false;
  @property({ type: Number, attribute: 'warning-threshold' }) warningThreshold = 300;
  @property({ type: Number, attribute: 'danger-threshold' }) dangerThreshold = 60;
  @property({ type: Boolean }) sound = false;
  @property({ type: Boolean, reflect: true }) disabled = false;

  @state() private timerState: MiTimerState = 'idle';
  @state() private elapsedSeconds = 0;

  private intervalId: ReturnType<typeof setInterval> | null = null;
  private accumulatedMs = 0;
  private lastTickAt = 0;
  private dangerSoundPlayed = false;
  private suppressDurationAutoStart = false;

  private nowMs(): number {
    return typeof performance !== 'undefined' && typeof performance.now === 'function'
      ? performance.now()
      : Date.now();
  }

  private get safeDuration(): number {
    return Number.isFinite(this.duration) && this.duration > 0 ? Math.floor(this.duration) : 0;
  }

  private get remainingSeconds(): number {
    return Math.max(0, this.safeDuration - this.elapsedSeconds);
  }

  private get displaySeconds(): number {
    return this.mode === 'countdown' ? this.remainingSeconds : this.elapsedSeconds;
  }

  private get urgency(): MiTimerUrgency {
    if (this.mode !== 'countdown' || this.safeDuration <= 0) return 'normal';
    const rem = this.remainingSeconds;
    if (this.dangerThreshold > 0 && rem <= this.dangerThreshold) return 'danger';
    if (this.warningThreshold > 0 && rem <= this.warningThreshold) return 'warning';
    return 'normal';
  }

  private get resolvedTone(): MiTimerTone {
    const urg = this.urgency;
    if (urg === 'danger') return 'danger';
    if (urg === 'warning') return 'warning';
    return this.tone;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (this.timerState === 'running' && !this.disabled) {
      this.lastTickAt = this.nowMs();
      this.stopInterval();
      this.intervalId = setInterval(() => this.handleIntervalTick(), 250);
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this.timerState === 'running') {
      this.accumulatedMs += Math.max(0, this.nowMs() - this.lastTickAt);
    }
    this.stopInterval();
  }

  protected override firstUpdated(): void {
    if (this.autoStart && !this.disabled && this.timerState === 'idle') {
      this.start();
    }
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    const durationChanged = changed.has('duration') && changed.get('duration') !== undefined;
    const modeChanged = changed.has('mode') && changed.get('mode') !== undefined;

    if (durationChanged || modeChanged) {
      const suppressAuto = this.suppressDurationAutoStart;
      this.suppressDurationAutoStart = false;
      const wasRunning = this.timerState === 'running';
      this.stopInterval();
      this.accumulatedMs = 0;
      this.elapsedSeconds = 0;
      this.dangerSoundPlayed = false;
      this.timerState = 'idle';
      if (!suppressAuto && (wasRunning || this.autoStart) && !this.disabled) {
        this.start();
      }
    } else if (changed.has('autoStart') && this.autoStart && this.timerState === 'idle' && !this.disabled && this.hasUpdated) {
      this.start();
    } else if (changed.has('disabled') && this.disabled && this.timerState === 'running') {
      this.pause();
    }
  }

  public start(): void {
    if (this.disabled) return;
    if (this.mode === 'countdown' && this.safeDuration <= 0) {
      this.stopInterval();
      this.accumulatedMs = 0;
      this.elapsedSeconds = 0;
      if (this.timerState !== 'completed') {
        this.timerState = 'completed';
        this.emitStateChange();
        if (this.sound) {
          playMimasSound('warning');
        }
        this.dispatchEvent(
          new CustomEvent('mi-complete', {
            bubbles: true,
            composed: true,
            detail: { duration: 0, elapsed: 0 },
          })
        );
      }
      return;
    }
    if (this.mode === 'countdown' && this.remainingSeconds <= 0) {
      this.accumulatedMs = 0;
      this.elapsedSeconds = 0;
      this.dangerSoundPlayed = false;
    }
    if (this.timerState === 'running') return;
    this.timerState = 'running';
    this.lastTickAt = this.nowMs();
    this.emitStateChange();
    this.stopInterval();
    this.intervalId = setInterval(() => this.handleIntervalTick(), 250);
  }

  public pause(): void {
    if (this.timerState !== 'running') return;
    this.accumulatedMs += Math.max(0, this.nowMs() - this.lastTickAt);
    this.stopInterval();
    this.timerState = 'paused';
    this.emitStateChange();
  }

  public toggle(): void {
    if (this.timerState === 'running') {
      this.pause();
    } else {
      this.start();
    }
  }

  public reset(newDuration?: number): void {
    this.stopInterval();
    if (typeof newDuration === 'number' && Number.isFinite(newDuration) && newDuration >= 0) {
      const nextDur = Math.floor(newDuration);
      if (nextDur !== this.duration) {
        this.suppressDurationAutoStart = true;
        this.duration = nextDur;
      }
    }
    this.accumulatedMs = 0;
    this.elapsedSeconds = 0;
    this.dangerSoundPlayed = false;
    this.timerState = 'idle';
    this.emitStateChange();
  }

  private stopInterval(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  private handleIntervalTick(): void {
    if (this.timerState !== 'running') return;
    const now = this.nowMs();
    const totalMs = this.accumulatedMs + Math.max(0, now - this.lastTickAt);
    const nextElapsed = Math.floor(totalMs / 1000);
    if (nextElapsed === this.elapsedSeconds) return;

    const maxDur = this.safeDuration;
    if (this.mode === 'countdown' && maxDur > 0 && nextElapsed >= maxDur) {
      this.elapsedSeconds = maxDur;
      this.accumulatedMs = maxDur * 1000;
      this.stopInterval();
      this.timerState = 'completed';
      this.emitTick();
      this.emitStateChange();
      if (this.sound) {
        playMimasSound('warning');
      }
      this.dispatchEvent(
        new CustomEvent('mi-complete', {
          bubbles: true,
          composed: true,
          detail: { duration: maxDur, elapsed: maxDur },
        })
      );
      return;
    }

    this.elapsedSeconds = nextElapsed;
    if (this.sound && !this.dangerSoundPlayed && this.urgency === 'danger' && this.remainingSeconds > 0) {
      this.dangerSoundPlayed = true;
      playMimasSound('info');
    }
    this.emitTick();
  }

  private emitTick(): void {
    this.dispatchEvent(
      new CustomEvent<MiTimerTickDetail>('mi-tick', {
        bubbles: true,
        composed: true,
        detail: {
          remaining: this.remainingSeconds,
          elapsed: this.elapsedSeconds,
          formatted: formatTimerSeconds(this.displaySeconds, this.showHours),
          state: this.timerState,
          urgency: this.urgency,
        },
      })
    );
  }

  private emitStateChange(): void {
    this.dispatchEvent(
      new CustomEvent<MiTimerStateChangeDetail>('mi-state-change', {
        bubbles: true,
        composed: true,
        detail: {
          state: this.timerState,
          remaining: this.remainingSeconds,
          elapsed: this.elapsedSeconds,
        },
      })
    );
  }

  private renderRing(px: number, stroke: number, progressRatio: number) {
    const r = Math.max(2, (px - stroke) / 2);
    const circ = 2 * Math.PI * r;
    const clamped = Math.max(0, Math.min(1, progressRatio));
    const offset = circ * (1 - clamped);
    return html`
      <svg class="mi-ring-svg" width=${px} height=${px} viewBox=${`0 0 ${px} ${px}`} fill="none" aria-hidden="true">
        <circle class="mi-ring-track" cx=${px / 2} cy=${px / 2} r=${r} stroke-width=${stroke} />
        <circle
          class="mi-ring-arc"
          cx=${px / 2}
          cy=${px / 2}
          r=${r}
          stroke-width=${stroke}
          stroke-linecap="round"
          stroke-dasharray=${circ}
          stroke-dashoffset=${offset}
        />
      </svg>
    `;
  }

  private renderToggleIcon(isRunning: boolean) {
    if (isRunning) {
      return html`
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <rect x="6" y="4" width="4.5" height="16" rx="1.2" />
          <rect x="13.5" y="4" width="4.5" height="16" rx="1.2" />
        </svg>
      `;
    }
    return html`
      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <polygon points="7 4 20 12 7 20 7 4" />
      </svg>
    `;
  }

  private renderResetIcon() {
    return html`
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
        <path d="M3 3v5h5" />
      </svg>
    `;
  }

  override render() {
    const formatted = formatTimerSeconds(this.displaySeconds, this.showHours);
    const caption = this.label || (this.mode === 'countdown' ? 'LEFT' : 'ELAPSED');
    const isRunning = this.timerState === 'running';
    const dur = this.safeDuration;
    const progressRatio =
      this.mode === 'countdown'
        ? dur > 0
          ? this.remainingSeconds / dur
          : 0
        : dur > 0
          ? Math.min(1, this.elapsedSeconds / dur)
          : (this.elapsedSeconds % 60) / 60;

    const tone = this.resolvedTone;
    const classes = [
      'mi-timer',
      `mi-timer--${this.variant}`,
      `mi-size--${this.size}`,
      `mi-tone--${tone}`,
      this.urgency === 'danger' ? 'mi-is-danger' : '',
    ]
      .filter(Boolean)
      .join(' ');

    const ariaTimeLabel = `${formatted} ${caption.toLowerCase()}`;

    if (this.variant === 'ring') {
      const px = this.size === 'sm' ? 92 : this.size === 'lg' ? 148 : 118;
      const stroke = this.size === 'sm' ? 5 : this.size === 'lg' ? 7 : 6;
      return html`
        <div part="base" class=${classes}>
          <div class="mi-ring-box" role="timer" aria-label=${ariaTimeLabel}>
            ${this.renderRing(px, stroke, progressRatio)}
            <div class="mi-ring-center">
              <span part="digits" class="mi-digits">${formatted}</span>
              ${this.showLabel ? html`<span part="label" class="mi-caption">${caption}</span>` : nothing}
            </div>
          </div>
          ${this.showControls || this.showReset
            ? html`
                <div class="mi-actions" part="controls">
                  ${this.showControls
                    ? html`
                        <button
                          type="button"
                          class="mi-ctrl"
                          ?disabled=${this.disabled}
                          aria-label=${isRunning ? 'Pause timer' : 'Start timer'}
                          @click=${() => this.toggle()}
                        >
                          ${this.renderToggleIcon(isRunning)}
                        </button>
                      `
                    : nothing}
                  ${this.showReset
                    ? html`
                        <button
                          type="button"
                          class="mi-ctrl"
                          ?disabled=${this.disabled}
                          aria-label="Reset timer"
                          @click=${() => this.reset()}
                        >
                          ${this.renderResetIcon()}
                        </button>
                      `
                    : nothing}
                </div>
              `
            : nothing}
        </div>
      `;
    }

    const pillRingPx = this.size === 'sm' ? 24 : this.size === 'lg' ? 38 : 30;
    const pillStroke = this.size === 'sm' ? 2.5 : this.size === 'lg' ? 3.5 : 3;

    return html`
      <div part="base" class=${classes}>
        ${this.showRing
          ? html`<div class="mi-ring-box" part="ring">${this.renderRing(pillRingPx, pillStroke, progressRatio)}</div>`
          : nothing}

        <div class="mi-readout" role="timer" aria-label=${ariaTimeLabel}>
          <span part="digits" class="mi-digits">${formatted}</span>
          ${this.showLabel ? html`<span part="label" class="mi-caption">${caption}</span>` : nothing}
        </div>

        ${this.showControls || this.showReset
          ? html`
              <div class="mi-actions" part="controls">
                ${this.showControls
                  ? html`
                      <button
                        type="button"
                        class="mi-ctrl"
                        ?disabled=${this.disabled}
                        aria-label=${isRunning ? 'Pause timer' : 'Start timer'}
                        @click=${() => this.toggle()}
                      >
                        ${this.renderToggleIcon(isRunning)}
                      </button>
                    `
                  : nothing}
                ${this.showReset
                  ? html`
                      <button
                        type="button"
                        class="mi-ctrl"
                        ?disabled=${this.disabled}
                        aria-label="Reset timer"
                        @click=${() => this.reset()}
                      >
                        ${this.renderResetIcon()}
                      </button>
                    `
                  : nothing}
              </div>
            `
          : nothing}
      </div>
    `;
  }
}

export function defineMiTimer(tagName = 'mi-timer'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiTimerElement);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mi-timer': MiTimerElement;
  }
}
