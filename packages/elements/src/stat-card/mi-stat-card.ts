import { LitElement, css, html, nothing } from 'lit';
import { property } from 'lit/decorators.js';

export type MiStatTrend = 'up' | 'down' | 'neutral';
export type MiStatCardVariant = 'default' | 'elevated' | 'glass';

/**
 * Mimas UI KPI / Stat Card (`<mi-stat-card>`)
 *
 * Dashboard KPI metric surface featuring tabular-numerals display, trend delta badge,
 * comparison caption, built-in loading shimmer, and dedicated `icon`, `chart`
 * (for `<mi-sparkline-chart>` or `<mi-progress>`), and `footer` slots.
 *
 * @slot icon - Optional top-right metric icon or badge
 * @slot chart - Optional inline chart or progress indicator
 * @slot footer - Optional action link or benchmark metadata
 * @csspart base - Outer card surface
 * @csspart value - Primary KPI numeral
 * @csspart delta - Trend delta pill
 */
export class MiStatCardElement extends LitElement {
  static override styles = css`
    :host {
      display: block;
      width: 100%;
      min-width: 0;
      max-width: 100%;
      box-sizing: border-box;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
    }

    .mi-stat {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding: 18px 20px;
      min-width: 0;
      max-width: 100%;
      box-sizing: border-box;
      border-radius: var(--mi-radius-xl, 14px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-card-bg, var(--mi-background, #FFFFFF));
      transition: border-color 160ms ease, box-shadow 160ms ease;
    }

    .mi-v--elevated {
      box-shadow: var(--mi-shadow-md, 0 6px 20px rgb(15 23 42 / 8%));
    }

    .mi-v--glass {
      background: var(--mi-glass-bg, rgba(255, 255, 255, 0.76));
      border-color: var(--mi-glass-border, rgba(226, 232, 240, 0.9));
      backdrop-filter: blur(var(--mi-glass-blur, 12px));
      -webkit-backdrop-filter: blur(var(--mi-glass-blur, 12px));
    }

    .mi-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      min-width: 0;
    }

    .mi-label {
      font-size: 0.8125rem;
      font-weight: 600;
      color: var(--mi-text-muted, #475569);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .mi-value-row {
      display: flex;
      align-items: baseline;
      flex-wrap: wrap;
      gap: 8px 10px;
      min-width: 0;
    }

    .mi-value {
      font-size: 1.75rem;
      font-weight: 700;
      line-height: 1.15;
      letter-spacing: -0.025em;
      font-variant-numeric: tabular-nums;
      color: var(--mi-text, #0F172A);
    }

    .mi-delta {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      padding: 2px 8px;
      border-radius: 999px;
      font-size: 0.75rem;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      line-height: 1.4;
    }

    .mi-trend--up {
      background: var(--mi-success-bg, #DCFCE7);
      color: var(--mi-success-text, #15803D);
    }

    .mi-trend--down {
      background: var(--mi-danger-bg, #FEE2E2);
      color: var(--mi-danger-text, #B91C1C);
    }

    .mi-trend--neutral {
      background: var(--mi-surface-alt, #F1F5F9);
      color: var(--mi-text-secondary, #334155);
    }

    .mi-comparison {
      font-size: 0.78rem;
      color: var(--mi-text-muted, #475569);
      line-height: 1.4;
    }

    .mi-chart {
      min-width: 0;
      max-width: 100%;
    }

    .mi-skel {
      height: 28px;
      width: 58%;
      border-radius: 8px;
      background: linear-gradient(
        90deg,
        var(--mi-surface-alt, #F1F5F9) 25%,
        var(--mi-border, #E2E8F0) 50%,
        var(--mi-surface-alt, #F1F5F9) 75%
      );
      background-size: 200% 100%;
      animation: mi-stat-shimmer 1.4s ease infinite;
    }

    @keyframes mi-stat-shimmer {
      from { background-position: 200% 0; }
      to { background-position: -200% 0; }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-stat, .mi-skel { animation: none; transition: none; }
    }
  `;

  @property({ type: String }) label = '';
  @property({ type: String }) value = '';
  @property({ type: String }) delta = '';
  @property({ type: String, reflect: true }) trend: MiStatTrend = 'neutral';
  @property({ type: String }) comparison = '';
  @property({ type: String, reflect: true }) variant: MiStatCardVariant = 'default';
  @property({ type: Boolean, reflect: true }) loading = false;

  private renderArrow() {
    if (this.trend === 'up') {
      return html`<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>`;
    }
    if (this.trend === 'down') {
      return html`<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`;
    }
    return nothing;
  }

  override render() {
    return html`
      <article part="base" class="mi-stat mi-v--${this.variant}">
        <div class="mi-top">
          <span class="mi-label">${this.label}</span>
          <slot name="icon"></slot>
        </div>

        ${this.loading
          ? html`<div class="mi-skel" role="status" aria-busy="true" aria-label="Loading metric"></div>`
          : html`
              <div class="mi-value-row">
                <span part="value" class="mi-value">${this.value}</span>
                ${this.delta
                  ? html`<span part="delta" class="mi-delta mi-trend--${this.trend}">${this.renderArrow()}${this.delta}</span>`
                  : nothing}
              </div>
            `}

        ${this.comparison ? html`<div class="mi-comparison">${this.comparison}</div>` : nothing}

        <div class="mi-chart">
          <slot name="chart"></slot>
        </div>

        <slot name="footer"></slot>
      </article>
    `;
  }
}

export function defineMiStatCard(tagName = 'mi-stat-card'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiStatCardElement);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mi-stat-card': MiStatCardElement;
  }
}
