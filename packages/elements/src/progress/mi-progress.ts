import { LitElement, css, html, nothing } from 'lit';
import { property } from 'lit/decorators.js';

export type MiProgressVariant = 'linear' | 'ring';
export type MiProgressTone = 'primary' | 'success' | 'warning' | 'danger' | 'info';
export type MiProgressSize = 'xs' | 'sm' | 'md' | 'lg';

/**
 * Mimas UI Progress (`<mi-progress>`)
 *
 * Supports both `variant="linear"` (determinate, buffer, indeterminate, striped)
 * and `variant="ring"` (compact circular SVG gauge reused by `<mi-task-list>`).
 */
export class MiProgressElement extends LitElement {
  static styles = css`
    :host {
      display: block;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    :host([variant='ring']) {
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }

    .mi-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 6px;
      font-size: 0.8125rem;
    }

    .mi-label {
      font-weight: 500;
      color: var(--mi-text, #0F172A);
    }

    .mi-val {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.78rem;
      font-weight: 600;
      color: var(--mi-text-muted, #475569);
    }

    .mi-track {
      position: relative;
      width: 100%;
      border-radius: 999px;
      background: var(--mi-surface-alt, #E2E8F0);
      overflow: hidden;
    }

    .mi-track--xs { height: 3px; }
    .mi-track--sm { height: 5px; }
    .mi-track--md { height: 8px; }
    .mi-track--lg { height: 12px; }

    .mi-track--flush,
    .mi-track--flush .mi-fill,
    .mi-track--flush .mi-buffer {
      border-radius: 0;
    }

    .mi-buffer {
      position: absolute;
      inset: 0 auto 0 0;
      border-radius: 999px;
      background: color-mix(in srgb, var(--mi-prog-color, var(--mi-primary, #7C3AED)) 24%, transparent);
      transition: width 220ms ease;
    }

    .mi-fill {
      position: relative;
      height: 100%;
      border-radius: 999px;
      transition: width 220ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    .mi-tone--primary { --mi-prog-color: var(--mi-primary, #7C3AED); }
    .mi-tone--success { --mi-prog-color: var(--mi-success, #16A34A); }
    .mi-tone--warning { --mi-prog-color: var(--mi-warning, #D97706); }
    .mi-tone--danger { --mi-prog-color: var(--mi-danger, #DC2626); }
    .mi-tone--info { --mi-prog-color: var(--mi-info, #0284C7); }

    .mi-fill {
      background: var(--mi-prog-color, var(--mi-primary, #7C3AED));
    }

    .mi-fill--striped {
      background-image: linear-gradient(
        45deg,
        rgba(255, 255, 255, 0.22) 25%,
        transparent 25%,
        transparent 50%,
        rgba(255, 255, 255, 0.22) 50%,
        rgba(255, 255, 255, 0.22) 75%,
        transparent 75%,
        transparent
      );
      background-size: 18px 18px;
      animation: mi-stripe 1s linear infinite;
    }

    .mi-fill--indeterminate {
      width: 38%;
      animation: mi-indet 1.3s ease-in-out infinite;
    }

    @keyframes mi-stripe {
      from { background-position: 18px 0; }
      to { background-position: 0 0; }
    }

    @keyframes mi-indet {
      0% { transform: translateX(-110%); }
      100% { transform: translateX(300%); }
    }

    .mi-ring-wrap {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .mi-ring-svg {
      transform: rotate(-90deg);
      display: block;
    }

    .mi-ring-track {
      stroke: var(--mi-border, #E2E8F0);
    }

    .mi-ring-arc {
      stroke: var(--mi-prog-color, var(--mi-primary, #7C3AED));
      transition: stroke-dashoffset 240ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    .mi-ring-arc--indet {
      transform-origin: center;
      animation: mi-ring-spin 1.1s linear infinite;
    }

    @keyframes mi-ring-spin {
      to { transform: rotate(360deg); }
    }

    .mi-ring-text {
      position: absolute;
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.68rem;
      font-weight: 700;
      color: var(--mi-text, #0F172A);
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-fill,
      .mi-buffer,
      .mi-ring-arc { transition: none; }
      .mi-fill--striped,
      .mi-fill--indeterminate,
      .mi-ring-arc--indet { animation: none; }
    }
  `;

  @property({ type: Number }) value = 0;
  @property({ type: Number }) max = 100;
  @property({ type: Number }) buffer = 0;
  @property({ type: String, reflect: true }) variant: MiProgressVariant = 'linear';
  @property({ type: String }) tone: MiProgressTone = 'primary';
  @property({ type: String }) size: MiProgressSize = 'md';
  @property({ type: String }) label = '';
  @property({ type: Boolean, attribute: 'show-value' }) showValue = false;
  @property({ type: Boolean }) indeterminate = false;
  @property({ type: Boolean }) striped = false;
  @property({ type: Boolean, reflect: true }) flush = false;
  @property({ type: Number, attribute: 'ring-size' }) ringSize = 0;

  private get safeMax(): number {
    return Number.isFinite(this.max) && this.max > 0 ? this.max : 100;
  }

  private get safeValue(): number {
    const val = Number.isFinite(this.value) ? this.value : 0;
    return Math.max(0, Math.min(this.safeMax, val));
  }

  private get percent(): number {
    return (this.safeValue / this.safeMax) * 100;
  }

  override render() {
    const safeMax = this.safeMax;
    const safeVal = this.safeValue;
    const pct = this.percent;
    const rounded = Math.round(pct);
    const toneClass = `mi-tone--${this.tone}`;

    if (this.variant === 'ring') {
      const rawPx = this.ringSize > 0 ? this.ringSize : this.size === 'xs' ? 20 : this.size === 'sm' ? 24 : this.size === 'lg' ? 56 : 40;
      const px = Math.max(16, rawPx);
      const stroke = px <= 28 ? 3 : px >= 50 ? 5 : 4;
      const r = Math.max(1, (px - stroke) / 2);
      const circ = 2 * Math.PI * r;
      const offset = this.indeterminate ? circ * 0.72 : circ * (1 - pct / 100);

      return html`
        <div
          part="base"
          class=${`mi-ring-wrap ${toneClass}`}
          role="progressbar"
          aria-label=${this.label || 'Progress'}
          aria-valuemin="0"
          aria-valuemax=${safeMax}
          aria-valuenow=${this.indeterminate ? nothing : Math.round(safeVal)}
        >
          <svg class="mi-ring-svg" width=${px} height=${px} viewBox=${`0 0 ${px} ${px}`} fill="none">
            <circle class="mi-ring-track" cx=${px / 2} cy=${px / 2} r=${r} stroke-width=${stroke} />
            <circle
              class=${`mi-ring-arc ${this.indeterminate ? 'mi-ring-arc--indet' : ''}`}
              cx=${px / 2}
              cy=${px / 2}
              r=${r}
              stroke-width=${stroke}
              stroke-linecap="round"
              stroke-dasharray=${circ}
              stroke-dashoffset=${offset}
            />
          </svg>
          ${this.showValue && px >= 36 && !this.indeterminate
            ? html`<span class="mi-ring-text">${rounded}%</span>`
            : null}
        </div>
        ${this.label ? html`<span class="mi-label">${this.label}</span>` : null}
      `;
    }

    const bufPct = Math.max(0, Math.min(100, (this.buffer / safeMax) * 100));

    return html`
      <div part="base" class=${toneClass}>
        ${this.label || this.showValue
          ? html`
              <div class="mi-header">
                <span class="mi-label">${this.label}</span>
                ${this.showValue && !this.indeterminate ? html`<span class="mi-val">${rounded}%</span>` : null}
              </div>
            `
          : null}
        <div
          part="track"
          class=${`mi-track mi-track--${this.size} ${this.flush ? 'mi-track--flush' : ''}`}
          role="progressbar"
          aria-label=${this.label || 'Progress'}
          aria-valuemin="0"
          aria-valuemax=${safeMax}
          aria-valuenow=${this.indeterminate ? nothing : Math.round(safeVal)}
        >
          ${bufPct > 0 && !this.indeterminate
            ? html`<div class="mi-buffer" style=${`width: ${bufPct}%;`}></div>`
            : null}
          <div
            part="fill"
            class=${`mi-fill ${this.striped ? 'mi-fill--striped' : ''} ${this.indeterminate ? 'mi-fill--indeterminate' : ''}`}
            style=${this.indeterminate ? nothing : `width: ${pct}%;`}
          ></div>
        </div>
      </div>
    `;
  }
}

export function defineMiProgress(tagName = 'mi-progress'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiProgressElement);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mi-progress': MiProgressElement;
  }
}
