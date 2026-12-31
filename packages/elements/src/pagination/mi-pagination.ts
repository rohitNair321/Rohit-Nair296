import { LitElement, css, html, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { defaultTrueBooleanConverter } from '../internal/converters.js';

export type MiPaginationSize = 'sm' | 'md';
export type MiPaginationShape = 'rounded' | 'circle';
export type MiPaginationInfoFormat = 'range' | 'page';
export type MiPaginationInfoPosition = 'start' | 'end';
export type MiPaginationItemStatus = 'completed' | 'flagged' | 'error';

export interface MiPaginationChangeDetail {
  page: number;
  pageSize: number;
}

/**
 * Mimas UI Standalone Pagination (`<mi-pagination>`)
 *
 * Reusable pagination control for card grids, feeds, search results, and custom tables.
 * Supports smart ellipsis, first/prev/next/last buttons, optional page-size selector, and compact mode.
 */
export class MiPaginationElement extends LitElement {
  static styles = css`
    :host {
      display: block;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
    }

    .mi-pag {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      font-size: 0.8125rem;
      min-width: 0;
      max-width: 100%;
    }

    .mi-info {
      color: var(--mi-text-muted, #475569);
      white-space: nowrap;
      flex-shrink: 0;
    }

    .mi-controls {
      display: inline-flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      min-width: 0;
      max-width: 100%;
    }

    .mi-controls--scrollable {
      flex-wrap: nowrap;
      overflow-x: auto;
      scrollbar-width: thin;
      -webkit-overflow-scrolling: touch;
      padding: 2px 1px;
    }

    .mi-btn {
      position: relative;
      min-width: 34px;
      height: 34px;
      padding: 0 10px;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.8125rem;
      font-weight: 500;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      font-variant-numeric: tabular-nums;
      transition: border-color 140ms ease, background-color 140ms ease, color 140ms ease;
    }

    .mi-btn--circle {
      width: 34px;
      min-width: 34px;
      padding: 0;
      border-radius: 9999px;
      background: var(--mi-surface-alt, #F1F5F9);
      border-color: transparent;
    }

    .mi-btn--circle-sm {
      width: 28px;
      min-width: 28px;
    }

    .mi-btn--circle:hover:not(:disabled):not(.is-active) {
      border-color: var(--mi-primary, #7C3AED);
      background: var(--mi-primary-soft, #EDE9FE);
    }

    .mi-btn--status-completed:not(.is-active) {
      background: var(--mi-success-bg, #DCFCE7);
      border-color: color-mix(in srgb, var(--mi-success, #16A34A) 45%, transparent);
      color: var(--mi-success-text, #15803D);
    }

    .mi-btn--status-flagged:not(.is-active) {
      background: var(--mi-warning-bg, #FEF3C7);
      border-color: color-mix(in srgb, var(--mi-warning, #D97706) 50%, transparent);
      color: var(--mi-warning-text, #B45309);
    }

    .mi-btn--status-error:not(.is-active) {
      background: var(--mi-danger-bg, #FEE2E2);
      border-color: color-mix(in srgb, var(--mi-danger, #DC2626) 45%, transparent);
      color: var(--mi-danger-text, #B91C1C);
    }

    :host([size='sm']) .mi-btn {
      min-width: 28px;
      height: 28px;
      padding: 0 8px;
      font-size: 0.75rem;
    }

    .mi-btn:hover:not(:disabled) {
      border-color: var(--mi-primary, #7C3AED);
      color: var(--mi-primary-text, var(--mi-primary, #6D28D9));
    }

    .mi-btn.is-active {
      background: var(--mi-primary, #7C3AED);
      border-color: var(--mi-primary, #7C3AED);
      color: var(--mi-primary-fg, #FFFFFF);
      font-weight: 600;
    }

    .mi-btn:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    .mi-btn:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-ellipsis {
      padding: 0 6px;
      color: var(--mi-text-muted, #64748B);
      user-select: none;
    }

    .mi-size-select {
      height: 34px;
      padding: 0 10px;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.8rem;
      cursor: pointer;
    }

    :host([size='sm']) .mi-size-select {
      height: 28px;
      font-size: 0.75rem;
    }

    @media (pointer: coarse) {
      .mi-btn {
        min-width: 44px;
        min-height: 44px;
      }

      .mi-btn--circle,
      .mi-btn--circle-sm {
        width: 44px;
        min-width: 44px;
        height: 44px;
      }

      .mi-size-select {
        min-height: 44px;
        font-size: 16px;
      }
    }
  `;

  @property({ type: Number }) page = 1;
  @property({ type: Number }) total = 0;
  @property({ type: Number, attribute: 'page-size' }) pageSize = 10;
  @property({ type: Number }) siblings = 1;
  @property({ attribute: 'show-edges', converter: defaultTrueBooleanConverter }) showEdges = true;
  @property({ attribute: 'show-arrows', converter: defaultTrueBooleanConverter }) showArrows = true;
  @property({ attribute: 'show-info', converter: defaultTrueBooleanConverter }) showInfo = true;
  @property({ type: String, attribute: 'info-format' }) infoFormat: MiPaginationInfoFormat = 'range';
  @property({ type: String, attribute: 'info-position' }) infoPosition: MiPaginationInfoPosition = 'start';
  @property({ type: Boolean, attribute: 'show-page-size' }) showPageSize = false;
  @property({ attribute: false }) pageSizeOptions: number[] = [10, 20, 50, 100];
  @property({ type: Boolean }) compact = false;
  @property({ type: Boolean }) scrollable = false;
  @property({ type: String, reflect: true }) size: MiPaginationSize = 'md';
  @property({ type: String, reflect: true }) shape: MiPaginationShape = 'rounded';
  @property({ attribute: false }) itemStatuses: Record<number, MiPaginationItemStatus> = {};

  private get totalPages(): number {
    return Math.max(1, Math.ceil(this.total / Math.max(1, this.pageSize)));
  }

  private get safePage(): number {
    return Math.min(Math.max(1, this.page), this.totalPages);
  }

  private buildRange(): Array<number | 'ellipsis'> {
    const total = this.totalPages;
    const current = this.safePage;
    const sib = Math.max(0, this.siblings);

    if (total <= sib * 2 + 5) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }

    const left = Math.max(2, current - sib);
    const right = Math.min(total - 1, current + sib);
    const items: Array<number | 'ellipsis'> = [1];

    if (left > 2) items.push('ellipsis');
    for (let i = left; i <= right; i++) items.push(i);
    if (right < total - 1) items.push('ellipsis');
    items.push(total);
    return items;
  }

  private setPage(next: number): void {
    const clamped = Math.min(Math.max(1, next), this.totalPages);
    if (clamped === this.page) return;
    this.page = clamped;
    this.emitChange();
  }

  private handlePageSizeChange(e: Event): void {
    const nextSize = Number((e.target as HTMLSelectElement).value) || 10;
    this.pageSize = nextSize;
    this.page = 1;
    this.emitChange();
  }

  private emitChange(): void {
    this.dispatchEvent(
      new CustomEvent<MiPaginationChangeDetail>('mi-page-change', {
        bubbles: true,
        composed: true,
        detail: { page: this.safePage, pageSize: this.pageSize },
      })
    );
  }

  override render() {
    const current = this.safePage;
    const totalPages = this.totalPages;
    const start = this.total === 0 ? 0 : (current - 1) * this.pageSize + 1;
    const end = Math.min(this.total, current * this.pageSize);
    const pages = this.buildRange();
    const infoNode = this.showInfo
      ? html`
          <span class="mi-info" part="info">
            ${this.infoFormat === 'page'
              ? html`Page <strong>${current}</strong> of <strong>${totalPages}</strong>`
              : html`Showing <strong>${start}–${end}</strong> of <strong>${this.total}</strong>`}
          </span>
        `
      : nothing;

    return html`
      <nav part="base" class="mi-pag" aria-label="Pagination">
        ${this.infoPosition === 'start' ? infoNode : nothing}

        <div class=${`mi-controls ${this.scrollable ? 'mi-controls--scrollable' : ''}`} part="controls">
          ${this.showPageSize
            ? html`
                <select
                  class="mi-size-select"
                  aria-label="Items per page"
                  .value=${String(this.pageSize)}
                  @change=${this.handlePageSizeChange}
                >
                  ${this.pageSizeOptions.map(
                    (opt) => html`<option value=${String(opt)} ?selected=${opt === this.pageSize}>${opt} / page</option>`
                  )}
                </select>
              `
            : nothing}

          ${this.showArrows && this.showEdges && !this.compact
            ? html`
                <button type="button" class="mi-btn" ?disabled=${current <= 1} aria-label="First page" @click=${() => this.setPage(1)}>
                  «
                </button>
              `
            : nothing}

          ${this.showArrows
            ? html`
                <button type="button" class="mi-btn" ?disabled=${current <= 1} aria-label="Previous page" @click=${() => this.setPage(current - 1)}>
                  Prev
                </button>
              `
            : nothing}

          ${this.compact
            ? html`<span class="mi-info" style="padding: 0 8px;">Page <strong>${current}</strong> / ${totalPages}</span>`
            : pages.map((item) => {
                if (item === 'ellipsis') {
                  return html`<span class="mi-ellipsis" aria-hidden="true">…</span>`;
                }
                const status = this.itemStatuses?.[item];
                const btnClasses = [
                  'mi-btn',
                  'mi-btn--page',
                  this.shape === 'circle' ? 'mi-btn--circle' : '',
                  this.shape === 'circle' && this.size === 'sm' ? 'mi-btn--circle-sm' : '',
                  item === current ? 'is-active' : '',
                  status ? `mi-btn--status-${status}` : '',
                ]
                  .filter(Boolean)
                  .join(' ');
                return html`
                  <button
                    type="button"
                    part="page-button"
                    class=${btnClasses}
                    aria-current=${item === current ? 'page' : nothing}
                    aria-label=${status ? `Page ${item} (${status})` : `Page ${item}`}
                    @click=${() => this.setPage(item)}
                  >
                    ${item}
                  </button>
                `;
              })}

          ${this.showArrows
            ? html`
                <button type="button" class="mi-btn" ?disabled=${current >= totalPages} aria-label="Next page" @click=${() => this.setPage(current + 1)}>
                  Next
                </button>
              `
            : nothing}

          ${this.showArrows && this.showEdges && !this.compact
            ? html`
                <button type="button" class="mi-btn" ?disabled=${current >= totalPages} aria-label="Last page" @click=${() => this.setPage(totalPages)}>
                  »
                </button>
              `
            : nothing}
        </div>

        ${this.infoPosition === 'end' ? infoNode : nothing}
      </nav>
    `;
  }
}

export function defineMiPagination(tagName = 'mi-pagination'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiPaginationElement);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-pagination': MiPaginationElement;
  }
}
