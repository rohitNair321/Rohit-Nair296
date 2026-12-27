import { LitElement, css, html, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { sanitizeUrl } from '@mimas-ui/core';

export interface MiBreadcrumbItem {
  id?: string;
  label: string;
  href?: string;
  target?: '_self' | '_blank';
  disabled?: boolean;
}

export interface MiBreadcrumbClickDetail {
  item: MiBreadcrumbItem;
  index: number;
}

/**
 * Mimas UI Breadcrumb (`<mi-breadcrumb>`)
 *
 * Accessible hierarchical navigation trail with responsive `maxItems` ellipsis collapse,
 * customizable separator, and automatic `sanitizeUrl()` link protection.
 */
export class MiBreadcrumbElement extends LitElement {
  static styles = css`
    :host {
      display: block;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    ol {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      list-style: none;
      margin: 0;
      padding: 0;
      font-size: 0.85rem;
      line-height: 1.4;
    }

    li {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
    }

    .mi-link,
    .mi-btn,
    .mi-ellipsis {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 3px 6px;
      border-radius: var(--mi-radius-sm, 6px);
      border: none;
      background: transparent;
      color: var(--mi-text-muted, #475569);
      text-decoration: none;
      font: inherit;
      cursor: pointer;
      transition: color 120ms ease, background-color 120ms ease;
    }

    .mi-link:hover,
    .mi-btn:hover,
    .mi-ellipsis:hover {
      color: var(--mi-text, #0F172A);
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-link:focus-visible,
    .mi-btn:focus-visible,
    .mi-ellipsis:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-current {
      padding: 3px 6px;
      font-weight: 600;
      color: var(--mi-text, #0F172A);
    }

    .mi-disabled {
      opacity: 0.5;
      cursor: not-allowed;
      pointer-events: none;
    }

    .mi-sep {
      color: var(--mi-text-muted, #475569);
      opacity: 0.7;
      user-select: none;
      display: inline-flex;
      align-items: center;
    }

    @media (pointer: coarse) {
      .mi-link,
      .mi-btn,
      .mi-ellipsis {
        min-height: 44px;
        padding: 8px 10px;
      }
    }
  `;

  @property({ type: Array }) items: MiBreadcrumbItem[] = [];
  @property({ type: String }) separator = '/';
  @property({ type: Number, attribute: 'max-items' }) maxItems = 0;
  @property({ type: String }) label = 'Breadcrumb';

  @state() private expanded = false;

  override willUpdate(changed: Map<string, unknown>): void {
    if (changed.has('items')) {
      this.expanded = false;
    }
  }

  private handleSelect(event: Event, item: MiBreadcrumbItem, index: number, hasHref: boolean): void {
    if (item.disabled) {
      event.preventDefault();
      return;
    }
    const ce = new CustomEvent<MiBreadcrumbClickDetail>('mi-navigate', {
      bubbles: true,
      composed: true,
      cancelable: true,
      detail: { item, index },
    });
    this.dispatchEvent(ce);
    if (ce.defaultPrevented || !hasHref) {
      event.preventDefault();
    }
  }

  private renderSeparator() {
    if (this.separator === 'chevron') {
      return html`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`;
    }
    return html`<span aria-hidden="true">${this.separator}</span>`;
  }

  override render() {
    const list = this.items ?? [];
    if (list.length === 0) return null;

    const shouldCollapse = !this.expanded && this.maxItems >= 2 && list.length > this.maxItems;
    const displayEntries: Array<{ type: 'item'; item: MiBreadcrumbItem; index: number } | { type: 'ellipsis' }> = [];

    if (shouldCollapse) {
      displayEntries.push({ type: 'item', item: list[0], index: 0 });
      displayEntries.push({ type: 'ellipsis' });
      const tailCount = Math.max(1, this.maxItems - 1);
      for (let i = list.length - tailCount; i < list.length; i++) {
        displayEntries.push({ type: 'item', item: list[i], index: i });
      }
    } else {
      list.forEach((item, index) => displayEntries.push({ type: 'item', item, index }));
    }

    return html`
      <nav part="base" aria-label=${this.label}>
        <ol>
          ${displayEntries.map((entry, idx) => {
            const isLast = idx === displayEntries.length - 1;
            if (entry.type === 'ellipsis') {
              return html`
                <li>
                  <button
                    type="button"
                    class="mi-ellipsis"
                    aria-label="Show full breadcrumb path"
                    @click=${() => (this.expanded = true)}
                  >
                    &hellip;
                  </button>
                  <span class="mi-sep">${this.renderSeparator()}</span>
                </li>
              `;
            }

            const { item, index } = entry;
            const safeHref = item.href ? sanitizeUrl(item.href) : '';
            const isCurrent = index === list.length - 1;

            return html`
              <li>
                ${isCurrent
                  ? html`<span part="current" class="mi-current" aria-current="page">${item.label}</span>`
                  : item.disabled
                    ? html`<span part="link" class="mi-btn mi-disabled" aria-disabled="true">${item.label}</span>`
                    : safeHref
                      ? html`
                          <a
                            part="link"
                            class="mi-link"
                            href=${safeHref}
                            target=${item.target ?? nothing}
                            rel=${item.target === '_blank' ? 'noopener noreferrer' : nothing}
                            @click=${(e: Event) => this.handleSelect(e, item, index, true)}
                          >
                            ${item.label}
                          </a>
                        `
                      : html`
                          <button
                            part="link"
                            type="button"
                            class="mi-btn"
                            @click=${(e: Event) => this.handleSelect(e, item, index, false)}
                          >
                            ${item.label}
                          </button>
                        `}
                ${!isLast ? html`<span class="mi-sep">${this.renderSeparator()}</span>` : null}
              </li>
            `;
          })}
        </ol>
      </nav>
    `;
  }
}

export function defineMiBreadcrumb(tagName = 'mi-breadcrumb'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiBreadcrumbElement);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mi-breadcrumb': MiBreadcrumbElement;
  }
}
