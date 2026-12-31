import { LitElement, css, html, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { autoUpdateFloating, type MiFloatingPlacement } from '../internal/floating.js';
import { pushOverlay } from '../internal/overlay-stack.js';
import { defaultTrueBooleanConverter } from '../internal/converters.js';
import {
  addDaysIso,
  defineMiCalendar,
  formatHumanDate,
  formatIsoDate,
  parseIsoDate,
  todayIsoDate,
  type MiCalendarMode,
} from '../calendar/mi-calendar.js';

export interface MiDatePreset {
  label: string;
  value?: string;
  rangeStart?: string;
  rangeEnd?: string;
}

export interface MiDatePickerChangeDetail {
  value: string;
  rangeStart: string;
  rangeEnd: string;
}

function defaultPresets(mode: MiCalendarMode): MiDatePreset[] {
  const today = todayIsoDate();
  const now = new Date();
  const monthStart = formatIsoDate(now.getFullYear(), now.getMonth() + 1, 1);

  if (mode === 'range') {
    return [
      { label: 'Today', rangeStart: today, rangeEnd: today },
      { label: 'Last 7 days', rangeStart: addDaysIso(today, -6), rangeEnd: today },
      { label: 'Last 30 days', rangeStart: addDaysIso(today, -29), rangeEnd: today },
      { label: 'This month', rangeStart: monthStart, rangeEnd: today },
    ];
  }
  return [
    { label: 'Today', value: today },
    { label: 'Tomorrow', value: addDaysIso(today, 1) },
    { label: 'In 7 days', value: addDaysIso(today, 7) },
  ];
}

/**
 * Mimas UI Date Picker (`<mi-date-picker>`)
 *
 * Composes `<mi-calendar>` with Mimas's viewport-aware fixed floating engine (`floating.ts`)
 * and topmost `Escape` overlay stack (`overlay-stack.ts`), supporting single & range modes,
 * quick date presets, clearable trigger, Angular CVA, React controlled/uncontrolled, and Vue `v-model`.
 */
export class MiDatePickerElement extends LitElement {
  static override styles = css`
    :host {
      display: block;
      position: relative;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
    }

    .mi-field {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .mi-label {
      font-size: 0.8125rem;
      font-weight: 600;
      color: var(--mi-text, #0F172A);
    }

    .mi-req {
      color: var(--mi-danger, #DC2626);
      margin-left: 2px;
    }

    .mi-trigger-wrap {
      position: relative;
      display: flex;
      align-items: center;
    }

    .mi-trigger {
      width: 100%;
      min-height: 40px;
      padding: 0 36px 0 12px;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.875rem;
      text-align: left;
      cursor: pointer;
      box-sizing: border-box;
      transition: border-color 140ms ease, box-shadow 140ms ease;
    }

    .mi-trigger--clearable {
      padding-right: 60px;
    }

    .mi-trigger:hover:not(:disabled) {
      border-color: var(--mi-border-strong, #CBD5E1);
    }

    .mi-trigger:focus-visible,
    .mi-trigger--open {
      outline: none;
      border-color: var(--mi-primary, #7C3AED);
      box-shadow: 0 0 0 3px var(--mi-primary-glow, rgba(124, 58, 237, 0.2));
    }

    .mi-trigger--error {
      border-color: var(--mi-danger, #DC2626);
    }

    .mi-trigger:disabled {
      opacity: 0.55;
      cursor: not-allowed;
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-cal-icon {
      color: var(--mi-text-muted, #475569);
      flex-shrink: 0;
    }

    .mi-display {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .mi-display--placeholder {
      color: var(--mi-text-muted, #475569);
    }

    .mi-clear-btn {
      position: absolute;
      right: 30px;
      top: 50%;
      transform: translateY(-50%);
      width: 24px;
      height: 24px;
      border: none;
      border-radius: 6px;
      background: transparent;
      color: var(--mi-text-muted, #475569);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 0.95rem;
    }

    .mi-clear-btn:hover {
      background: var(--mi-surface-alt, #F1F5F9);
      color: var(--mi-text, #0F172A);
    }

    .mi-clear-btn:focus-visible,
    .mi-preset-btn:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-chevron {
      position: absolute;
      right: 10px;
      top: 50%;
      transform: translateY(-50%);
      color: var(--mi-text-muted, #475569);
      pointer-events: none;
    }

    .mi-hint {
      font-size: 0.75rem;
      color: var(--mi-text-muted, #475569);
    }

    .mi-error {
      font-size: 0.75rem;
      color: var(--mi-danger-text, #B91C1C);
      font-weight: 500;
    }

    .mi-popover {
      position: fixed;
      top: 0;
      left: 0;
      z-index: var(--mi-z-popover, 1300);
      max-width: calc(100vw - 16px);
      max-height: calc(100dvh - 24px);
      overflow: auto;
      padding: 12px;
      border-radius: var(--mi-radius-xl, 14px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      box-shadow: var(--mi-shadow-lg, 0 18px 44px rgba(15, 23, 42, 0.18));
      box-sizing: border-box;
      display: flex;
      gap: 12px;
      animation: mi-dp-in 140ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    @keyframes mi-dp-in {
      from { opacity: 0; transform: translateY(-4px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-popover { animation: none; }
    }

    .mi-presets {
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-width: 126px;
      padding-right: 12px;
      border-right: 1px solid var(--mi-border, #E2E8F0);
    }

    .mi-presets-title {
      font-size: 0.7rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--mi-text-muted, #475569);
      padding: 4px 8px;
    }

    .mi-preset-btn {
      border: none;
      border-radius: var(--mi-radius-md, 8px);
      background: transparent;
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.8125rem;
      font-weight: 500;
      text-align: left;
      padding: 7px 10px;
      cursor: pointer;
      white-space: nowrap;
      transition: background-color 110ms ease;
    }

    .mi-preset-btn:hover:not(:disabled) {
      background: var(--mi-surface-alt, #F1F5F9);
      color: var(--mi-primary-text, #6D28D9);
    }

    .mi-preset-btn:disabled {
      opacity: 0.42;
      cursor: not-allowed;
    }

    @media (max-width: 640px) {
      .mi-popover {
        flex-direction: column;
      }
      .mi-presets {
        flex-direction: row;
        flex-wrap: wrap;
        border-right: none;
        border-bottom: 1px solid var(--mi-border, #E2E8F0);
        padding-right: 0;
        padding-bottom: 10px;
      }
      .mi-presets-title {
        width: 100%;
      }
      .mi-preset-btn {
        background: var(--mi-surface, #F8FAFC);
        border: 1px solid var(--mi-border, #E2E8F0);
      }
    }

    @media (pointer: coarse) {
      .mi-trigger {
        min-height: 44px;
        font-size: 1rem;
      }
      .mi-clear-btn {
        width: 32px;
        height: 32px;
      }
    }
  `;

  @property({ type: String }) mode: MiCalendarMode = 'single';
  @property({ type: String }) value = '';
  @property({ type: String, attribute: 'range-start' }) rangeStart = '';
  @property({ type: String, attribute: 'range-end' }) rangeEnd = '';
  @property({ type: Number }) months: 1 | 2 = 1;
  @property({ type: String }) label = '';
  @property({ type: String }) placeholder = 'Select date';
  @property({ type: String }) hint = '';
  @property({ type: String }) error = '';
  @property({ type: String }) min = '';
  @property({ type: String }) max = '';
  @property({ attribute: false }) disabledDates: string[] = [];
  @property({ attribute: false }) presets: MiDatePreset[] = [];
  @property({ type: Boolean, attribute: 'show-presets' }) showPresets = false;
  @property({ type: Boolean }) clearable = false;
  @property({ type: Boolean }) disabled = false;
  @property({ type: Boolean }) required = false;
  @property({ type: Boolean, reflect: true }) open = false;
  @property({ type: String }) placement: MiFloatingPlacement = 'bottom-start';
  @property({ attribute: 'close-on-select', converter: defaultTrueBooleanConverter }) closeOnSelect = true;
  @property({ type: Number, attribute: 'week-starts-on' }) weekStartsOn: 0 | 1 = 0;
  @property({ type: String }) locale = 'en-US';

  @state() private readonly triggerId = `mi-dp-${Math.random().toString(36).slice(2, 8)}`;

  private cleanupFloating?: () => void;
  private releaseOverlay?: () => void;

  private readonly onOutsidePointerDown = (event: PointerEvent): void => {
    if (!this.open) return;
    if (!event.composedPath().includes(this)) {
      this.setOpen(false);
    }
  };

  override connectedCallback(): void {
    super.connectedCallback();
    defineMiCalendar();
    if (typeof document !== 'undefined') {
      document.addEventListener('pointerdown', this.onOutsidePointerDown, true);
    }
  }

  override disconnectedCallback(): void {
    if (typeof document !== 'undefined') {
      document.removeEventListener('pointerdown', this.onOutsidePointerDown, true);
    }
    this.cleanupFloating?.();
    this.cleanupFloating = undefined;
    this.releaseOverlay?.();
    this.releaseOverlay = undefined;
    super.disconnectedCallback();
  }

  override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('open')) {
      if (this.open) {
        this.releaseOverlay?.();
        this.releaseOverlay = pushOverlay(() => this.setOpen(false, true));
        void this.updateComplete.then(() => {
          if (!this.open || !this.isConnected) return;
          const anchor = this.shadowRoot?.querySelector<HTMLElement>('.mi-trigger');
          const panel = this.shadowRoot?.querySelector<HTMLElement>('.mi-popover');
          if (anchor && panel) {
            this.cleanupFloating?.();
            this.cleanupFloating = autoUpdateFloating(anchor, panel, {
              placement: this.placement,
              offset: 6,
            });
          }
        });
      } else {
        this.cleanupFloating?.();
        this.cleanupFloating = undefined;
        this.releaseOverlay?.();
        this.releaseOverlay = undefined;
      }
    }
  }

  public setOpen(next: boolean, restoreFocus = false): void {
    if (this.disabled && next) return;
    if (this.open === next) return;
    this.open = next;
    this.dispatchEvent(
      new CustomEvent('mi-open-change', {
        bubbles: false,
        composed: false,
        detail: { open: next },
      })
    );
    if (!next && restoreFocus) {
      void this.updateComplete.then(() => {
        if (!this.open && this.isConnected) {
          this.shadowRoot?.querySelector<HTMLButtonElement>('.mi-trigger')?.focus();
        }
      });
    }
  }

  private emitChange(): void {
    this.dispatchEvent(
      new CustomEvent<MiDatePickerChangeDetail>('mi-change', {
        bubbles: true,
        composed: true,
        detail: {
          value: this.value,
          rangeStart: this.rangeStart,
          rangeEnd: this.rangeEnd,
        },
      })
    );
  }

  private handleSingleSelect(e: CustomEvent<{ value: string }>): void {
    e.stopPropagation();
    this.value = e.detail.value;
    this.emitChange();
    if (this.closeOnSelect) this.setOpen(false, true);
  }

  private handleRangeSelect(e: CustomEvent<{ start: string; end: string }>): void {
    e.stopPropagation();
    this.rangeStart = e.detail.start;
    this.rangeEnd = e.detail.end;
    this.emitChange();
    if (this.closeOnSelect && this.rangeStart && this.rangeEnd) {
      this.setOpen(false, true);
    }
  }

  private isIsoBlocked(iso: string): boolean {
    if (!iso || !parseIsoDate(iso)) return true;
    const minClean = this.min?.trim();
    const maxClean = this.max?.trim();
    if (minClean && parseIsoDate(minClean) && iso < minClean) return true;
    if (maxClean && parseIsoDate(maxClean) && iso > maxClean) return true;
    return Array.isArray(this.disabledDates) && this.disabledDates.includes(iso);
  }

  private isPresetDisabled(preset: MiDatePreset): boolean {
    if (this.mode === 'range') {
      const start = preset.rangeStart ?? preset.value ?? '';
      const end = preset.rangeEnd ?? preset.value ?? '';
      return this.isIsoBlocked(start) || this.isIsoBlocked(end);
    }
    const single = preset.value ?? preset.rangeStart ?? '';
    return this.isIsoBlocked(single);
  }

  private applyPreset(preset: MiDatePreset): void {
    if (this.isPresetDisabled(preset)) return;
    if (this.mode === 'range') {
      this.rangeStart = preset.rangeStart ?? preset.value ?? '';
      this.rangeEnd = preset.rangeEnd ?? preset.value ?? '';
    } else {
      this.value = preset.value ?? preset.rangeStart ?? '';
    }
    this.emitChange();
    if (this.closeOnSelect) this.setOpen(false, true);
  }

  private handleClear(): void {
    this.value = '';
    this.rangeStart = '';
    this.rangeEnd = '';
    this.emitChange();
    this.dispatchEvent(new CustomEvent('mi-clear', { bubbles: true, composed: true }));
  }

  private get displayText(): string {
    if (this.mode === 'range') {
      if (this.rangeStart && this.rangeEnd) {
        return `${formatHumanDate(this.rangeStart, this.locale)} – ${formatHumanDate(this.rangeEnd, this.locale)}`;
      }
      if (this.rangeStart) {
        return `${formatHumanDate(this.rangeStart, this.locale)} – ...`;
      }
      return '';
    }
    return this.value ? formatHumanDate(this.value, this.locale) : '';
  }

  override render() {
    const text = this.displayText;
    const hasValue = Boolean(text);
    const activePresets = this.presets.length > 0 ? this.presets : this.showPresets ? defaultPresets(this.mode) : [];
    const panelId = `${this.triggerId}-panel`;

    return html`
      <div part="base" class="mi-field">
        ${this.label
          ? html`
              <label class="mi-label" for=${this.triggerId}>
                ${this.label}${this.required ? html`<span class="mi-req" aria-hidden="true">*</span>` : nothing}
              </label>
            `
          : nothing}

        <div class="mi-trigger-wrap">
          <button
            id=${this.triggerId}
            part="trigger"
            type="button"
            class=${`mi-trigger ${this.open ? 'mi-trigger--open' : ''} ${this.error ? 'mi-trigger--error' : ''} ${this.clearable && hasValue ? 'mi-trigger--clearable' : ''}`}
            ?disabled=${this.disabled}
            aria-haspopup="dialog"
            aria-expanded=${this.open ? 'true' : 'false'}
            aria-controls=${this.open ? panelId : nothing}
            aria-label=${!this.label ? this.placeholder : nothing}
            @click=${() => this.setOpen(!this.open)}
          >
            <svg class="mi-cal-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
            <span class=${`mi-display ${hasValue ? '' : 'mi-display--placeholder'}`}>
              ${hasValue ? text : this.placeholder}
            </span>
          </button>

          ${this.clearable && hasValue && !this.disabled
            ? html`
                <button
                  type="button"
                  class="mi-clear-btn"
                  aria-label="Clear selected date"
                  @click=${() => this.handleClear()}
                >
                  ×
                </button>
              `
            : nothing}

          <svg class="mi-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>

        ${this.error
          ? html`<span class="mi-error" role="alert">${this.error}</span>`
          : this.hint
            ? html`<span class="mi-hint">${this.hint}</span>`
            : nothing}

        ${this.open
          ? html`
              <div id=${panelId} part="panel" class="mi-popover" role="dialog" aria-label=${this.label || 'Date picker'}>
                ${activePresets.length > 0
                  ? html`
                      <div class="mi-presets">
                        <div class="mi-presets-title">${this.mode === 'range' ? 'Quick Range' : 'Quick Select'}</div>
                        ${activePresets.map((p) => {
                          const presetDisabled = this.isPresetDisabled(p);
                          return html`
                            <button
                              type="button"
                              class="mi-preset-btn"
                              ?disabled=${presetDisabled}
                              @click=${() => this.applyPreset(p)}
                            >
                              ${p.label}
                            </button>
                          `;
                        })}
                      </div>
                    `
                  : nothing}
                <mi-calendar
                  borderless
                  .mode=${this.mode}
                  .value=${this.value}
                  .rangeStart=${this.rangeStart}
                  .rangeEnd=${this.rangeEnd}
                  .months=${this.months}
                  .min=${this.min}
                  .max=${this.max}
                  .disabledDates=${this.disabledDates}
                  .weekStartsOn=${this.weekStartsOn}
                  .locale=${this.locale}
                  @mi-change=${(e: CustomEvent<{ value: string }>) => this.handleSingleSelect(e)}
                  @mi-range-change=${(e: CustomEvent<{ start: string; end: string }>) => this.handleRangeSelect(e)}
                ></mi-calendar>
              </div>
            `
          : nothing}
      </div>
    `;
  }
}

export function defineMiDatePicker(tagName = 'mi-date-picker'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiDatePickerElement);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mi-date-picker': MiDatePickerElement;
  }
}
