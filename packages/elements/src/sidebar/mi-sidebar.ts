import { LitElement, css, html, nothing, type PropertyValues } from 'lit';
import { property } from 'lit/decorators.js';
import { createFocusTrap, sanitizeUrl } from '@mimas-ui/core';
import { defaultFalseBooleanConverter, defaultTrueBooleanConverter, sanitizeCssDimension } from '../internal/converters.js';
import { pushOverlay } from '../internal/overlay-stack.js';
import { defineMiIcon, type MiIconName } from '../icon/mi-icon.js';

export type MiSidebarBadgeVariant = 'primary' | 'danger' | 'success' | 'warning' | 'neutral';

export interface MiSidebarItem {
  id: string;
  label: string;
  icon?: MiIconName;
  href?: string;
  badge?: string | number;
  badgeVariant?: MiSidebarBadgeVariant;
  disabled?: boolean;
  external?: boolean;
}

export interface MiSidebarSection {
  id?: string;
  title?: string;
  items: MiSidebarItem[];
}

export interface MiSidebarSelectDetail {
  id: string;
  item: MiSidebarItem;
}

/**
 * Mimas UI Collapsible App-Shell Sidebar (`<mi-sidebar>`)
 *
 * Supports desktop icon-rail collapse with circular toggle control, brand header
 * & footer slots, grouped nav links with badges, sanitized URLs, and automatic
 * slide-over drawer overlay on mobile (`mobile-open`) with Escape dismissal.
 */
export class MiSidebarElement extends LitElement {
  static styles = css`
    :host {
      display: block;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
      min-width: 0;
      max-width: 100%;
    }

    .mi-sidebar {
      display: flex;
      flex-direction: column;
      width: var(--_mi-sb-w, 256px);
      height: var(--_mi-sb-h, 100%);
      max-width: 100%;
      box-sizing: border-box;
      background: var(--mi-sidebar-bg, var(--mi-surface, #FFFFFF));
      color: var(--mi-text, #0F172A);
      transition: width 200ms cubic-bezier(0.2, 0.8, 0.2, 1);
      overflow: hidden;
    }

    .mi-sidebar--bordered {
      border-right: 1px solid var(--mi-border, #E2E8F0);
    }

    .mi-sidebar--collapsed {
      width: var(--_mi-sb-cw, 72px);
    }

    :host([drawer-only]) .mi-sidebar {
      display: none;
    }

    /* Header */
    .mi-sb-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 14px 12px;
      border-bottom: 1px solid var(--mi-border, #E2E8F0);
      flex-shrink: 0;
    }

    .mi-sidebar--collapsed .mi-sb-header {
      justify-content: center;
      padding: 14px 8px;
      flex-direction: column;
      gap: 10px;
    }

    .mi-sb-brand-row {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
      flex: 1;
    }

    .mi-sidebar--collapsed .mi-sb-brand-row {
      flex: 0 0 auto;
      justify-content: center;
    }

    .mi-sb-toggle {
      width: 34px;
      height: 34px;
      border-radius: 9999px;
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface-alt, #F1F5F9);
      color: var(--mi-text, #0F172A);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      cursor: pointer;
      padding: 0;
      touch-action: manipulation;
      transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease;
    }

    .mi-sb-toggle:hover {
      border-color: var(--mi-primary, #7C3AED);
      color: var(--mi-primary-text, var(--mi-primary, #6D28D9));
      background: var(--mi-primary-soft, #EDE9FE);
    }

    .mi-sb-toggle:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-sb-brand-meta {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }

    .mi-sb-brand-name {
      font-size: 1rem;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: var(--mi-text, #0F172A);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .mi-sb-brand-sub {
      font-size: 0.72rem;
      color: var(--mi-text-muted, #475569);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .mi-sb-header-actions {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }

    /* Nav Body */
    .mi-sb-nav {
      flex: 1;
      overflow-y: auto;
      overscroll-behavior: contain;
      padding: 12px 10px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .mi-sb-section {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .mi-sb-section-title {
      font-size: 0.68rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--mi-text-muted, #475569);
      padding: 4px 10px;
      user-select: none;
    }

    .mi-sb-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .mi-sb-item {
      position: relative;
      display: flex;
      align-items: center;
      gap: 10px;
      width: 100%;
      min-height: 38px;
      padding: 8px 10px;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid transparent;
      background: transparent;
      color: var(--mi-text-secondary, #334155);
      font-family: inherit;
      font-size: 0.875rem;
      font-weight: 500;
      text-decoration: none;
      text-align: left;
      box-sizing: border-box;
      cursor: pointer;
      touch-action: manipulation;
      transition: background-color 140ms ease, color 140ms ease, border-color 140ms ease;
    }

    .mi-sidebar--collapsed .mi-sb-item {
      justify-content: center;
      padding: 8px;
    }

    .mi-sb-item:hover:not([aria-disabled='true']):not(:disabled) {
      background: var(--mi-surface-alt, #F1F5F9);
      color: var(--mi-text, #0F172A);
    }

    .mi-sb-item.is-active {
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #6D28D9);
      font-weight: 600;
    }

    .mi-sb-item:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: -2px;
    }

    .mi-sb-item[aria-disabled='true'],
    .mi-sb-item:disabled {
      opacity: 0.48;
      cursor: not-allowed;
      pointer-events: none;
    }

    .mi-sb-label {
      flex: 1;
      min-width: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .mi-sb-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 20px;
      height: 20px;
      padding: 0 6px;
      border-radius: 9999px;
      font-size: 0.7rem;
      font-weight: 700;
      line-height: 1;
      flex-shrink: 0;
    }

    .mi-sb-badge--primary {
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #6D28D9);
    }

    .mi-sb-badge--danger {
      background: var(--mi-danger, #DC2626);
      color: var(--mi-danger-fg, #FFFFFF);
    }

    .mi-sb-badge--success {
      background: var(--mi-success-bg, #DCFCE7);
      color: var(--mi-success-text, #15803D);
    }

    .mi-sb-badge--warning {
      background: var(--mi-warning-bg, #FEF3C7);
      color: var(--mi-warning-text, #B45309);
    }

    .mi-sb-badge--neutral {
      background: var(--mi-surface-alt, #F1F5F9);
      color: var(--mi-text-secondary, #334155);
    }

    .mi-sb-dot {
      position: absolute;
      top: 6px;
      right: 8px;
      width: 7px;
      height: 7px;
      border-radius: 9999px;
      background: var(--mi-danger, #DC2626);
      box-shadow: 0 0 0 2px var(--mi-sidebar-bg, var(--mi-surface, #FFFFFF));
    }

    /* Footer */
    .mi-sb-footer {
      padding: 12px 10px;
      border-top: 1px solid var(--mi-border, #E2E8F0);
      flex-shrink: 0;
    }

    .mi-sb-footer--empty {
      display: none;
    }

    /* Mobile Slide-Over Overlay */
    .mi-sb-backdrop {
      position: fixed;
      inset: 0;
      z-index: var(--mi-z-drawer, 1400);
      background: rgba(15, 23, 42, 0.48);
      backdrop-filter: blur(2px);
      display: flex;
      justify-content: flex-start;
    }

    .mi-sb-drawer {
      width: min(86vw, var(--_mi-sb-w, 280px));
      height: 100dvh;
      max-height: 100dvh;
      background: var(--mi-sidebar-bg, var(--mi-surface, #FFFFFF));
      box-shadow: var(--mi-shadow-lg, 0 20px 44px rgb(15 23 42 / 24%));
      padding-top: env(safe-area-inset-top, 0px);
      padding-bottom: env(safe-area-inset-bottom, 0px);
      display: flex;
      flex-direction: column;
      box-sizing: border-box;
      animation: mi-sb-slide-in 180ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    @keyframes mi-sb-slide-in {
      from { transform: translateX(-100%); }
      to { transform: translateX(0); }
    }

    @media (pointer: coarse) {
      .mi-sb-toggle {
        min-width: 44px;
        min-height: 44px;
      }

      .mi-sb-item {
        min-height: 44px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-sidebar,
      .mi-sb-toggle,
      .mi-sb-item,
      .mi-sb-drawer {
        transition: none;
        animation: none;
      }
    }
  `;

  @property({ attribute: false }) sections: MiSidebarSection[] = [];
  @property({ type: String, attribute: 'active-id' }) activeId = '';
  @property({ reflect: true, converter: defaultFalseBooleanConverter }) collapsed = false;
  @property({ reflect: true, attribute: 'mobile-open', converter: defaultFalseBooleanConverter }) mobileOpen = false;
  @property({ reflect: true, attribute: 'drawer-only', converter: defaultFalseBooleanConverter }) drawerOnly = false;
  @property({ type: String, attribute: 'brand-name' }) brandName = '';
  @property({ type: String, attribute: 'brand-subtitle' }) brandSubtitle = '';
  @property({ type: String }) width = '256px';
  @property({ type: String, attribute: 'collapsed-width' }) collapsedWidth = '72px';
  @property({ type: String }) height = '100%';
  @property({ converter: defaultTrueBooleanConverter }) collapsible = true;
  @property({ converter: defaultTrueBooleanConverter }) bordered = true;
  @property({ type: String }) label = 'Sidebar navigation';

  private popOverlay: (() => void) | null = null;
  private releaseFocusTrap: (() => void) | null = null;
  private hasFooterContent = false;

  override connectedCallback(): void {
    super.connectedCallback();
    defineMiIcon();
    if (this.mobileOpen) {
      this.bindMobileOverlay();
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.unbindMobileOverlay();
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('mobileOpen')) {
      if (this.mobileOpen) {
        this.bindMobileOverlay();
      } else {
        this.unbindMobileOverlay();
      }
    }
  }

  private bindMobileOverlay(): void {
    this.unbindMobileOverlay();
    this.popOverlay = pushOverlay(() => this.closeMobile());
    void this.updateComplete.then(() => {
      if (!this.mobileOpen || !this.isConnected) return;
      const drawer = this.shadowRoot?.querySelector<HTMLElement>('.mi-sb-drawer');
      if (drawer) {
        this.releaseFocusTrap?.();
        this.releaseFocusTrap = createFocusTrap(drawer);
      }
    });
  }

  private unbindMobileOverlay(): void {
    if (this.releaseFocusTrap) {
      this.releaseFocusTrap();
      this.releaseFocusTrap = null;
    }
    if (this.popOverlay) {
      this.popOverlay();
      this.popOverlay = null;
    }
  }

  public toggleCollapsed(): void {
    this.collapsed = !this.collapsed;
    this.dispatchEvent(
      new CustomEvent<{ collapsed: boolean }>('mi-collapse-change', {
        bubbles: false,
        composed: false,
        detail: { collapsed: this.collapsed },
      })
    );
  }

  public closeMobile(): void {
    if (!this.mobileOpen) return;
    this.mobileOpen = false;
    this.dispatchEvent(
      new CustomEvent<{ open: boolean }>('mi-mobile-open-change', {
        bubbles: false,
        composed: false,
        detail: { open: false },
      })
    );
  }

  private handleSelect(item: MiSidebarItem, event: Event, isMobile: boolean): void {
    if (item.disabled) {
      event.preventDefault();
      return;
    }
    this.activeId = item.id;
    const selectEvent = new CustomEvent<MiSidebarSelectDetail>('mi-select', {
      bubbles: true,
      composed: true,
      cancelable: true,
      detail: { id: item.id, item },
    });
    this.dispatchEvent(selectEvent);
    if (selectEvent.defaultPrevented && item.href) {
      event.preventDefault();
    }
    if (isMobile) {
      this.closeMobile();
    }
  }

  private handleFooterSlotChange(e: Event): void {
    const slot = e.target as HTMLSlotElement;
    const hasNodes = slot.assignedNodes({ flatten: true }).some(
      (n) => n.nodeType === Node.ELEMENT_NODE || (n.nodeType === Node.TEXT_NODE && (n.textContent ?? '').trim().length > 0)
    );
    if (hasNodes !== this.hasFooterContent) {
      this.hasFooterContent = hasNodes;
      this.requestUpdate();
    }
  }

  private renderSidebarContent(isCollapsed: boolean, isMobile: boolean) {
    return html`
      <div part="header" class="mi-sb-header">
        <div class="mi-sb-brand-row">
          ${this.collapsible && !isMobile
            ? html`
                <button
                  type="button"
                  part="toggle"
                  class="mi-sb-toggle"
                  aria-expanded=${String(!isCollapsed)}
                  aria-label=${isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                  @click=${() => this.toggleCollapsed()}
                >
                  <mi-icon name=${isCollapsed ? 'panel-left-open' : 'panel-left-close'} size="17"></mi-icon>
                </button>
              `
            : nothing}

          <slot name="brand-icon"></slot>

          ${!isCollapsed && (this.brandName || this.brandSubtitle)
            ? html`
                <div class="mi-sb-brand-meta">
                  ${this.brandName ? html`<span class="mi-sb-brand-name">${this.brandName}</span>` : nothing}
                  ${this.brandSubtitle ? html`<span class="mi-sb-brand-sub">${this.brandSubtitle}</span>` : nothing}
                </div>
              `
            : nothing}
        </div>

        ${isMobile
          ? html`
              <button
                type="button"
                part="close-button"
                class="mi-sb-toggle"
                aria-label="Close sidebar"
                @click=${() => this.closeMobile()}
              >
                <mi-icon name="close" size="17"></mi-icon>
              </button>
            `
          : !isCollapsed
            ? html`<div class="mi-sb-header-actions"><slot name="header-actions"></slot></div>`
            : nothing}
      </div>

      <nav part="nav" class="mi-sb-nav" aria-label=${this.label}>
        ${(this.sections ?? []).map(
          (section) => html`
            <div class="mi-sb-section">
              ${!isCollapsed && section.title
                ? html`<div class="mi-sb-section-title">${section.title}</div>`
                : nothing}
              <ul class="mi-sb-list">
                ${section.items.map((item) => {
                  const isActive = this.activeId === item.id;
                  const safeHref = item.href ? sanitizeUrl(item.href) : null;
                  const badgeTone = item.badgeVariant ?? 'neutral';
                  const hasBadge = item.badge !== undefined && item.badge !== '';
                  const inner = html`
                    ${item.icon ? html`<mi-icon name=${item.icon} size="18"></mi-icon>` : nothing}
                    ${!isCollapsed ? html`<span class="mi-sb-label">${item.label}</span>` : nothing}
                    ${!isCollapsed && hasBadge
                      ? html`<span class=${`mi-sb-badge mi-sb-badge--${badgeTone}`}>${item.badge}</span>`
                      : nothing}
                    ${isCollapsed && hasBadge ? html`<span class="mi-sb-dot" aria-hidden="true"></span>` : nothing}
                  `;

                  if (safeHref && !item.disabled) {
                    return html`
                      <li>
                        <a
                          part="item"
                          class=${`mi-sb-item ${isActive ? 'is-active' : ''}`}
                          href=${safeHref}
                          target=${item.external ? '_blank' : nothing}
                          rel=${item.external ? 'noopener noreferrer' : nothing}
                          aria-current=${isActive ? 'page' : nothing}
                          aria-label=${isCollapsed ? item.label : nothing}
                          title=${isCollapsed ? item.label : nothing}
                          @click=${(e: Event) => this.handleSelect(item, e, isMobile)}
                        >
                          ${inner}
                        </a>
                      </li>
                    `;
                  }

                  return html`
                    <li>
                      <button
                        type="button"
                        part="item"
                        class=${`mi-sb-item ${isActive ? 'is-active' : ''}`}
                        ?disabled=${Boolean(item.disabled)}
                        aria-current=${isActive ? 'page' : nothing}
                        aria-label=${isCollapsed ? item.label : nothing}
                        title=${isCollapsed ? item.label : nothing}
                        @click=${(e: Event) => this.handleSelect(item, e, isMobile)}
                      >
                        ${inner}
                      </button>
                    </li>
                  `;
                })}
              </ul>
            </div>
          `
        )}
      </nav>

      <div part="footer" class=${`mi-sb-footer ${this.hasFooterContent ? '' : 'mi-sb-footer--empty'}`}>
        <slot name="footer" @slotchange=${this.handleFooterSlotChange}></slot>
      </div>
    `;
  }

  override render() {
    const safeW = sanitizeCssDimension(this.width, '256px');
    const safeCW = sanitizeCssDimension(this.collapsedWidth, '72px');
    const safeH = sanitizeCssDimension(this.height, '100%');
    const styleVars = `--_mi-sb-w: ${safeW}; --_mi-sb-cw: ${safeCW}; --_mi-sb-h: ${safeH};`;

    if (this.mobileOpen) {
      return html`
        <div
          part="backdrop"
          class="mi-sb-backdrop"
          style=${styleVars}
          @click=${(e: MouseEvent) => {
            if (e.target === e.currentTarget) this.closeMobile();
          }}
        >
          <aside part="base" class="mi-sb-drawer" role="dialog" aria-modal="true" aria-label=${this.label}>
            ${this.renderSidebarContent(false, true)}
          </aside>
        </div>
      `;
    }

    const classes = [
      'mi-sidebar',
      this.collapsed ? 'mi-sidebar--collapsed' : '',
      this.bordered ? 'mi-sidebar--bordered' : '',
    ]
      .filter(Boolean)
      .join(' ');

    return html`
      <aside part="base" class=${classes} style=${styleVars}>
        ${this.renderSidebarContent(this.collapsed, false)}
      </aside>
    `;
  }
}

export function defineMiSidebar(tagName = 'mi-sidebar'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiSidebarElement);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mi-sidebar': MiSidebarElement;
  }
}
