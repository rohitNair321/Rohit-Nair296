import { LitElement, html, css, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { playMimasSound } from '@mimas-ui/core';

export interface MiTabItem {
  id: string;
  label: string;
  badge?: string;
  disabled?: boolean;
  content?: string;
}

export type MiTabsVariant = 'pill' | 'underline';

/**
 * Mimas UI Tabs (`<mi-tabs>`)
 *
 * Kobra-inspired animated sliding indicator (`pill` & `underline` variants):
 * - Smooth `transform: translateX()` + `width` spring indicator synced via `ResizeObserver`
 * - Full WAI-ARIA `tablist` / `tab` / `tabpanel` + `ArrowLeft`/`ArrowRight`/`Home`/`End` navigation
 * - Supports both `tab.content` text AND rich slotted panels (`slot="panel-<id>"`)
 */
export class MiTabsElement extends LitElement {
  static styles = css`
    :host {
      display: block;
      width: 100%;
      min-width: 0;
      max-width: 100%;
      box-sizing: border-box;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      --mi-tabs-transition: 240ms cubic-bezier(0.2, 0.85, 0.25, 1);
    }

    .mi-tablist {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      max-width: 100%;
      overflow-x: auto;
      scrollbar-width: none;
    }

    .mi-tablist::-webkit-scrollbar {
      display: none;
    }

    .mi-tablist--pill {
      padding: 4px;
      border-radius: 12px;
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FBFF);
    }

    .mi-tablist--underline {
      display: flex;
      width: 100%;
      border-bottom: 1px solid var(--mi-border, #E2E8F0);
      gap: 8px;
    }

    .mi-indicator {
      position: absolute;
      pointer-events: none;
      transition:
        transform var(--mi-tabs-transition),
        width var(--mi-tabs-transition),
        opacity 150ms ease;
    }

    .mi-tablist--pill .mi-indicator {
      top: 4px;
      bottom: 4px;
      left: 0;
      border-radius: 8px;
      background: var(--mi-background, #FFFFFF);
      border: 1px solid var(--mi-border, #E2E8F0);
      box-shadow: var(--mi-shadow-sm, 0 1px 3px rgb(15 23 42 / 8%));
    }

    .mi-tablist--underline .mi-indicator {
      bottom: -1px;
      left: 0;
      height: 2.5px;
      border-radius: 9999px;
      background: linear-gradient(90deg, var(--mi-primary, #7C3AED), var(--mi-accent, #38BDF8));
    }

    .mi-tab {
      position: relative;
      z-index: 1;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      height: 34px;
      padding: 0 14px;
      border: none;
      border-radius: 8px;
      background: transparent;
      color: var(--mi-text-muted, #64748B);
      font-family: inherit;
      font-size: 0.875rem;
      font-weight: 500;
      white-space: nowrap;
      cursor: pointer;
      transition: color 150ms ease;
    }

    .mi-tablist--underline .mi-tab {
      height: 40px;
      padding: 0 12px;
      border-radius: 6px 6px 0 0;
    }

    @media (pointer: coarse) {
      .mi-tab {
        min-height: 44px;
      }
    }

    .mi-tab:hover:not(:disabled) {
      color: var(--mi-text, #0F172A);
    }

    .mi-tab--active {
      color: var(--mi-primary-text, #6D28D9);
      font-weight: 600;
    }

    .mi-tab:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: -2px;
    }

    .mi-tab:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    .mi-tab-badge {
      padding: 1px 6px;
      border-radius: 9999px;
      font-size: 0.6875rem;
      font-weight: 600;
      background: var(--mi-surface-alt, #F1F5F9);
      color: var(--mi-text-secondary, #334155);
    }

    .mi-tab--active .mi-tab-badge {
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #6D28D9);
    }

    .mi-panel {
      margin-top: 16px;
      min-width: 0;
      max-width: 100%;
      box-sizing: border-box;
      font-size: 0.875rem;
      line-height: 1.6;
      color: var(--mi-text-secondary, #334155);
      animation: mi-tab-fade 180ms ease;
    }

    .mi-panel--empty {
      margin-top: 0;
      padding: 0;
      animation: none;
    }

    @keyframes mi-tab-fade {
      from {
        opacity: 0;
        transform: translateY(3px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-indicator,
      .mi-panel {
        transition: none;
        animation: none;
      }
    }
  `;

  @property({ type: Array }) tabs: MiTabItem[] = [];
  @property({ type: String }) value = '';
  @property({ type: String, reflect: true }) variant: MiTabsVariant = 'pill';
  @property({ type: Boolean, reflect: true }) sound = false;
  @property({ type: Boolean, attribute: 'bar-only', reflect: true }) barOnly = false;

  @state() private indicatorX = 0;
  @state() private indicatorW = 0;
  @state() private indicatorReady = false;
  @state() private hasSlottedPanel = false;

  private resizeObserver?: ResizeObserver;

  private get activeId(): string {
    if (this.value && this.tabs.some((t) => t.id === this.value)) {
      return this.value;
    }
    return this.tabs.find((t) => !t.disabled)?.id ?? '';
  }

  override firstUpdated(): void {
    this.syncIndicator();
    this.syncPanelSlot();
    if (typeof ResizeObserver !== 'undefined') {
      const list = this.shadowRoot?.querySelector('.mi-tablist');
      if (list) {
        this.resizeObserver = new ResizeObserver(() => this.syncIndicator());
        this.resizeObserver.observe(list);
      }
    }
  }

  override updated(changed: Map<string, unknown>): void {
    this.syncIndicator();
    if (changed.has('value') || changed.has('tabs') || changed.has('barOnly')) {
      this.syncPanelSlot();
    }
  }

  private syncPanelSlot(): void {
    if (this.barOnly) {
      this.hasSlottedPanel = false;
      return;
    }
    const slot = this.shadowRoot?.querySelector<HTMLSlotElement>('.mi-panel slot');
    if (!slot) {
      this.hasSlottedPanel = false;
      return;
    }
    const hasNodes = slot
      .assignedNodes({ flatten: true })
      .some(
        (node) =>
          node.nodeType === Node.ELEMENT_NODE ||
          (node.nodeType === Node.TEXT_NODE && Boolean(node.textContent?.trim()))
      );
    if (hasNodes !== this.hasSlottedPanel) {
      this.hasSlottedPanel = hasNodes;
    }
  }

  override disconnectedCallback(): void {
    this.resizeObserver?.disconnect();
    super.disconnectedCallback();
  }

  private syncIndicator(): void {
    const activeBtn = this.shadowRoot?.querySelector<HTMLButtonElement>('.mi-tab--active');
    if (!activeBtn) {
      this.indicatorReady = false;
      return;
    }
    this.indicatorX = activeBtn.offsetLeft;
    this.indicatorW = activeBtn.offsetWidth;
    this.indicatorReady = true;
  }

  private selectTab(tab: MiTabItem): void {
    if (tab.disabled || tab.id === this.activeId) return;
    this.value = tab.id;
    if (this.sound) {
      playMimasSound('click');
    }
    this.dispatchEvent(
      new CustomEvent('mi-change', {
        bubbles: true,
        composed: true,
        detail: { value: tab.id, tab },
      })
    );
  }

  private handleKeyDown(event: KeyboardEvent, index: number): void {
    const enabled = this.tabs
      .map((tab, i) => ({ tab, i }))
      .filter((x) => !x.tab.disabled);
    if (enabled.length === 0) return;

    const currentPos = enabled.findIndex((x) => x.i === index);
    let nextPos = currentPos;

    if (event.key === 'ArrowRight') nextPos = (currentPos + 1) % enabled.length;
    else if (event.key === 'ArrowLeft') nextPos = (currentPos - 1 + enabled.length) % enabled.length;
    else if (event.key === 'Home') nextPos = 0;
    else if (event.key === 'End') nextPos = enabled.length - 1;
    else return;

    event.preventDefault();
    const target = enabled[nextPos];
    this.selectTab(target.tab);
    const buttons = this.shadowRoot?.querySelectorAll<HTMLButtonElement>('button[role="tab"]');
    buttons?.[target.i]?.focus();
  }

  override render() {
    const currentId = this.activeId;
    const activeTab = this.tabs.find((t) => t.id === currentId);

    return html`
      <div class="mi-tabs">
        <div part="tablist" class=${`mi-tablist mi-tablist--${this.variant}`} role="tablist">
          <span
            part="indicator"
            class="mi-indicator"
            aria-hidden="true"
            style=${`transform: translateX(${this.indicatorX}px); width: ${this.indicatorW}px; opacity: ${this.indicatorReady ? 1 : 0};`}
          ></span>

          ${this.tabs.map((tab, idx) => {
            const active = tab.id === currentId;
            return html`
              <button
                part="tab"
                type="button"
                role="tab"
                class=${active ? 'mi-tab mi-tab--active' : 'mi-tab'}
                aria-selected=${active ? 'true' : 'false'}
                tabindex=${active ? '0' : '-1'}
                ?disabled=${tab.disabled}
                @click=${() => this.selectTab(tab)}
                @keydown=${(e: KeyboardEvent) => this.handleKeyDown(e, idx)}
              >
                <span>${tab.label}</span>
                ${tab.badge ? html`<span class="mi-tab-badge">${tab.badge}</span>` : null}
              </button>
            `;
          })}
        </div>

        ${!this.barOnly && activeTab
          ? html`
              <div
                part="panel"
                class=${Boolean(activeTab.content) || this.hasSlottedPanel ? 'mi-panel' : 'mi-panel mi-panel--empty'}
                role=${Boolean(activeTab.content) || this.hasSlottedPanel ? 'tabpanel' : nothing}
              >
                ${activeTab.content ? html`<div>${activeTab.content}</div>` : null}
                <slot name=${`panel-${activeTab.id}`} @slotchange=${this.syncPanelSlot}></slot>
              </div>
            `
          : null}
      </div>
    `;
  }
}

export function defineMiTabs(tagName = 'mi-tabs'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiTabsElement);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-tabs': MiTabsElement;
  }
}
