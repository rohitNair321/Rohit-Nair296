import { LitElement, html, css, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { playMimasSound } from '@mimas-ui/core';
import { autoUpdateFloating } from '../internal/floating.js';
import { pushOverlay } from '../internal/overlay-stack.js';

export interface MiSelectOption {
  value: string;
  label: string;
  description?: string;
  badge?: string;
  disabled?: boolean;
}

export interface MiSelectValuesChangeDetail {
  values: string[];
  options: MiSelectOption[];
}

export type MiSelectSize = 'sm' | 'md' | 'lg';

/**
 * Mimas UI Select / Combobox (`<mi-select>`)
 *
 * Graduated & upgraded from PrepAI's `<app-select>`:
 * - Full keyboard navigation (ArrowUp/Down, Enter, Escape, Home/End)
 * - Searchable instant filter + clearable trigger
 * - Rich 2-line rows (`label` + `description`) + optional pill `badge`
 * - Zero PrimeNG/Bootstrap dependency; open Shadow DOM + CSS Shadow Parts
 */
export class MiSelectElement extends LitElement {
  static styles = css`
    :host {
      display: block;
      position: relative;
      width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      --mi-select-radius: var(--mi-radius-md, 8px);
      --mi-select-transition: var(--mi-transition-fast, 150ms cubic-bezier(0.2, 0.8, 0.2, 1));
    }

    .mi-field {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .mi-label {
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--mi-text, #0F172A);
    }

    .mi-trigger {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      width: 100%;
      box-sizing: border-box;
      border-radius: var(--mi-select-radius);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-select-bg, var(--mi-background, #FFFFFF));
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      text-align: left;
      transition:
        border-color var(--mi-select-transition),
        box-shadow var(--mi-select-transition);
    }

    .mi-trigger--sm {
      min-height: 32px;
      padding: 2px 8px 2px 10px;
      font-size: 0.8125rem;
    }

    .mi-trigger--md {
      min-height: 40px;
      padding: 4px 10px 4px 12px;
      font-size: 0.875rem;
    }

    .mi-trigger--lg {
      min-height: 48px;
      padding: 6px 12px 6px 14px;
      font-size: 1rem;
    }

    .mi-trigger:hover:not(.mi-trigger--disabled) {
      border-color: var(--mi-border-strong, #CBD5E1);
    }

    .mi-trigger:focus-within,
    .mi-trigger--open {
      border-color: var(--mi-primary, #7C3AED);
      box-shadow: 0 0 0 3px var(--mi-primary-glow, rgba(124, 58, 237, 0.22));
    }

    .mi-trigger--error {
      border-color: var(--mi-danger, #DC2626);
    }

    .mi-trigger--disabled {
      opacity: 0.58;
      background: var(--mi-surface-alt, #F1F5F9);
      cursor: not-allowed;
    }

    .mi-trigger-main {
      flex: 1;
      min-width: 0;
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 5px;
    }

    .mi-combobox-btn {
      flex: 1;
      min-width: 60px;
      display: inline-flex;
      align-items: center;
      border: none;
      background: transparent;
      color: inherit;
      font: inherit;
      text-align: left;
      padding: 4px 0;
      cursor: pointer;
      outline: none;
    }

    .mi-combobox-btn:disabled {
      cursor: not-allowed;
    }

    .mi-chip {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 7px;
      border-radius: 999px;
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #6D28D9);
      font-size: 0.75rem;
      font-weight: 600;
      line-height: 1.3;
      max-width: 160px;
    }

    .mi-chip-label {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .mi-chip-rm {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 16px;
      height: 16px;
      border: none;
      border-radius: 999px;
      background: transparent;
      color: inherit;
      font-size: 0.85rem;
      line-height: 1;
      cursor: pointer;
      padding: 0;
    }

    .mi-chip-rm:hover {
      background: color-mix(in srgb, var(--mi-primary, #7C3AED) 18%, transparent);
    }

    .mi-chip-more {
      display: inline-flex;
      align-items: center;
      padding: 2px 7px;
      border-radius: 999px;
      background: var(--mi-surface-alt, #F1F5F9);
      color: var(--mi-text-secondary, #334155);
      font-size: 0.72rem;
      font-weight: 600;
    }

    .mi-select-all-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 6px 10px;
      border-bottom: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FAFC);
      font-size: 0.75rem;
    }

    .mi-select-all-btn {
      border: none;
      background: transparent;
      color: var(--mi-primary-text, #6D28D9);
      font-family: inherit;
      font-size: 0.75rem;
      font-weight: 600;
      cursor: pointer;
      padding: 2px 4px;
      border-radius: 4px;
    }

    .mi-select-all-btn:hover {
      text-decoration: underline;
    }

    .mi-opt-check {
      width: 16px;
      height: 16px;
      border-radius: 4px;
      border: 1.5px solid var(--mi-border-strong, #CBD5E1);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      color: var(--mi-primary-fg, #FFFFFF);
    }

    .mi-opt-check--on {
      border-color: var(--mi-primary, #7C3AED);
      background: var(--mi-primary, #7C3AED);
    }

    .mi-value {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .mi-placeholder {
      color: var(--mi-text-muted, #64748B);
    }

    .mi-trigger-icons {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      color: var(--mi-text-muted, #64748B);
      flex-shrink: 0;
    }

    .mi-chevron {
      transition: transform var(--mi-select-transition);
    }

    .mi-chevron--open {
      transform: rotate(180deg);
    }

    .mi-clear-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 20px;
      height: 20px;
      border: none;
      border-radius: 4px;
      background: transparent;
      color: inherit;
      cursor: pointer;
    }

    .mi-clear-btn:hover {
      background: var(--mi-surface-alt, #F1F5F9);
      color: var(--mi-text, #0F172A);
    }

    .mi-panel {
      position: fixed;
      top: 0;
      left: 0;
      z-index: var(--mi-z-dropdown, 1100);
      max-width: calc(100vw - 16px);
      border-radius: var(--mi-radius-lg, 12px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #FFFFFF);
      box-shadow: var(--mi-shadow-lg, 0 12px 32px rgb(15 23 42 / 22%));
      overflow: hidden;
      box-sizing: border-box;
      animation: mi-pop-in 140ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    @keyframes mi-pop-in {
      from {
        opacity: 0;
        transform: translateY(-4px) scale(0.985);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    .mi-search-wrap {
      padding: 8px;
      border-bottom: 1px solid var(--mi-border, #E2E8F0);
    }

    .mi-search {
      width: 100%;
      box-sizing: border-box;
      height: 34px;
      padding: 0 10px;
      border-radius: 6px;
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FBFF);
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.8125rem;
      outline: none;
    }

    .mi-search:focus {
      border-color: var(--mi-primary, #7C3AED);
    }

    .mi-list {
      max-height: min(240px, 45dvh);
      overflow-y: auto;
      overscroll-behavior: contain;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: thin;
      scrollbar-color: var(--mi-border-strong, #CBD5E1) transparent;
      padding: 6px;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    @media (pointer: coarse) {
      .mi-trigger--sm,
      .mi-trigger--md {
        min-height: 44px;
      }

      .mi-search {
        height: 42px;
        font-size: 16px;
      }

      .mi-clear-btn {
        min-width: 36px;
        min-height: 36px;
      }

      .mi-option {
        min-height: 44px;
      }
    }

    .mi-option {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      width: 100%;
      padding: 8px 10px;
      border: none;
      border-radius: 8px;
      background: transparent;
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      text-align: left;
      cursor: pointer;
      transition: background-color 120ms ease;
    }

    .mi-option--highlighted {
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-option--selected {
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #6D28D9);
    }

    .mi-option:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    .mi-opt-main {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
    }

    .mi-opt-label {
      font-size: 0.875rem;
      font-weight: 500;
      line-height: 1.3;
    }

    .mi-opt-desc {
      font-size: 0.75rem;
      color: var(--mi-text-muted, #64748B);
      line-height: 1.35;
    }

    .mi-opt-right {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }

    .mi-badge {
      padding: 2px 7px;
      border-radius: 9999px;
      font-size: 0.6875rem;
      font-weight: 600;
      background: var(--mi-surface-alt, #F1F5F9);
      color: var(--mi-text-secondary, #334155);
    }

    .mi-option--selected .mi-badge {
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-primary-text, #6D28D9);
    }

    .mi-empty {
      padding: 18px 12px;
      text-align: center;
      font-size: 0.8125rem;
      color: var(--mi-text-muted, #64748B);
    }

    .mi-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 16px 12px;
      font-size: 0.8125rem;
      color: var(--mi-text-muted, #475569);
    }

    .mi-spin-dot {
      width: 14px;
      height: 14px;
      border-radius: 999px;
      border: 2px solid var(--mi-border-strong, #CBD5E1);
      border-top-color: var(--mi-primary, #7C3AED);
      animation: mi-sel-spin 0.7s linear infinite;
    }

    @keyframes mi-sel-spin {
      to { transform: rotate(360deg); }
    }

    .mi-create-btn {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 9px 10px;
      border: none;
      border-top: 1px dashed var(--mi-border, #E2E8F0);
      border-radius: 8px;
      background: transparent;
      color: var(--mi-primary-text, #6D28D9);
      font-family: inherit;
      font-size: 0.8125rem;
      font-weight: 600;
      text-align: left;
      cursor: pointer;
    }

    .mi-create-btn:hover,
    .mi-create-btn--active {
      background: var(--mi-primary-soft, #EDE9FE);
    }

    .mi-create-btn:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: -2px;
    }

    @media (pointer: coarse) {
      .mi-create-btn {
        min-height: 44px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-spin-dot { animation-duration: 2s; }
    }

    .mi-hint {
      font-size: 0.75rem;
      color: var(--mi-text-muted, #64748B);
    }

    .mi-error {
      font-size: 0.75rem;
      font-weight: 500;
      color: var(--mi-danger-text, #DC2626);
    }

    @media (pointer: coarse) {
      .mi-chip-rm { width: 24px; height: 24px; }
      .mi-search { font-size: 1rem; }
    }
  `;

  @property({ type: Array }) options: MiSelectOption[] = [];
  @property({ type: String }) value = '';
  @property({ type: Boolean, reflect: true }) multiple = false;
  @property({ type: Array }) values: string[] = [];
  @property({ type: Number, attribute: 'max-tag-count' }) maxTagCount = 3;
  @property({ type: Boolean, attribute: 'select-all' }) selectAll = false;
  @property({ type: String }) label = '';
  @property({ type: String }) placeholder = 'Select an option...';
  @property({ type: String }) hint = '';
  @property({ type: String }) error = '';
  @property({ type: String, reflect: true }) size: MiSelectSize = 'md';
  @property({ type: Boolean, reflect: true }) searchable = false;
  @property({ type: Boolean, reflect: true }) creatable = false;
  @property({ type: Boolean, reflect: true }) loading = false;
  @property({ type: String, attribute: 'create-label' }) createLabel = 'Create';
  @property({ type: String, attribute: 'loading-text' }) loadingText = 'Loading options...';
  @property({ type: Boolean, reflect: true }) clearable = false;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: Boolean, reflect: true }) sound = false;
  @property({ type: String, attribute: 'empty-text' }) emptyText = 'No matching options';

  @state() private open = false;
  @state() private query = '';
  @state() private activeIndex = -1;
  @state() private createdOptions: MiSelectOption[] = [];

  private releaseOverlay?: () => void;
  private cleanupFloating?: () => void;

  private readonly onOutsideClick = (event: MouseEvent): void => {
    if (!this.open) return;
    const path = event.composedPath();
    if (!path.includes(this)) {
      this.closePanel(false);
    }
  };

  override connectedCallback(): void {
    super.connectedCallback();
    if (typeof document !== 'undefined') {
      document.addEventListener('click', this.onOutsideClick);
    }
  }

  override disconnectedCallback(): void {
    if (typeof document !== 'undefined') {
      document.removeEventListener('click', this.onOutsideClick);
    }
    this.cleanupFloating?.();
    this.cleanupFloating = undefined;
    this.releaseOverlay?.();
    this.releaseOverlay = undefined;
    super.disconnectedCallback();
  }

  private get resolvedOptions(): MiSelectOption[] {
    const base = Array.isArray(this.options) ? this.options : [];
    if (this.createdOptions.length === 0) return base;
    const seen = new Set(base.map((o) => o.value));
    const extras = this.createdOptions.filter((o) => !seen.has(o.value));
    return extras.length > 0 ? [...base, ...extras] : base;
  }

  private get filteredOptions(): MiSelectOption[] {
    const all = this.resolvedOptions;
    const q = this.query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (o) =>
        o.label.toLowerCase().includes(q) ||
        (o.description && o.description.toLowerCase().includes(q)) ||
        (o.badge && o.badge.toLowerCase().includes(q))
    );
  }

  private get selectedOption(): MiSelectOption | undefined {
    return this.resolvedOptions.find((o) => o.value === this.value);
  }

  private get selectedOptions(): MiSelectOption[] {
    const set = new Set(this.values ?? []);
    return this.resolvedOptions.filter((o) => set.has(o.value));
  }

  private toggleOpen(): void {
    if (this.disabled) return;
    if (this.open) {
      this.closePanel(true);
    } else {
      this.openPanel();
    }
  }

  private openPanel(): void {
    this.open = true;
    this.query = '';
    this.releaseOverlay?.();
    this.releaseOverlay = pushOverlay(() => this.closePanel(true));
    const all = this.resolvedOptions;
    const idx = this.multiple
      ? all.findIndex((o) => (this.values ?? []).includes(o.value) && !o.disabled)
      : all.findIndex((o) => o.value === this.value && !o.disabled);
    this.activeIndex = idx >= 0 ? idx : all.findIndex((o) => !o.disabled);
    void this.updateComplete.then(() => {
      if (!this.open || !this.isConnected) return;
      const trigger = this.shadowRoot?.querySelector<HTMLElement>('.mi-trigger');
      const panel = this.shadowRoot?.querySelector<HTMLElement>('.mi-panel');
      if (trigger && panel) {
        this.cleanupFloating?.();
        this.cleanupFloating = autoUpdateFloating(trigger, panel, {
          placement: 'bottom-start',
          offset: 6,
          matchWidth: true,
        });
      }
      if (this.searchable || this.creatable) {
        this.shadowRoot?.querySelector<HTMLInputElement>('.mi-search')?.focus();
      }
    });
  }

  private closePanel(restoreFocus: boolean): void {
    this.open = false;
    this.query = '';
    this.cleanupFloating?.();
    this.cleanupFloating = undefined;
    this.releaseOverlay?.();
    this.releaseOverlay = undefined;
    this.dispatchEvent(new CustomEvent('mi-blur', { bubbles: true, composed: true }));
    if (restoreFocus) {
      this.shadowRoot?.querySelector<HTMLButtonElement>('.mi-combobox-btn')?.focus();
    }
  }

  private emitMulti(nextValues: string[]): void {
    this.values = nextValues;
    const opts = this.selectedOptions;
    this.dispatchEvent(
      new CustomEvent<MiSelectValuesChangeDetail>('mi-values-change', {
        bubbles: true,
        composed: true,
        detail: { values: nextValues, options: opts },
      })
    );
    this.dispatchEvent(
      new CustomEvent('mi-change', {
        bubbles: true,
        composed: true,
        detail: { value: nextValues[0] ?? '', values: nextValues, option: opts[0], options: opts },
      })
    );
  }

  private get canCreateCurrentQuery(): boolean {
    if (!this.creatable) return false;
    const trimmed = this.query.trim();
    if (!trimmed) return false;
    const lower = trimmed.toLowerCase();
    return !this.resolvedOptions.some(
      (o) => o.label.toLowerCase() === lower || o.value.toLowerCase() === lower
    );
  }

  private handleCreateOption(): void {
    const trimmed = this.query.trim();
    if (!trimmed) return;
    const created: MiSelectOption = { value: trimmed, label: trimmed };
    if (!this.createdOptions.some((o) => o.value === created.value)) {
      this.createdOptions = [...this.createdOptions, created];
    }
    this.dispatchEvent(
      new CustomEvent('mi-create', {
        bubbles: true,
        composed: true,
        detail: { value: trimmed, label: trimmed, option: created },
      })
    );
    this.query = '';
    this.selectOption(created);
  }

  private selectOption(opt: MiSelectOption): void {
    if (opt.disabled) return;
    if (this.sound) {
      playMimasSound('click');
    }

    if (this.multiple) {
      const current = Array.isArray(this.values) ? this.values : [];
      const exists = current.includes(opt.value);
      const next = exists ? current.filter((v) => v !== opt.value) : [...current, opt.value];
      this.emitMulti(next);
      return;
    }

    this.value = opt.value;
    this.dispatchEvent(
      new CustomEvent('mi-change', {
        bubbles: true,
        composed: true,
        detail: { value: this.value, option: opt },
      })
    );
    this.closePanel(true);
  }

  private removeMultiValue(event: Event, val: string): void {
    event.stopPropagation();
    if (this.disabled) return;
    this.emitMulti((this.values ?? []).filter((v) => v !== val));
  }

  private toggleSelectAll(): void {
    if (this.disabled) return;
    const enabled = this.filteredOptions.filter((o) => !o.disabled).map((o) => o.value);
    const current = new Set(this.values ?? []);
    const allSelected = enabled.length > 0 && enabled.every((v) => current.has(v));
    if (allSelected) {
      const next = (this.values ?? []).filter((v) => !enabled.includes(v));
      this.emitMulti(next);
    } else {
      const next = Array.from(new Set([...(this.values ?? []), ...enabled]));
      this.emitMulti(next);
    }
  }

  private handleClear(event: Event): void {
    event.stopPropagation();
    if (this.disabled) return;
    if (this.multiple) {
      this.emitMulti([]);
      return;
    }
    this.value = '';
    this.dispatchEvent(
      new CustomEvent('mi-change', {
        bubbles: true,
        composed: true,
        detail: { value: '', option: undefined },
      })
    );
  }

  private handleKeyDown(event: KeyboardEvent): void {
    if (this.disabled) return;

    if (!this.open) {
      if (['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(event.key)) {
        event.preventDefault();
        this.openPanel();
      }
      return;
    }

    const list = this.filteredOptions;
    const showCreate = !this.loading && this.canCreateCurrentQuery;
    const totalSelectable = list.length + (showCreate ? 1 : 0);

    if (event.key === 'Escape') {
      event.preventDefault();
      this.closePanel(true);
      return;
    }

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (totalSelectable === 0) return;
      const step = event.key === 'ArrowDown' ? 1 : -1;
      let next = this.activeIndex;
      for (let tries = 0; tries < totalSelectable; tries++) {
        next = (next + step + totalSelectable) % totalSelectable;
        if (next === list.length && showCreate) {
          this.activeIndex = next;
          break;
        }
        if (list[next] && !list[next].disabled) {
          this.activeIndex = next;
          break;
        }
      }
      return;
    }

    if (event.key === 'Enter') {
      const activeEl = this.shadowRoot?.activeElement as HTMLElement | null;
      if (activeEl?.tagName === 'BUTTON' && !activeEl.classList.contains('mi-combobox-btn')) {
        return;
      }
      if (showCreate && (this.activeIndex === list.length || list.length === 0)) {
        event.preventDefault();
        this.handleCreateOption();
        return;
      }
      if (this.activeIndex >= 0 && list[this.activeIndex]) {
        event.preventDefault();
        this.selectOption(list[this.activeIndex]);
      }
    }
  }

  override render() {
    const selected = this.selectedOption;
    const multiSelected = this.multiple ? this.selectedOptions : [];
    const hasValue = this.multiple ? multiSelected.length > 0 : Boolean(selected);
    const list = this.filteredOptions;
    const hasError = Boolean(this.error);
    const visibleChips = multiSelected.slice(0, Math.max(1, this.maxTagCount));
    const hiddenCount = Math.max(0, multiSelected.length - visibleChips.length);
    const enabledFiltered = list.filter((o) => !o.disabled);
    const allFilteredSelected =
      this.multiple && enabledFiltered.length > 0 && enabledFiltered.every((o) => (this.values ?? []).includes(o.value));

    const triggerClasses = [
      'mi-trigger',
      `mi-trigger--${this.size}`,
      this.open ? 'mi-trigger--open' : '',
      hasError ? 'mi-trigger--error' : '',
      this.disabled ? 'mi-trigger--disabled' : '',
    ]
      .filter(Boolean)
      .join(' ');

    const valueSummary = this.multiple
      ? multiSelected.length > 0
        ? multiSelected.map((o) => o.label).join(', ')
        : this.placeholder
      : selected
        ? selected.label
        : this.placeholder;

    return html`
      <div class="mi-field" @keydown=${this.handleKeyDown}>
        ${this.label ? html`<span id="mi-select-label" part="label" class="mi-label">${this.label}</span>` : null}

        <div
          part="base"
          class=${triggerClasses}
          @click=${(e: MouseEvent) => {
            const target = e.target as HTMLElement | null;
            if (target?.closest('.mi-chip-rm, .mi-clear-btn, .mi-combobox-btn')) return;
            this.toggleOpen();
          }}
        >
          <div class="mi-trigger-main">
            ${this.multiple && visibleChips.length > 0
              ? html`
                  ${visibleChips.map(
                    (opt) => html`
                      <span class="mi-chip">
                        <span class="mi-chip-label">${opt.label}</span>
                        ${!this.disabled
                          ? html`
                              <button
                                type="button"
                                class="mi-chip-rm"
                                aria-label=${`Remove ${opt.label}`}
                                @click=${(e: Event) => this.removeMultiValue(e, opt.value)}
                              >
                                ×
                              </button>
                            `
                          : null}
                      </span>
                    `
                  )}
                  ${hiddenCount > 0 ? html`<span class="mi-chip-more">+${hiddenCount} more</span>` : null}
                `
              : null}

            <button
              type="button"
              class="mi-combobox-btn"
              role="combobox"
              aria-labelledby=${this.label ? 'mi-select-label mi-select-value' : nothing}
              aria-label=${!this.label ? valueSummary : nothing}
              aria-expanded=${this.open ? 'true' : 'false'}
              aria-haspopup="listbox"
              aria-controls=${this.open ? (!this.loading && (list.length > 0 || this.canCreateCurrentQuery) ? 'mi-select-listbox' : 'mi-select-panel') : nothing}
              ?disabled=${this.disabled}
              @click=${this.toggleOpen}
            >
              <span
                id="mi-select-value"
                class=${hasValue ? 'mi-value' : 'mi-value mi-placeholder'}
                style=${this.multiple && multiSelected.length > 0 ? 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);' : nothing}
              >
                ${valueSummary}
              </span>
            </button>
          </div>

          <span class="mi-trigger-icons">
            ${this.clearable && hasValue && !this.disabled
              ? html`
                  <button
                    type="button"
                    class="mi-clear-btn"
                    aria-label="Clear selection"
                    @click=${this.handleClear}
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  </button>
                `
              : null}
            <svg
              class=${this.open ? 'mi-chevron mi-chevron--open' : 'mi-chevron'}
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </div>

        ${this.open
          ? html`
              <div id="mi-select-panel" part="panel" class="mi-panel">
                ${this.searchable || this.creatable
                  ? html`
                      <div class="mi-search-wrap">
                        <input
                          class="mi-search"
                          type="text"
                          aria-label="Filter options"
                          placeholder=${this.creatable ? 'Search or create...' : 'Search...'}
                          .value=${this.query}
                          @input=${(e: Event) => {
                            this.query = (e.target as HTMLInputElement).value;
                            this.activeIndex = this.filteredOptions.findIndex((o) => !o.disabled);
                            this.dispatchEvent(
                              new CustomEvent('mi-search', {
                                bubbles: true,
                                composed: true,
                                detail: { query: this.query },
                              })
                            );
                          }}
                        />
                      </div>
                    `
                  : null}

                ${this.multiple && this.selectAll && enabledFiltered.length > 0
                  ? html`
                      <div class="mi-select-all-row">
                        <span>${multiSelected.length} selected</span>
                        <button type="button" class="mi-select-all-btn" @click=${this.toggleSelectAll}>
                          ${allFilteredSelected ? 'Clear all' : 'Select all'}
                        </button>
                      </div>
                    `
                  : null}

                ${this.loading
                  ? html`<div class="mi-loading" role="status" aria-live="polite"><span class="mi-spin-dot" aria-hidden="true"></span><span>${this.loadingText}</span></div>`
                  : list.length === 0 && !this.canCreateCurrentQuery
                    ? html`<div class="mi-empty">${this.emptyText}</div>`
                    : html`
                        <div
                          id="mi-select-listbox"
                          class="mi-list"
                          role="listbox"
                          aria-multiselectable=${this.multiple ? 'true' : nothing}
                          aria-labelledby=${this.label ? 'mi-select-label' : nothing}
                          aria-label=${!this.label ? (this.placeholder || 'Options') : nothing}
                        >
                          ${list.map((opt, idx) => {
                            const isSelected = this.multiple
                              ? (this.values ?? []).includes(opt.value)
                              : opt.value === this.value;
                            const isHighlighted = idx === this.activeIndex;
                            const cls = [
                              'mi-option',
                              isSelected ? 'mi-option--selected' : '',
                              isHighlighted && !isSelected ? 'mi-option--highlighted' : '',
                            ]
                              .filter(Boolean)
                              .join(' ');

                            return html`
                              <button
                                part="option"
                                type="button"
                                role="option"
                                class=${cls}
                                aria-selected=${isSelected ? 'true' : 'false'}
                                ?disabled=${opt.disabled}
                                @mouseenter=${() => (this.activeIndex = idx)}
                                @click=${() => this.selectOption(opt)}
                              >
                                ${this.multiple
                                  ? html`
                                      <span class=${`mi-opt-check ${isSelected ? 'mi-opt-check--on' : ''}`} aria-hidden="true">
                                        ${isSelected
                                          ? html`<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`
                                          : null}
                                      </span>
                                    `
                                  : null}
                                <span class="mi-opt-main">
                                  <span class="mi-opt-label">${opt.label}</span>
                                  ${opt.description
                                    ? html`<span class="mi-opt-desc">${opt.description}</span>`
                                    : null}
                                </span>
                                <span class="mi-opt-right">
                                  ${opt.badge ? html`<span class="mi-badge">${opt.badge}</span>` : null}
                                  ${!this.multiple && isSelected
                                    ? html`
                                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                                          <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                      `
                                    : null}
                                </span>
                              </button>
                            `;
                          })}
                          ${this.canCreateCurrentQuery
                            ? html`
                                <button
                                  type="button"
                                  role="option"
                                  aria-selected="false"
                                  class=${`mi-create-btn ${this.activeIndex === list.length ? 'mi-create-btn--active' : ''}`}
                                  @mouseenter=${() => (this.activeIndex = list.length)}
                                  @click=${this.handleCreateOption}
                                >
                                  <span aria-hidden="true">+</span>
                                  <span>${this.createLabel} "${this.query.trim()}"</span>
                                </button>
                              `
                            : null}
                        </div>
                      `}
              </div>
            `
          : null}

        ${hasError
          ? html`<span class="mi-error" role="alert">${this.error}</span>`
          : this.hint
            ? html`<span class="mi-hint">${this.hint}</span>`
            : null}
      </div>
    `;
  }
}

export function defineMiSelect(tagName = 'mi-select'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiSelectElement);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-select': MiSelectElement;
  }
}
