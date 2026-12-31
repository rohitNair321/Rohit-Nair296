import { LitElement, html, css } from 'lit';
import { property } from 'lit/decorators.js';
import { defaultTrueBooleanConverter, sanitizeCssDimension } from '../internal/converters.js';

export type MiSkeletonShape = 'text' | 'rect' | 'circle' | 'pill';
export type MiSkeletonPreset =
  | 'custom'
  | 'card'
  | 'list'
  | 'table'
  | 'profile'
  | 'mobile-feed'
  | 'mobile-chat'
  | 'dashboard-kpi'
  | 'chart'
  | 'kanban';

/**
 * Mimas UI Skeleton (`<mi-skeleton>`)
 *
 * Shimmer loading placeholders supporting custom shapes (`text`, `rect`, `circle`, `pill`)
 * AND mobile-responsive layout presets (`card`, `list`, `table`, `profile`).
 */
export class MiSkeletonElement extends LitElement {
  static styles = css`
    :host {
      display: block;
      width: 100%;
      container-type: inline-size;
    }

    .mi-stack {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .mi-bone {
      position: relative;
      overflow: hidden;
      background: var(--mi-surface-alt, #E2E8F0);
      flex-shrink: 0;
    }

    .mi-bone--text { height: 14px; border-radius: 6px; }
    .mi-bone--rect { border-radius: var(--mi-radius-md, 8px); }
    .mi-bone--pill { border-radius: 9999px; }
    .mi-bone--circle { border-radius: 9999px; }

    .mi-bone--animated::after {
      content: '';
      position: absolute;
      inset: 0;
      transform: translateX(-100%);
      background: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.28) 50%, transparent 100%);
      animation: mi-shimmer 1.4s infinite;
    }

    /* Responsive Presets */
    .mi-card-preset {
      display: flex;
      flex-direction: column;
      gap: 14px;
      padding: 16px;
      border-radius: var(--mi-radius-lg, 12px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FBFF);
    }

    .mi-row {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .mi-col {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .mi-table-preset {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding: 14px;
      border-radius: var(--mi-radius-lg, 12px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FBFF);
    }

    .mi-table-row {
      display: grid;
      grid-template-columns: 2fr 1.2fr 1fr 0.8fr;
      gap: 12px;
      align-items: center;
      padding: 8px 0;
      border-bottom: 1px solid var(--mi-border, #E2E8F0);
    }

    .mi-table-row:last-child {
      border-bottom: none;
    }

    .mi-kpi-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 12px;
    }

    .mi-kanban-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 12px;
    }

    .mi-chart-bars {
      display: flex;
      align-items: flex-end;
      gap: 10px;
      height: 132px;
      padding-top: 8px;
    }

    .mi-chat-row {
      display: flex;
      align-items: flex-end;
      gap: 10px;
    }

    .mi-chat-row--right {
      flex-direction: row-reverse;
    }

    /* Auto-adapt table, KPI & kanban skeletons cleanly on narrow mobile viewports */
    @container (max-width: 520px) {
      .mi-kpi-grid,
      .mi-kanban-grid {
        grid-template-columns: 1fr;
      }
    }

    @container (max-width: 440px) {
      .mi-table-row {
        grid-template-columns: 1.6fr 1fr;
      }
      .mi-hide-sm {
        display: none;
      }
    }

    @keyframes mi-shimmer {
      100% { transform: translateX(100%); }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-bone--animated::after { animation: none; }
    }
  `;

  @property({ type: String, reflect: true }) preset: MiSkeletonPreset = 'custom';
  @property({ type: String, reflect: true }) shape: MiSkeletonShape = 'text';
  @property({ type: String }) width = '100%';
  @property({ type: String }) height = '';
  @property({ type: Number }) lines = 1;
  @property({ type: Number }) rows = 3;
  @property({ converter: defaultTrueBooleanConverter }) animated = true;

  private bone(shape: MiSkeletonShape, w: string, h: string, extraClass = '') {
    const safeW = sanitizeCssDimension(w, '100%');
    const safeH = sanitizeCssDimension(h, '14px');
    const cls = `mi-bone mi-bone--${shape} ${this.animated ? 'mi-bone--animated' : ''} ${extraClass}`.trim();
    return html`<div part="base" class=${cls} style=${`width: ${safeW}; height: ${safeH};`}></div>`;
  }

  override render() {
    if (this.preset === 'card') {
      return html`
        <div class="mi-card-preset" aria-busy="true" aria-label="Loading card">
          ${this.bone('rect', '100%', '120px')}
          <div class="mi-row">
            ${this.bone('circle', '38px', '38px')}
            <div class="mi-col">
              ${this.bone('text', '55%', '14px')}
              ${this.bone('text', '35%', '11px')}
            </div>
          </div>
          ${this.bone('text', '100%', '12px')}
          ${this.bone('text', '76%', '12px')}
        </div>
      `;
    }

    if (this.preset === 'list') {
      return html`
        <div class="mi-stack" aria-busy="true" aria-label="Loading list">
          ${Array.from({ length: Math.max(1, this.rows) }).map(
            () => html`
              <div class="mi-row">
                ${this.bone('circle', '40px', '40px')}
                <div class="mi-col">
                  ${this.bone('text', '52%', '14px')}
                  ${this.bone('text', '84%', '11px')}
                </div>
                ${this.bone('pill', '58px', '22px')}
              </div>
            `
          )}
        </div>
      `;
    }

    if (this.preset === 'table') {
      return html`
        <div class="mi-table-preset" aria-busy="true" aria-label="Loading table">
          <div class="mi-table-row">
            ${this.bone('text', '60%', '12px')}
            ${this.bone('text', '55%', '12px')}
            ${this.bone('text', '50%', '12px', 'mi-hide-sm')}
            ${this.bone('text', '45%', '12px', 'mi-hide-sm')}
          </div>
          ${Array.from({ length: Math.max(1, this.rows) }).map(
            () => html`
              <div class="mi-table-row">
                ${this.bone('text', '82%', '14px')}
                ${this.bone('pill', '72px', '22px')}
                ${this.bone('text', '70%', '13px', 'mi-hide-sm')}
                ${this.bone('text', '52%', '13px', 'mi-hide-sm')}
              </div>
            `
          )}
        </div>
      `;
    }

    if (this.preset === 'profile') {
      return html`
        <div class="mi-card-preset" aria-busy="true" aria-label="Loading profile">
          <div class="mi-row">
            ${this.bone('circle', '56px', '56px')}
            <div class="mi-col">
              ${this.bone('text', '45%', '18px')}
              ${this.bone('text', '70%', '12px')}
            </div>
          </div>
          <div class="mi-row">
            ${this.bone('pill', '84px', '26px')}
            ${this.bone('pill', '96px', '26px')}
            ${this.bone('pill', '74px', '26px')}
          </div>
        </div>
      `;
    }

    if (this.preset === 'mobile-feed') {
      return html`
        <div class="mi-card-preset" aria-busy="true" aria-label="Loading mobile feed">
          <div class="mi-row">
            ${this.bone('circle', '36px', '36px')}
            <div class="mi-col">
              ${this.bone('text', '48%', '13px')}
              ${this.bone('text', '30%', '10px')}
            </div>
            ${this.bone('pill', '44px', '20px')}
          </div>
          ${this.bone('rect', '100%', '168px')}
          <div class="mi-row">
            ${this.bone('pill', '56px', '24px')}
            ${this.bone('pill', '56px', '24px')}
            ${this.bone('pill', '56px', '24px')}
          </div>
          ${this.bone('text', '92%', '12px')}
          ${this.bone('text', '64%', '12px')}
        </div>
      `;
    }

    if (this.preset === 'mobile-chat') {
      return html`
        <div class="mi-card-preset" aria-busy="true" aria-label="Loading mobile chat">
          <div class="mi-chat-row">
            ${this.bone('circle', '30px', '30px')}
            ${this.bone('rect', '66%', '42px')}
          </div>
          <div class="mi-chat-row mi-chat-row--right">
            ${this.bone('circle', '30px', '30px')}
            ${this.bone('rect', '54%', '36px')}
          </div>
          <div class="mi-chat-row">
            ${this.bone('circle', '30px', '30px')}
            ${this.bone('rect', '74%', '54px')}
          </div>
        </div>
      `;
    }

    if (this.preset === 'dashboard-kpi') {
      return html`
        <div class="mi-kpi-grid" aria-busy="true" aria-label="Loading KPI cards">
          ${[0, 1, 2].map(
            () => html`
              <div class="mi-card-preset">
                <div class="mi-row">
                  ${this.bone('text', '52%', '12px')}
                  ${this.bone('pill', '44px', '20px')}
                </div>
                ${this.bone('text', '64%', '28px')}
                ${this.bone('text', '82%', '11px')}
              </div>
            `
          )}
        </div>
      `;
    }

    if (this.preset === 'chart') {
      const heights = ['42%', '74%', '58%', '94%', '66%', '82%', '50%'];
      return html`
        <div class="mi-card-preset" aria-busy="true" aria-label="Loading chart">
          <div class="mi-row">
            <div class="mi-col">
              ${this.bone('text', '38%', '15px')}
              ${this.bone('text', '24%', '11px')}
            </div>
            ${this.bone('pill', '72px', '24px')}
          </div>
          <div class="mi-chart-bars">
            ${heights.map((h) => this.bone('rect', '100%', h))}
          </div>
        </div>
      `;
    }

    if (this.preset === 'kanban') {
      return html`
        <div class="mi-kanban-grid" aria-busy="true" aria-label="Loading kanban board">
          ${[0, 1, 2].map(
            () => html`
              <div class="mi-card-preset">
                ${this.bone('text', '55%', '14px')}
                ${this.bone('rect', '100%', '62px')}
                ${this.bone('rect', '100%', '54px')}
              </div>
            `
          )}
        </div>
      `;
    }

    const count = this.shape === 'text' ? Math.max(1, this.lines) : 1;
    const defaultHeight =
      this.height ||
      (this.shape === 'circle' ? '40px' : this.shape === 'rect' ? '96px' : this.shape === 'pill' ? '28px' : '14px');
    const resolvedWidth = this.shape === 'circle' && this.width === '100%' ? defaultHeight : this.width;

    return html`
      <div class="mi-stack" aria-busy="true" aria-label="Loading placeholder">
        ${Array.from({ length: count }).map((_, idx) => {
          const lineW = count > 1 && idx === count - 1 ? '68%' : resolvedWidth;
          return this.bone(this.shape, lineW, defaultHeight);
        })}
      </div>
    `;
  }
}

export function defineMiSkeleton(tagName = 'mi-skeleton'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiSkeletonElement);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-skeleton': MiSkeletonElement;
  }
}
