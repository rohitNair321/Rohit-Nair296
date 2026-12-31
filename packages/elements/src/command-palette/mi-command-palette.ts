import { LitElement, css, html, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { pushOverlay } from '../internal/overlay-stack.js';

export interface MiCommandItem {
  id: string;
  label: string;
  group?: string;
  description?: string;
  keywords?: string[];
  shortcut?: string[];
  trailing?: string;
  disabled?: boolean;
  children?: MiCommandItem[];
}

export interface MiCommandSelectDetail {
  id: string;
  item: MiCommandItem;
  path: string[];
}

/**
 * Mimas UI Command Palette / Command Search (`<mi-command-palette>`)
 *
 * Spotlight-style launcher (Cmd/Ctrl+K) with breadcrumb navigation for nested sub-pages,
 * grouped fuzzy filtering, keyboard shortcuts (`⌘ N`), Esc keycap (pops sub-page before closing),
 * inline status readouts, opt-out `shortcut="none"`, and mobile top-docked layout.
 */
export class MiCommandPaletteElement extends LitElement {
  static styles = css`
    :host {
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    .mi-backdrop {
      position: fixed;
      inset: 0;
      z-index: var(--mi-z-dialog, 1500);
      background: rgba(15, 23, 42, 0.56);
      backdrop-filter: blur(6px);
      display: flex;
      align-items: flex-start;
      justify-content: center;
      padding: min(12dvh, 96px) 16px 24px;
      box-sizing: border-box;
      animation: mi-cmd-fade 130ms ease;
    }

    @media (max-width: 640px) {
      .mi-backdrop {
        padding: calc(12px + env(safe-area-inset-top, 0px)) 10px 16px;
      }
    }

    .mi-panel {
      width: min(580px, 100%);
      max-height: min(520px, calc(100dvh - 48px));
      display: flex;
      flex-direction: column;
      border-radius: var(--mi-radius-xl, 16px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text, #0F172A);
      box-shadow: var(--mi-shadow-lg, 0 24px 60px rgba(15, 23, 42, 0.28));
      overflow: hidden;
      animation: mi-cmd-in 150ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    @keyframes mi-cmd-fade {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes mi-cmd-in {
      from { opacity: 0; transform: translateY(-8px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-backdrop, .mi-panel { animation: none; }
    }

    .mi-top {
      padding: 12px 14px 10px;
      border-bottom: 1px solid var(--mi-border, #E2E8F0);
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .mi-crumbs {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }

    .mi-crumb {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 8px;
      border-radius: 6px;
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface-alt, #F1F5F9);
      color: var(--mi-text-secondary, #334155);
      font-size: 0.72rem;
      font-weight: 600;
      cursor: pointer;
    }

    .mi-crumb:hover {
      border-color: var(--mi-primary, #7C3AED);
      color: var(--mi-text, #0F172A);
    }

    .mi-crumb:focus-visible,
    .mi-esc:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-search-row {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .mi-search-icon {
      color: var(--mi-text-muted, #475569);
      flex-shrink: 0;
    }

    .mi-input {
      flex: 1;
      min-width: 0;
      border: none;
      background: transparent;
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.95rem;
      outline: none;
      padding: 4px 0;
    }

    .mi-input::placeholder {
      color: var(--mi-text-muted, #475569);
    }

    @media (max-width: 640px), (pointer: coarse) {
      .mi-input { font-size: 16px; }
    }

    .mi-esc {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.72rem;
      padding: 3px 7px;
      border-radius: 6px;
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FAFC);
      color: var(--mi-text-muted, #475569);
      cursor: pointer;
    }

    .mi-list {
      overflow-y: auto;
      overscroll-behavior: contain;
      -webkit-overflow-scrolling: touch;
      padding: 8px;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .mi-group-label {
      padding: 8px 10px 4px;
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--mi-text-muted, #475569);
    }

    .mi-item {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 9px 10px;
      min-height: 40px;
      border: none;
      border-radius: var(--mi-radius-md, 8px);
      background: transparent;
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.875rem;
      text-align: left;
      cursor: pointer;
      box-sizing: border-box;
      transition: background-color 100ms ease;
    }

    .mi-item--active,
    .mi-item:hover:not(.mi-item--disabled) {
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-item--active {
      box-shadow: inset 0 0 0 1px var(--mi-border-strong, #CBD5E1);
    }

    .mi-item--disabled {
      opacity: 0.45;
      cursor: not-allowed;
      pointer-events: none;
    }

    .mi-item-left {
      display: flex;
      flex-direction: column;
      gap: 1px;
      min-width: 0;
    }

    .mi-item-title {
      font-weight: 500;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .mi-item-desc {
      font-size: 0.75rem;
      color: var(--mi-text-muted, #475569);
    }

    .mi-item-right {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      flex-shrink: 0;
    }

    .mi-kbd {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.7rem;
      min-width: 22px;
      height: 22px;
      padding: 0 5px;
      border-radius: 5px;
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FAFC);
      color: var(--mi-text-muted, #475569);
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .mi-trailing {
      font-size: 0.78rem;
      font-weight: 600;
      color: var(--mi-text-muted, #475569);
    }

    .mi-empty {
      padding: 28px 16px;
      text-align: center;
      font-size: 0.85rem;
      color: var(--mi-text-muted, #475569);
    }

    @media (pointer: coarse) {
      .mi-item {
        min-height: 44px;
      }
      .mi-crumb,
      .mi-esc {
        min-height: 36px;
        padding: 4px 10px;
      }
    }
  `;

  @property({ type: Boolean, reflect: true }) open = false;
  @property({ type: Array }) items: MiCommandItem[] = [];
  @property({ type: String }) placeholder = 'Type a command or search...';
  @property({ type: String, attribute: 'root-label' }) rootLabel = 'Home';
  @property({ type: String, attribute: 'empty-text' }) emptyText = 'No matching commands found.';
  /** Global keyboard shortcut (`'k'` listens for Cmd/Ctrl+K; set `'none'` to disable global binding). */
  @property({ type: String }) shortcut = 'k';

  @state() private query = '';
  @state() private activeIndex = 0;
  @state() private pageStack: Array<{ id: string; label: string; items: MiCommandItem[] }> = [];

  private releaseOverlay?: () => void;
  private previouslyFocused: HTMLElement | null = null;

  private readonly onGlobalKeyDown = (event: KeyboardEvent): void => {
    if (this.shortcut === 'none' || !this.shortcut) return;
    if (event.altKey || event.shiftKey) return;
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === this.shortcut.toLowerCase()) {
      event.preventDefault();
      this.setOpen(!this.open);
    }
  };

  override connectedCallback(): void {
    super.connectedCallback();
    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', this.onGlobalKeyDown);
    }
  }

  override disconnectedCallback(): void {
    if (typeof window !== 'undefined') {
      window.removeEventListener('keydown', this.onGlobalKeyDown);
    }
    this.releaseOverlay?.();
    this.releaseOverlay = undefined;
    super.disconnectedCallback();
  }

  override updated(changed: Map<string, unknown>): void {
    if (changed.has('open')) {
      if (this.open) {
        if (typeof document !== 'undefined') {
          this.previouslyFocused = document.activeElement as HTMLElement | null;
        }
        this.query = '';
        this.pageStack = [];
        this.activeIndex = this.findFirstEnabledIndex(this.getGroupedData().ordered);
        this.releaseOverlay?.();
        this.releaseOverlay = pushOverlay(() => this.handleEscape());
        this.focusInput();
      } else {
        this.releaseOverlay?.();
        this.releaseOverlay = undefined;
        const target = this.previouslyFocused;
        this.previouslyFocused = null;
        if (target) {
          void this.updateComplete.then(() => {
            if (!this.open && this.isConnected) {
              target.focus?.();
            }
          });
        }
      }
    }
  }

  private focusInput(): void {
    void this.updateComplete.then(() => {
      if (!this.open || !this.isConnected) return;
      this.shadowRoot?.querySelector<HTMLInputElement>('.mi-input')?.focus();
    });
  }

  private get currentItems(): MiCommandItem[] {
    return this.pageStack.length > 0 ? this.pageStack[this.pageStack.length - 1].items : this.items ?? [];
  }

  private get filteredItems(): MiCommandItem[] {
    const q = this.query.trim().toLowerCase();
    const list = this.currentItems;
    if (!q) return list;
    return list.filter((item) => {
      const hay = [item.label, item.group, item.description, ...(item.keywords ?? [])]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }

  /** Groups items first so keyboard navigation matches exact visual DOM order even for interleaved groups. */
  private getGroupedData(): {
    groups: Array<{ name: string; entries: Array<{ item: MiCommandItem; flatIndex: number }> }>;
    ordered: MiCommandItem[];
  } {
    const buckets: Array<{ name: string; items: MiCommandItem[] }> = [];
    for (const item of this.filteredItems) {
      const groupName = item.group ?? 'Commands';
      let bucket = buckets.find((g) => g.name === groupName);
      if (!bucket) {
        bucket = { name: groupName, items: [] };
        buckets.push(bucket);
      }
      bucket.items.push(item);
    }
    const ordered: MiCommandItem[] = [];
    const groups = buckets.map((b) => ({
      name: b.name,
      entries: b.items.map((item) => {
        const flatIndex = ordered.length;
        ordered.push(item);
        return { item, flatIndex };
      }),
    }));
    return { groups, ordered };
  }

  private findFirstEnabledIndex(list: MiCommandItem[]): number {
    return list.findIndex((item) => !item.disabled);
  }

  public setOpen(next: boolean): void {
    if (this.open === next) return;
    this.open = next;
    this.dispatchEvent(
      new CustomEvent('mi-open-change', {
        bubbles: false,
        composed: false,
        detail: { open: next },
      })
    );
  }

  private handleEscape(): void {
    if (this.pageStack.length > 0) {
      this.pageStack = this.pageStack.slice(0, -1);
      this.query = '';
      this.activeIndex = this.findFirstEnabledIndex(this.getGroupedData().ordered);
      this.focusInput();
      return;
    }
    this.setOpen(false);
  }

  private selectItem(item: MiCommandItem): void {
    if (item.disabled) return;
    if (Array.isArray(item.children) && item.children.length > 0) {
      this.pageStack = [...this.pageStack, { id: item.id, label: item.label, items: item.children }];
      this.query = '';
      this.activeIndex = this.findFirstEnabledIndex(this.getGroupedData().ordered);
      this.focusInput();
      return;
    }
    const path = [...this.pageStack.map((p) => p.id), item.id];
    this.dispatchEvent(
      new CustomEvent<MiCommandSelectDetail>('mi-select', {
        bubbles: true,
        composed: true,
        detail: { id: item.id, item, path },
      })
    );
    this.setOpen(false);
  }

  private findNextEnabledIndex(list: MiCommandItem[], start: number, step: 1 | -1): number {
    if (list.length === 0) return -1;
    const base = start < 0 ? (step === 1 ? -1 : 0) : start;
    for (let i = 1; i <= list.length; i++) {
      const idx = (base + step * i + list.length) % list.length;
      if (!list[idx].disabled) return idx;
    }
    return -1;
  }

  private scrollActiveIntoView(): void {
    if (this.activeIndex < 0) return;
    void this.updateComplete.then(() => {
      if (!this.open || !this.isConnected) return;
      this.shadowRoot
        ?.querySelector<HTMLElement>(`#mi-cmd-opt-${this.activeIndex}`)
        ?.scrollIntoView({ block: 'nearest' });
    });
  }

  private handleKeyDown = (event: KeyboardEvent): void => {
    if (event.key === 'Tab') {
      const panel = this.shadowRoot?.querySelector<HTMLElement>('.mi-panel');
      const focusables = panel
        ? Array.from(panel.querySelectorAll<HTMLElement>('button:not(:disabled), input:not(:disabled)'))
        : [];
      if (focusables.length > 0) {
        const current = this.shadowRoot?.activeElement as HTMLElement | null;
        const idx = current ? focusables.indexOf(current) : -1;
        event.preventDefault();
        const nextIdx = event.shiftKey
          ? idx <= 0
            ? focusables.length - 1
            : idx - 1
          : idx < 0 || idx >= focusables.length - 1
            ? 0
            : idx + 1;
        focusables[nextIdx].focus();
      }
      return;
    }

    const { ordered: list } = this.getGroupedData();
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (list.length > 0) {
        this.activeIndex = this.findNextEnabledIndex(list, this.activeIndex, 1);
        this.scrollActiveIntoView();
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (list.length > 0) {
        this.activeIndex = this.findNextEnabledIndex(list, this.activeIndex, -1);
        this.scrollActiveIntoView();
      }
    } else if (
      event.key === 'Enter' &&
      this.shadowRoot?.activeElement?.tagName !== 'BUTTON' &&
      this.activeIndex >= 0 &&
      list[this.activeIndex]
    ) {
      event.preventDefault();
      this.selectItem(list[this.activeIndex]);
    } else if (event.key === 'Backspace' && !this.query && this.pageStack.length > 0) {
      this.pageStack = this.pageStack.slice(0, -1);
      this.activeIndex = this.findFirstEnabledIndex(this.getGroupedData().ordered);
      this.focusInput();
    }
  };

  override render() {
    if (!this.open) return null;
    const { groups, ordered: list } = this.getGroupedData();
    const activeItem = this.activeIndex >= 0 ? list[this.activeIndex] : undefined;
    const activeId = activeItem && !activeItem.disabled ? `mi-cmd-opt-${this.activeIndex}` : nothing;

    return html`
      <div
        part="backdrop"
        class="mi-backdrop"
        @click=${(e: MouseEvent) => {
          if (e.target === e.currentTarget) this.setOpen(false);
        }}
      >
        <div
          part="panel"
          class="mi-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          @keydown=${this.handleKeyDown}
        >
          <div class="mi-top">
            <div class="mi-crumbs">
              <button
                type="button"
                class="mi-crumb"
                @click=${() => {
                  this.pageStack = [];
                  this.query = '';
                  this.activeIndex = this.findFirstEnabledIndex(this.getGroupedData().ordered);
                  this.focusInput();
                }}
              >
                ${this.rootLabel}
              </button>
              ${this.pageStack.map(
                (p, idx) => html`
                  <button
                    type="button"
                    class="mi-crumb"
                    @click=${() => {
                      this.pageStack = this.pageStack.slice(0, idx + 1);
                      this.query = '';
                      this.activeIndex = this.findFirstEnabledIndex(this.getGroupedData().ordered);
                      this.focusInput();
                    }}
                  >
                    ${p.label}
                  </button>
                `
              )}
            </div>

            <div class="mi-search-row">
              <svg class="mi-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
              </svg>
              <input
                class="mi-input"
                type="text"
                role="combobox"
                aria-autocomplete="list"
                aria-expanded="true"
                aria-controls="mi-cmd-listbox"
                aria-activedescendant=${activeId}
                aria-label="Search commands"
                placeholder=${this.placeholder}
                .value=${this.query}
                @input=${(e: Event) => {
                  this.query = (e.target as HTMLInputElement).value;
                  this.activeIndex = this.findFirstEnabledIndex(this.getGroupedData().ordered);
                }}
              />
              <button type="button" class="mi-esc" aria-label="Close or go back" @click=${() => this.handleEscape()}>
                Esc
              </button>
            </div>
          </div>

          <div id="mi-cmd-listbox" class="mi-list" role="listbox" aria-label="Command results">
            ${list.length === 0
              ? html`<div class="mi-empty">${this.emptyText}</div>`
              : groups.map(
                  (g, gIdx) => html`
                    <div role="group" aria-labelledby=${`mi-cmd-grp-${gIdx}`}>
                      <div id=${`mi-cmd-grp-${gIdx}`} class="mi-group-label">${g.name}</div>
                      ${g.entries.map(({ item, flatIndex }) => {
                        const active = flatIndex === this.activeIndex;
                        const hasSub = Array.isArray(item.children) && item.children.length > 0;
                        return html`
                          <div
                            id=${`mi-cmd-opt-${flatIndex}`}
                            part="item"
                            role="option"
                            class=${`mi-item ${active ? 'mi-item--active' : ''} ${item.disabled ? 'mi-item--disabled' : ''}`}
                            aria-selected=${active ? 'true' : 'false'}
                            aria-disabled=${item.disabled ? 'true' : 'false'}
                            @mouseenter=${() => {
                              if (!item.disabled) this.activeIndex = flatIndex;
                            }}
                            @click=${() => this.selectItem(item)}
                          >
                            <span class="mi-item-left">
                              <span class="mi-item-title">${item.label}</span>
                              ${item.description ? html`<span class="mi-item-desc">${item.description}</span>` : null}
                            </span>
                            <span class="mi-item-right">
                              ${item.trailing ? html`<span class="mi-trailing">${item.trailing}</span>` : null}
                              ${item.shortcut?.map((k) => html`<kbd class="mi-kbd">${k}</kbd>`)}
                              ${hasSub
                                ? html`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`
                                : null}
                            </span>
                          </div>
                        `;
                      })}
                    </div>
                  `
                )}
          </div>
        </div>
      </div>
    `;
  }
}

export function defineMiCommandPalette(tagName = 'mi-command-palette'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiCommandPaletteElement);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mi-command-palette': MiCommandPaletteElement;
  }
}
