import { LitElement, css, html, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { sanitizeUrl } from '@mimas-ui/core';
import { pushOverlay } from '../internal/overlay-stack.js';

export interface MiNavLinkItem {
  id: string;
  label: string;
  description?: string;
  href?: string;
  target?: '_self' | '_blank';
  badge?: string;
}

export interface MiNavSection {
  id: string;
  label: string;
  href?: string;
  target?: '_self' | '_blank';
  featured?: MiNavLinkItem[];
  gridTitle?: string;
  gridItems?: MiNavLinkItem[];
}

export interface MiNavSelectDetail {
  id: string;
  label: string;
  href?: string;
}

/**
 * Mimas UI Navigation Menu (`<mi-nav-menu>`)
 *
 * Semantic top-bar mega-menu (`<nav>` + `<button aria-expanded>` + `<a>`) featuring
 * pill active triggers, 2-column orbital dropdowns (featured column + 2-col categorized grid),
 * automatic `sanitizeUrl()` link protection, `overlay-stack` Escape handling,
 * and automatic mobile collapse (`<= 600px`, with compact bar at `<= 720px`) into a responsive accordion drawer.
 */
export class MiNavMenuElement extends LitElement {
  static styles = css`
    :host {
      display: block;
      position: relative;
      min-width: 0;
      max-width: 100%;
      box-sizing: border-box;
      container-type: inline-size;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    .mi-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px 12px;
      padding: 8px 14px;
      min-width: 0;
      max-width: 100%;
      box-sizing: border-box;
      border-radius: var(--mi-radius-lg, 12px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text, #0F172A);
    }

    @container (max-width: 420px) {
      .mi-bar {
        padding: 8px 10px;
        gap: 8px;
      }
    }

    .mi-brand {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
    }

    .mi-triggers {
      display: flex;
      align-items: center;
      gap: 4px;
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .mi-trigger {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      height: 34px;
      padding: 0 12px;
      border: none;
      border-radius: 999px;
      background: transparent;
      color: var(--mi-text-secondary, #334155);
      font-family: inherit;
      font-size: 0.85rem;
      font-weight: 500;
      text-decoration: none;
      cursor: pointer;
      transition: background-color 120ms ease, color 120ms ease;
    }

    .mi-trigger:hover,
    .mi-trigger--active {
      background: var(--mi-surface-alt, #F1F5F9);
      color: var(--mi-text, #0F172A);
    }

    .mi-trigger--active {
      font-weight: 600;
    }

    .mi-trigger:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-actions {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
    }

    .mi-mobile-toggle {
      display: none;
      align-items: center;
      justify-content: center;
      width: 44px;
      height: 44px;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FAFC);
      color: var(--mi-text, #0F172A);
      cursor: pointer;
    }

    .mi-mobile-toggle:focus-visible,
    .mi-featured-item:focus-visible,
    .mi-grid-link:focus-visible,
    .mi-mobile-section-btn:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    /* Desktop Mega-Menu Panel */
    .mi-mega {
      position: absolute;
      top: calc(100% + 8px);
      left: 0;
      right: 0;
      z-index: var(--mi-z-popover, 1300);
      padding: 16px;
      border-radius: var(--mi-radius-xl, 16px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      box-shadow: var(--mi-shadow-lg, 0 18px 44px rgba(15, 23, 42, 0.16));
      display: grid;
      grid-template-columns: minmax(190px, 1fr) minmax(230px, 1.35fr);
      gap: 14px;
      animation: mi-nav-in 140ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    .mi-mega--single {
      grid-template-columns: 1fr;
    }

    @keyframes mi-nav-in {
      from { opacity: 0; transform: translateY(-6px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-mega { animation: none; }
    }

    .mi-featured {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .mi-featured-item {
      display: flex;
      flex-direction: column;
      gap: 3px;
      padding: 10px 12px;
      border-radius: var(--mi-radius-md, 10px);
      text-decoration: none;
      color: var(--mi-text, #0F172A);
      background: transparent;
      border: none;
      text-align: left;
      font-family: inherit;
      cursor: pointer;
      transition: background-color 120ms ease;
    }

    .mi-featured-item:hover {
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-featured-title {
      font-size: 0.875rem;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    .mi-featured-desc {
      font-size: 0.78rem;
      color: var(--mi-text-muted, #475569);
      line-height: 1.4;
    }

    .mi-grid-box {
      padding: 12px 14px;
      border-radius: var(--mi-radius-lg, 12px);
      background: var(--mi-surface, #F8FAFC);
      border: 1px solid var(--mi-border, #E2E8F0);
    }

    .mi-grid-title {
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--mi-text-muted, #475569);
      padding-bottom: 8px;
      margin-bottom: 8px;
      border-bottom: 1px dashed var(--mi-border, #E2E8F0);
    }

    .mi-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 4px;
    }

    .mi-grid-link {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding: 8px 10px;
      border-radius: var(--mi-radius-md, 8px);
      text-decoration: none;
      color: var(--mi-text, #0F172A);
      background: transparent;
      border: none;
      font-family: inherit;
      font-size: 0.84rem;
      font-weight: 500;
      text-align: left;
      cursor: pointer;
      transition: background-color 120ms ease;
    }

    .mi-grid-link:hover {
      background: var(--mi-surface-alt, #E2E8F0);
    }

    .mi-pill {
      font-size: 0.68rem;
      font-weight: 600;
      padding: 1px 6px;
      border-radius: 999px;
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #6D28D9);
    }

    /* Mobile Accordion Panel (hidden outside mobile container width so rotation/resize never shows dual menus) */
    .mi-mobile-panel {
      display: none;
      margin-top: 8px;
      padding: 10px;
      border-radius: var(--mi-radius-lg, 12px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      flex-direction: column;
      gap: 6px;
    }

    .mi-mobile-section-btn {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      min-height: 44px;
      padding: 8px 12px;
      border: none;
      border-radius: var(--mi-radius-md, 8px);
      background: var(--mi-surface, #F8FAFC);
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.9rem;
      font-weight: 600;
      text-decoration: none;
      cursor: pointer;
      box-sizing: border-box;
    }

    .mi-mobile-links {
      padding: 4px 0 8px 12px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    @container (max-width: 720px) {
      .mi-bar {
        padding: 6px 10px;
        gap: 6px;
      }
      .mi-triggers {
        gap: 2px;
      }
      .mi-trigger {
        padding: 0 8px;
        font-size: 0.8125rem;
      }
    }

    @container (max-width: 600px) {
      .mi-triggers { display: none; }
      .mi-mega { display: none; }
      .mi-mobile-toggle { display: inline-flex; }
      .mi-mobile-panel { display: flex; }
    }
  `;

  @property({ type: Array }) sections: MiNavSection[] = [];
  @property({ type: String }) label = 'Main navigation';

  @state() private activeSectionId = '';
  @state() private mobileOpen = false;
  @state() private mobileExpandedId = '';

  private releaseOverlay?: () => void;
  private lastTrigger: HTMLElement | null = null;

  private readonly onOutsidePointerDown = (event: PointerEvent): void => {
    if (!this.activeSectionId && !this.mobileOpen) return;
    if (!event.composedPath().includes(this)) {
      this.closeAll();
    }
  };

  override connectedCallback(): void {
    super.connectedCallback();
    if (typeof document !== 'undefined') {
      document.addEventListener('pointerdown', this.onOutsidePointerDown, true);
    }
  }

  override disconnectedCallback(): void {
    if (typeof document !== 'undefined') {
      document.removeEventListener('pointerdown', this.onOutsidePointerDown, true);
    }
    this.releaseOverlay?.();
    this.releaseOverlay = undefined;
    super.disconnectedCallback();
  }

  private closeAll(restoreFocus = false): void {
    const trigger = this.lastTrigger;
    this.activeSectionId = '';
    this.mobileOpen = false;
    this.lastTrigger = null;
    this.releaseOverlay?.();
    this.releaseOverlay = undefined;
    if (restoreFocus && trigger) {
      void this.updateComplete.then(() => {
        if (this.isConnected) trigger.focus?.();
      });
    }
  }

  private toggleSection(id: string, trigger?: HTMLElement | null): void {
    if (this.activeSectionId === id) {
      this.closeAll();
    } else {
      this.activeSectionId = id;
      this.lastTrigger = trigger ?? null;
      this.releaseOverlay?.();
      this.releaseOverlay = pushOverlay(() => this.closeAll(true));
    }
  }

  private toggleMobile(trigger?: HTMLElement | null): void {
    this.mobileOpen = !this.mobileOpen;
    if (this.mobileOpen) {
      this.lastTrigger = trigger ?? null;
      this.releaseOverlay?.();
      this.releaseOverlay = pushOverlay(() => this.closeAll(true));
    } else {
      this.lastTrigger = null;
      this.releaseOverlay?.();
      this.releaseOverlay = undefined;
    }
  }

  private handleItemClick(event: Event, id: string, label: string, rawHref?: string): void {
    const safeHref = rawHref ? sanitizeUrl(rawHref) : '';
    const ce = new CustomEvent<MiNavSelectDetail>('mi-navigate', {
      bubbles: true,
      composed: true,
      cancelable: true,
      detail: { id, label, href: safeHref || undefined },
    });
    this.dispatchEvent(ce);
    if (ce.defaultPrevented || !safeHref) {
      event.preventDefault();
    }
    this.closeAll();
  }

  private renderLink(item: MiNavLinkItem, cls: string, rich: boolean) {
    const safeHref = item.href ? sanitizeUrl(item.href) : '';
    const content = rich
      ? html`
          <span class="mi-featured-title">
            ${item.label}
            ${item.badge ? html`<span class="mi-pill">${item.badge}</span>` : null}
          </span>
          ${item.description ? html`<span class="mi-featured-desc">${item.description}</span>` : null}
        `
      : html`
          <span>${item.label}</span>
          ${item.badge ? html`<span class="mi-pill">${item.badge}</span>` : null}
        `;

    if (safeHref) {
      return html`
        <a
          class=${cls}
          href=${safeHref}
          target=${item.target ?? nothing}
          rel=${item.target === '_blank' ? 'noopener noreferrer' : nothing}
          @click=${(e: Event) => this.handleItemClick(e, item.id, item.label, item.href)}
        >
          ${content}
        </a>
      `;
    }
    return html`
      <button type="button" class=${cls} @click=${(e: Event) => this.handleItemClick(e, item.id, item.label)}>
        ${content}
      </button>
    `;
  }

  override render() {
    const list = this.sections ?? [];
    const activeSection = list.find((s) => s.id === this.activeSectionId);

    return html`
      <nav part="base" aria-label=${this.label}>
        <div class="mi-bar">
          <div class="mi-brand"><slot name="brand"></slot></div>

          <ul class="mi-triggers">
            ${list.map((sec) => {
              const hasPanel = (sec.featured?.length ?? 0) > 0 || (sec.gridItems?.length ?? 0) > 0;
              const isActive = this.activeSectionId === sec.id;
              const safeHref = sec.href ? sanitizeUrl(sec.href) : '';
              return html`
                <li>
                  ${hasPanel
                    ? html`
                        <button
                          type="button"
                          class=${`mi-trigger ${isActive ? 'mi-trigger--active' : ''}`}
                          aria-expanded=${isActive ? 'true' : 'false'}
                          aria-controls=${isActive ? 'mi-nav-mega' : nothing}
                          @click=${(e: Event) => this.toggleSection(sec.id, e.currentTarget as HTMLElement)}
                        >
                          ${sec.label}
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" style=${`transform: rotate(${isActive ? '180deg' : '0deg'}); transition: transform 130ms ease;`} aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
                        </button>
                      `
                    : safeHref
                      ? html`
                          <a
                            class="mi-trigger"
                            href=${safeHref}
                            target=${sec.target ?? nothing}
                            rel=${sec.target === '_blank' ? 'noopener noreferrer' : nothing}
                            @click=${(e: Event) => this.handleItemClick(e, sec.id, sec.label, sec.href)}
                          >
                            ${sec.label}
                          </a>
                        `
                      : html`
                          <button type="button" class="mi-trigger" @click=${(e: Event) => this.handleItemClick(e, sec.id, sec.label)}>
                            ${sec.label}
                          </button>
                        `}
                </li>
              `;
            })}
          </ul>

          <div class="mi-actions">
            <slot name="actions"></slot>
            <button
              type="button"
              class="mi-mobile-toggle"
              aria-label=${this.mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded=${this.mobileOpen ? 'true' : 'false'}
              aria-controls=${this.mobileOpen ? 'mi-nav-mobile' : nothing}
              @click=${(e: Event) => this.toggleMobile(e.currentTarget as HTMLElement)}
            >
              ${this.mobileOpen
                ? html`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>`
                : html`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`}
            </button>
          </div>
        </div>

        ${activeSection
          ? html`
              <div
                id="mi-nav-mega"
                part="panel"
                class=${`mi-mega ${!(activeSection.featured?.length && activeSection.gridItems?.length) ? 'mi-mega--single' : ''}`}
              >
                ${activeSection.featured?.length
                  ? html`
                      <div class="mi-featured">
                        ${activeSection.featured.map((item) => this.renderLink(item, 'mi-featured-item', true))}
                      </div>
                    `
                  : null}
                ${activeSection.gridItems?.length
                  ? html`
                      <div class="mi-grid-box">
                        ${activeSection.gridTitle ? html`<div class="mi-grid-title">${activeSection.gridTitle}</div>` : null}
                        <div class="mi-grid">
                          ${activeSection.gridItems.map((item) => this.renderLink(item, 'mi-grid-link', false))}
                        </div>
                      </div>
                    `
                  : null}
              </div>
            `
          : null}

        ${this.mobileOpen
          ? html`
              <div id="mi-nav-mobile" class="mi-mobile-panel">
                ${list.map((sec) => {
                  const hasChildren = (sec.featured?.length ?? 0) > 0 || (sec.gridItems?.length ?? 0) > 0;
                  const open = this.mobileExpandedId === sec.id;
                  const safeHref = sec.href ? sanitizeUrl(sec.href) : '';
                  if (!hasChildren) {
                    return safeHref
                      ? html`<a class="mi-mobile-section-btn" href=${safeHref} target=${sec.target ?? nothing} rel=${sec.target === '_blank' ? 'noopener noreferrer' : nothing} @click=${(e: Event) => this.handleItemClick(e, sec.id, sec.label, sec.href)}>${sec.label}</a>`
                      : html`<button type="button" class="mi-mobile-section-btn" @click=${(e: Event) => this.handleItemClick(e, sec.id, sec.label)}>${sec.label}</button>`;
                  }
                  return html`
                    <div>
                      <button
                        type="button"
                        class="mi-mobile-section-btn"
                        aria-expanded=${open ? 'true' : 'false'}
                        @click=${() => (this.mobileExpandedId = open ? '' : sec.id)}
                      >
                        <span>${sec.label}</span>
                        <span aria-hidden="true">${open ? '−' : '+'}</span>
                      </button>
                      ${open
                        ? html`
                            <div class="mi-mobile-links">
                              ${(sec.featured ?? []).map((item) => this.renderLink(item, 'mi-featured-item', true))}
                              ${(sec.gridItems ?? []).map((item) => this.renderLink(item, 'mi-grid-link', false))}
                            </div>
                          `
                        : null}
                    </div>
                  `;
                })}
              </div>
            `
          : null}
      </nav>
    `;
  }
}

export function defineMiNavMenu(tagName = 'mi-nav-menu'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiNavMenuElement);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mi-nav-menu': MiNavMenuElement;
  }
}
