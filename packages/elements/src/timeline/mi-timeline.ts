import { LitElement, css, html, nothing } from 'lit';
import { property } from 'lit/decorators.js';

export type MiTimelineStatus = 'completed' | 'active' | 'pending' | 'error';
export type MiTimelineAlign = 'left' | 'alternate';

export interface MiTimelineItem {
  id: string;
  title: string;
  description?: string;
  timestamp?: string;
  status?: MiTimelineStatus;
  badge?: string;
  meta?: string;
}

export interface MiTimelineItemClickDetail {
  item: MiTimelineItem;
  index: number;
}

/**
 * Mimas UI Timeline (`<mi-timeline>`)
 *
 * Vertical roadmap, activity feed, study plan, and deployment audit log
 * with status-coded orbital nodes (`completed`, `active`, `pending`, `error`),
 * responsive `alternate` -> `left` collapse at `<= 600px`, clickable items,
 * and per-item named slots (`slot="item-<id>"`).
 *
 * @csspart base - Ordered list container
 * @csspart item - Individual timeline row
 * @csspart node - Circular status marker
 * @csspart content - Item body wrapper
 */
export class MiTimelineElement extends LitElement {
  static override styles = css`
    :host {
      display: block;
      width: 100%;
      min-width: 0;
      max-width: 100%;
      box-sizing: border-box;
      container-type: inline-size;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
    }

    .mi-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
    }

    .mi-item {
      position: relative;
      display: grid;
      grid-template-columns: 28px minmax(0, 1fr);
      gap: 0 14px;
      padding-bottom: 22px;
    }

    .mi-list--compact .mi-item {
      padding-bottom: 14px;
    }

    .mi-item:last-child {
      padding-bottom: 0;
    }

    .mi-rail {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .mi-node {
      position: relative;
      z-index: 1;
      width: 24px;
      height: 24px;
      border-radius: 999px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      box-sizing: border-box;
      border: 2px solid var(--mi-border-strong, #CBD5E1);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text-muted, #475569);
      font-size: 0.7rem;
      font-weight: 700;
    }

    .mi-node--completed {
      border-color: var(--mi-success, #16A34A);
      background: var(--mi-success-bg, #DCFCE7);
      color: var(--mi-success-text, #15803D);
    }

    .mi-node--active {
      border-color: var(--mi-primary, #7C3AED);
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #6D28D9);
      box-shadow: 0 0 0 4px color-mix(in srgb, var(--mi-primary, #7C3AED) 18%, transparent);
    }

    .mi-node--error {
      border-color: var(--mi-danger, #DC2626);
      background: var(--mi-danger-bg, #FEE2E2);
      color: var(--mi-danger-text, #B91C1C);
    }

    .mi-node--pending {
      border-style: dashed;
      border-color: var(--mi-border-strong, #CBD5E1);
      background: var(--mi-surface, #F8FAFC);
    }

    .mi-dot {
      width: 8px;
      height: 8px;
      border-radius: 999px;
      background: currentColor;
    }

    .mi-line {
      flex: 1;
      width: 2px;
      min-height: 16px;
      margin-top: 4px;
      background: var(--mi-border, #E2E8F0);
      border-radius: 999px;
    }

    .mi-item--completed .mi-line {
      background: color-mix(in srgb, var(--mi-success, #16A34A) 45%, var(--mi-border, #E2E8F0));
    }

    .mi-item:last-child .mi-line {
      display: none;
    }

    .mi-content {
      min-width: 0;
      padding-top: 1px;
    }

    .mi-content-btn {
      display: block;
      width: 100%;
      box-sizing: border-box;
      text-align: inherit;
      padding: 8px 10px;
      margin: -6px 0 0;
      border: 1px solid transparent;
      border-radius: var(--mi-radius-md, 10px);
      background: transparent;
      color: inherit;
      font-family: inherit;
      cursor: pointer;
      touch-action: manipulation;
      transition: background-color 140ms ease, border-color 140ms ease;
    }

    .mi-content-btn:hover {
      background: var(--mi-surface, #F8FAFC);
      border-color: var(--mi-border, #E2E8F0);
    }

    .mi-content-btn:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px 10px;
    }

    .mi-desc {
      display: block;
      margin: 4px 0 0;
      font-size: 0.84rem;
      line-height: 1.55;
      color: var(--mi-text-secondary, #334155);
    }

    .mi-meta {
      display: block;
      margin-top: 6px;
      font-size: 0.75rem;
      color: var(--mi-text-muted, #475569);
    }

    .mi-title {
      font-size: 0.9375rem;
      font-weight: 600;
      line-height: 1.35;
      color: var(--mi-text, #0F172A);
    }

    .mi-badge {
      display: inline-flex;
      align-items: center;
      padding: 1px 8px;
      border-radius: 999px;
      font-size: 0.7rem;
      font-weight: 600;
      background: var(--mi-surface-alt, #F1F5F9);
      color: var(--mi-text-secondary, #334155);
    }

    .mi-item--active .mi-badge {
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #6D28D9);
    }

    .mi-item--completed .mi-badge {
      background: var(--mi-success-bg, #DCFCE7);
      color: var(--mi-success-text, #15803D);
    }

    .mi-item--error .mi-badge {
      background: var(--mi-danger-bg, #FEE2E2);
      color: var(--mi-danger-text, #B91C1C);
    }

    .mi-time {
      margin-left: auto;
      font-family: var(--mi-font-mono, monospace);
      font-size: 0.72rem;
      color: var(--mi-text-muted, #475569);
    }

    .mi-slot-wrap {
      margin-top: 8px;
      min-width: 0;
    }

    /* Alternate 2-column layout on wider containers */
    .mi-list--alternate .mi-item {
      grid-template-columns: minmax(0, 1fr) 28px minmax(0, 1fr);
    }

    .mi-list--alternate .mi-rail {
      grid-column: 2;
      grid-row: 1;
    }

    .mi-list--alternate .mi-item:nth-child(odd) .mi-content {
      grid-column: 1;
      grid-row: 1;
      text-align: right;
    }

    .mi-list--alternate .mi-item:nth-child(odd) .mi-head {
      justify-content: flex-end;
    }

    .mi-list--alternate .mi-item:nth-child(odd) .mi-time {
      margin-left: 0;
      margin-right: auto;
    }

    .mi-list--alternate .mi-item:nth-child(even) .mi-content {
      grid-column: 3;
      grid-row: 1;
    }

    @container (max-width: 600px) {
      .mi-list--alternate .mi-item {
        grid-template-columns: 28px minmax(0, 1fr);
      }
      .mi-list--alternate .mi-rail {
        grid-column: 1;
      }
      .mi-list--alternate .mi-item:nth-child(odd) .mi-content,
      .mi-list--alternate .mi-item:nth-child(even) .mi-content {
        grid-column: 2;
        text-align: left;
      }
      .mi-list--alternate .mi-item:nth-child(odd) .mi-head {
        justify-content: flex-start;
      }
      .mi-list--alternate .mi-item:nth-child(odd) .mi-time {
        margin-right: 0;
        margin-left: auto;
      }
    }

    @media (pointer: coarse) {
      .mi-content-btn {
        min-height: 44px;
      }
    }
  `;

  @property({ attribute: false }) items: MiTimelineItem[] = [];
  @property({ type: String, reflect: true }) align: MiTimelineAlign = 'left';
  @property({ type: Boolean, reflect: true }) compact = false;
  @property({ type: Boolean, reflect: true }) clickable = false;

  private handleItemClick(item: MiTimelineItem, index: number): void {
    if (!this.clickable) return;
    this.dispatchEvent(
      new CustomEvent<MiTimelineItemClickDetail>('mi-item-click', {
        bubbles: true,
        composed: true,
        detail: { item, index },
      })
    );
  }

  private renderNodeGlyph(status: MiTimelineStatus) {
    if (status === 'completed') {
      return html`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`;
    }
    if (status === 'error') {
      return html`<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>`;
    }
    return html`<span class="mi-dot" aria-hidden="true"></span>`;
  }

  private renderItemInner(item: MiTimelineItem) {
    return html`
      <span class="mi-head">
        <span class="mi-title">${item.title}</span>
        ${item.badge ? html`<span class="mi-badge">${item.badge}</span>` : nothing}
        ${item.timestamp ? html`<time class="mi-time">${item.timestamp}</time>` : nothing}
      </span>
      ${item.description ? html`<span class="mi-desc">${item.description}</span>` : nothing}
      ${item.meta ? html`<span class="mi-meta">${item.meta}</span>` : nothing}
    `;
  }

  override render() {
    const listCls = [
      'mi-list',
      `mi-list--${this.align}`,
      this.compact ? 'mi-list--compact' : '',
    ]
      .filter(Boolean)
      .join(' ');

    return html`
      <ol part="base" class=${listCls}>
        ${(this.items ?? []).map((item, index) => {
          const status: MiTimelineStatus = item.status ?? 'pending';
          return html`
            <li part="item" class="mi-item mi-item--${status}" aria-current=${status === 'active' ? 'step' : nothing}>
              <div class="mi-rail">
                <span part="node" class="mi-node mi-node--${status}" aria-hidden="true">
                  ${this.renderNodeGlyph(status)}
                </span>
                <span class="mi-line" aria-hidden="true"></span>
              </div>
              <div part="content" class="mi-content">
                ${this.clickable
                  ? html`
                      <button
                        type="button"
                        class="mi-content-btn"
                        @click=${() => this.handleItemClick(item, index)}
                      >
                        ${this.renderItemInner(item)}
                      </button>
                    `
                  : this.renderItemInner(item)}
                <div class="mi-slot-wrap"><slot name=${`item-${item.id}`}></slot></div>
              </div>
            </li>
          `;
        })}
      </ol>
    `;
  }
}

export function defineMiTimeline(tagName = 'mi-timeline'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiTimelineElement);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mi-timeline': MiTimelineElement;
  }
}
