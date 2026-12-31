import { LitElement, css, html, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { defaultTrueBooleanConverter } from '../internal/converters.js';

export type MiIndicatorVariant = 'danger' | 'primary' | 'success' | 'warning' | 'info' | 'neutral';
export type MiIndicatorPosition = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
export type MiIndicatorSize = 'sm' | 'md' | 'lg';

/**
 * Mimas UI Indicator (`<mi-indicator>`)
 *
 * Anchored counter badge or status dot that wraps any icon, button, or avatar
 * with a crisp background cutout ring across Light & Dark themes.
 */
export class MiIndicatorElement extends LitElement {
  static styles = css`
    :host {
      display: inline-flex;
      position: relative;
      vertical-align: middle;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    .mi-ind-wrap {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .mi-ind-badge {
      position: absolute;
      z-index: 2;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      border-radius: 9999px;
      font-weight: 700;
      line-height: 1;
      white-space: nowrap;
      pointer-events: none;
      font-variant-numeric: tabular-nums;
      transform: translate(var(--_mi-ind-tx, 42%), var(--_mi-ind-ty, -42%));
    }

    .mi-ind-badge--bordered {
      box-shadow: 0 0 0 2px var(--mi-indicator-border, var(--mi-background, #FFFFFF));
    }

    /* Positions */
    .mi-pos--top-right {
      top: var(--_mi-ind-offset, 2px);
      right: var(--_mi-ind-offset, 2px);
      --_mi-ind-tx: 42%;
      --_mi-ind-ty: -42%;
    }

    .mi-pos--top-left {
      top: var(--_mi-ind-offset, 2px);
      left: var(--_mi-ind-offset, 2px);
      --_mi-ind-tx: -42%;
      --_mi-ind-ty: -42%;
    }

    .mi-pos--bottom-right {
      bottom: var(--_mi-ind-offset, 2px);
      right: var(--_mi-ind-offset, 2px);
      --_mi-ind-tx: 42%;
      --_mi-ind-ty: 42%;
    }

    .mi-pos--bottom-left {
      bottom: var(--_mi-ind-offset, 2px);
      left: var(--_mi-ind-offset, 2px);
      --_mi-ind-tx: -42%;
      --_mi-ind-ty: 42%;
    }

    /* Sizes */
    .mi-size--sm {
      min-width: 16px;
      height: 16px;
      padding: 0 4px;
      font-size: 0.625rem;
    }

    .mi-size--md {
      min-width: 20px;
      height: 20px;
      padding: 0 5px;
      font-size: 0.7rem;
    }

    .mi-size--lg {
      min-width: 24px;
      height: 24px;
      padding: 0 6px;
      font-size: 0.75rem;
    }

    /* Dot mode */
    .mi-ind-badge--dot.mi-size--sm {
      min-width: 8px;
      width: 8px;
      height: 8px;
      padding: 0;
    }

    .mi-ind-badge--dot.mi-size--md {
      min-width: 10px;
      width: 10px;
      height: 10px;
      padding: 0;
    }

    .mi-ind-badge--dot.mi-size--lg {
      min-width: 13px;
      width: 13px;
      height: 13px;
      padding: 0;
    }

    /* WCAG 2.2 AA Solid Variants */
    .mi-var--danger {
      --_mi-ind-bg: var(--mi-danger, #DC2626);
      background: var(--_mi-ind-bg);
      color: var(--mi-danger-fg, #FFFFFF);
    }

    .mi-var--primary {
      --_mi-ind-bg: var(--mi-primary, #7C3AED);
      background: var(--_mi-ind-bg);
      color: var(--mi-primary-fg, #FFFFFF);
    }

    .mi-var--success {
      --_mi-ind-bg: var(--mi-indicator-success-bg, #15803D);
      background: var(--_mi-ind-bg);
      color: var(--mi-indicator-success-fg, #FFFFFF);
    }

    .mi-var--warning {
      --_mi-ind-bg: var(--mi-indicator-warning-bg, #B45309);
      background: var(--_mi-ind-bg);
      color: var(--mi-indicator-warning-fg, #FFFFFF);
    }

    .mi-var--info {
      --_mi-ind-bg: var(--mi-indicator-info-bg, #0369A1);
      background: var(--_mi-ind-bg);
      color: var(--mi-indicator-info-fg, #FFFFFF);
    }

    .mi-var--neutral {
      --_mi-ind-bg: var(--mi-text, #0F172A);
      background: var(--_mi-ind-bg);
      color: var(--mi-background, #FFFFFF);
    }

    .mi-ind-badge--pulse::after {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: 9999px;
      background: var(--_mi-ind-bg);
      opacity: 0.55;
      z-index: -1;
      animation: mi-ind-ping 1.6s cubic-bezier(0, 0, 0.2, 1) infinite;
    }

    @keyframes mi-ind-ping {
      75%, 100% {
        transform: scale(1.75);
        opacity: 0;
      }
    }

    .mi-sr {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-ind-badge--pulse::after {
        animation: none;
      }
    }
  `;

  @property({ type: Number }) count?: number;
  @property({ type: Number }) max = 99;
  @property({ type: String }) label = '';
  @property({ type: Boolean }) dot = false;
  @property({ type: Boolean, attribute: 'show-zero' }) showZero = false;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: String }) variant: MiIndicatorVariant = 'danger';
  @property({ type: String }) position: MiIndicatorPosition = 'top-right';
  @property({ type: String }) size: MiIndicatorSize = 'md';
  @property({ type: Number }) offset = 2;
  @property({ type: Boolean }) pulse = false;
  @property({ converter: defaultTrueBooleanConverter }) bordered = true;
  @property({ type: String, attribute: 'status-label' }) statusLabel = '';

  private get displayValue(): string | null {
    if (this.disabled) return null;
    if (this.dot) return '';
    if (this.label) return this.label;
    if (typeof this.count === 'number' && Number.isFinite(this.count)) {
      const n = Math.floor(this.count);
      if (n <= 0 && !this.showZero) return null;
      const safeMax = Number.isFinite(this.max) && this.max > 0 ? Math.floor(this.max) : 99;
      return n > safeMax ? `${safeMax}+` : String(Math.max(0, n));
    }
    return null;
  }

  override render() {
    const val = this.displayValue;
    const safeOffset = Number.isFinite(this.offset) ? Math.max(-16, Math.min(16, this.offset)) : 2;
    const badgeClasses = [
      'mi-ind-badge',
      `mi-pos--${this.position}`,
      `mi-size--${this.size}`,
      `mi-var--${this.variant}`,
      this.dot ? 'mi-ind-badge--dot' : '',
      this.bordered ? 'mi-ind-badge--bordered' : '',
      this.pulse ? 'mi-ind-badge--pulse' : '',
    ]
      .filter(Boolean)
      .join(' ');

    return html`
      <span part="base" class="mi-ind-wrap" style=${`--_mi-ind-offset: ${safeOffset}px;`}>
        <slot></slot>
        ${val !== null
          ? html`
              <span part="badge" class=${badgeClasses} aria-hidden=${this.statusLabel ? 'true' : nothing}>
                ${this.dot ? nothing : val}
              </span>
              ${this.statusLabel ? html`<span class="mi-sr" role="status">${this.statusLabel}</span>` : nothing}
            `
          : nothing}
      </span>
    `;
  }
}

export function defineMiIndicator(tagName = 'mi-indicator'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiIndicatorElement);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mi-indicator': MiIndicatorElement;
  }
}
