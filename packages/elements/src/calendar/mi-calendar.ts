import { LitElement, css, html, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';

export type MiCalendarMode = 'single' | 'range';

export interface MiCalendarChangeDetail {
  value: string;
}

export interface MiCalendarRangeChangeDetail {
  start: string;
  end: string;
}

const ISO_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

export function parseIsoDate(iso: string | undefined | null): { year: number; month: number; day: number } | null {
  if (!iso || typeof iso !== 'string') return null;
  const match = ISO_RE.exec(iso.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  const probe = new Date(year, month - 1, day);
  if (probe.getFullYear() !== year || probe.getMonth() !== month - 1 || probe.getDate() !== day) {
    return null;
  }
  return { year, month, day };
}

export function formatIsoDate(year: number, month: number, day: number): string {
  const y = String(year).padStart(4, '0');
  const m = String(month).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function todayIsoDate(): string {
  const now = new Date();
  return formatIsoDate(now.getFullYear(), now.getMonth() + 1, now.getDate());
}

export function addDaysIso(iso: string, delta: number): string {
  const p = parseIsoDate(iso);
  if (!p) return todayIsoDate();
  const d = new Date(p.year, p.month - 1, p.day + delta);
  return formatIsoDate(d.getFullYear(), d.getMonth() + 1, d.getDate());
}

export function addMonthsYm(year: number, month: number, delta: number): { year: number; month: number } {
  const d = new Date(year, month - 1 + delta, 1);
  return { year: d.getFullYear(), month: d.getMonth() + 1 };
}

export function formatHumanDate(iso: string, locale = 'en-US'): string {
  const p = parseIsoDate(iso);
  if (!p) return '';
  try {
    return new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric', year: 'numeric' }).format(
      new Date(p.year, p.month - 1, p.day)
    );
  } catch {
    return iso;
  }
}

/**
 * Mimas UI Calendar (`<mi-calendar>`)
 *
 * Zero-dependency local ISO `'YYYY-MM-DD'` calendar supporting:
 * - Single & Range date selection with live range hover preview
 * - Single or Dual-month view (`months={2}` auto-collapses to 1 month at `<= 640px`)
 * - Month & Year jump selectors, `min` / `max` bounds, `disabledDates`
 * - Full WAI-ARIA `grid` keyboard navigation (Arrow keys, Home/End, PageUp/PageDown)
 */
export class MiCalendarElement extends LitElement {
  static override styles = css`
    :host {
      display: inline-block;
      max-width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
    }

    .mi-cal {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 14px;
      border-radius: var(--mi-radius-lg, 12px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      box-shadow: var(--mi-shadow-sm, 0 1px 3px rgba(15, 23, 42, 0.06));
      box-sizing: border-box;
      user-select: none;
    }

    :host([borderless]) .mi-cal {
      border: none;
      box-shadow: none;
      padding: 4px;
      background: transparent;
    }

    .mi-cal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .mi-nav-btn {
      width: 32px;
      height: 32px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FAFC);
      color: var(--mi-text, #0F172A);
      cursor: pointer;
      flex-shrink: 0;
      transition: border-color 120ms ease, background-color 120ms ease;
    }

    .mi-nav-btn:hover {
      border-color: var(--mi-primary, #7C3AED);
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-nav-btn:focus-visible,
    .mi-select-jump:focus-visible,
    .mi-day:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-jump-group {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
      justify-content: center;
    }

    .mi-select-jump {
      height: 32px;
      padding: 0 8px;
      border-radius: var(--mi-radius-sm, 6px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FAFC);
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.82rem;
      font-weight: 600;
      cursor: pointer;
    }

    .mi-months {
      display: flex;
      gap: 18px;
    }

    .mi-month {
      display: flex;
      flex-direction: column;
      gap: 6px;
      min-width: 244px;
    }

    .mi-month-title {
      font-size: 0.82rem;
      font-weight: 700;
      text-align: center;
      color: var(--mi-text, #0F172A);
      margin-bottom: 2px;
    }

    .mi-grid {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .mi-row {
      display: grid;
      grid-template-columns: repeat(7, minmax(32px, 1fr));
      gap: 2px;
    }

    .mi-weekday {
      height: 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.72rem;
      font-weight: 600;
      color: var(--mi-text-muted, #475569);
    }

    .mi-day {
      position: relative;
      height: 34px;
      min-width: 34px;
      border: none;
      border-radius: var(--mi-radius-md, 8px);
      background: transparent;
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.82rem;
      font-weight: 500;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      transition: background-color 110ms ease, color 110ms ease;
    }

    .mi-day:hover:not(:disabled):not(.mi-day--selected) {
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-day--outside {
      color: var(--mi-text-muted, #475569);
      font-weight: 400;
    }

    .mi-day--today:not(.mi-day--selected) {
      box-shadow: inset 0 0 0 1.5px var(--mi-primary, #7C3AED);
      font-weight: 700;
      color: var(--mi-primary-text, #6D28D9);
    }

    .mi-day--in-range {
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #5B21B6);
      border-radius: 4px;
    }

    .mi-day--selected {
      background: var(--mi-primary, #7C3AED);
      color: var(--mi-primary-fg, #FFFFFF);
      font-weight: 700;
    }

    .mi-day--range-start {
      border-radius: var(--mi-radius-md, 8px) 4px 4px var(--mi-radius-md, 8px);
    }

    .mi-day--range-end {
      border-radius: 4px var(--mi-radius-md, 8px) var(--mi-radius-md, 8px) 4px;
    }

    .mi-day--range-start.mi-day--range-end {
      border-radius: var(--mi-radius-md, 8px);
    }

    .mi-day:disabled {
      opacity: 0.32;
      cursor: not-allowed;
      text-decoration: line-through;
    }

    .mi-sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    @media (max-width: 640px) {
      .mi-month--secondary {
        display: none;
      }
      .mi-month {
        min-width: 0;
        width: 100%;
      }
      .mi-row {
        grid-template-columns: repeat(7, minmax(0, 1fr));
      }
      .mi-day {
        min-width: 0;
        width: 100%;
      }
    }

    @media (pointer: coarse) {
      .mi-nav-btn {
        width: 40px;
        height: 40px;
      }
      .mi-select-jump {
        min-height: 40px;
        font-size: 1rem;
      }
      .mi-day {
        height: 40px;
        min-width: 36px;
      }
    }
  `;

  @property({ type: String }) mode: MiCalendarMode = 'single';
  @property({ type: String }) value = '';
  @property({ type: String, attribute: 'range-start' }) rangeStart = '';
  @property({ type: String, attribute: 'range-end' }) rangeEnd = '';
  @property({ type: Number }) months: 1 | 2 = 1;
  @property({ type: String }) min = '';
  @property({ type: String }) max = '';
  @property({ attribute: false }) disabledDates: string[] = [];
  @property({ type: Number, attribute: 'week-starts-on' }) weekStartsOn: 0 | 1 = 0;
  @property({ type: String }) locale = 'en-US';
  @property({ type: Boolean, reflect: true }) borderless = false;

  @state() private viewYear = new Date().getFullYear();
  @state() private viewMonth = new Date().getMonth() + 1;
  @state() private focusedDate = todayIsoDate();
  @state() private hoverDate = '';

  private viewInitialized = false;

  private isDualMonthVisible(): boolean {
    if (this.months !== 2) return false;
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      return !window.matchMedia('(max-width: 640px)').matches;
    }
    return true;
  }

  private isYmVisible(year: number, month: number): boolean {
    const firstKey = this.viewYear * 12 + this.viewMonth;
    const targetKey = year * 12 + month;
    if (targetKey === firstKey) return true;
    if (this.isDualMonthVisible()) {
      const secondYm = addMonthsYm(this.viewYear, this.viewMonth, 1);
      return targetKey === secondYm.year * 12 + secondYm.month;
    }
    return false;
  }

  override willUpdate(changed: Map<PropertyKey, unknown>): void {
    if (!this.viewInitialized) {
      this.viewInitialized = true;
      const seed = parseIsoDate(this.mode === 'range' ? this.rangeStart : this.value) ?? parseIsoDate(todayIsoDate())!;
      this.viewYear = seed.year;
      this.viewMonth = seed.month;
      this.focusedDate = formatIsoDate(seed.year, seed.month, seed.day);
    } else if (changed.has('value') && this.mode === 'single') {
      const p = parseIsoDate(this.value);
      if (p) {
        if (!this.isYmVisible(p.year, p.month)) {
          this.viewYear = p.year;
          this.viewMonth = p.month;
        }
        this.focusedDate = this.value;
      }
    } else if (changed.has('rangeStart') && this.mode === 'range') {
      const p = parseIsoDate(this.rangeStart);
      if (p) {
        if (!this.isYmVisible(p.year, p.month)) {
          this.viewYear = p.year;
          this.viewMonth = p.month;
        }
        this.focusedDate = this.rangeStart;
      }
    }
  }

  private get disabledSet(): Set<string> {
    return new Set(Array.isArray(this.disabledDates) ? this.disabledDates : []);
  }

  private isDateDisabled(iso: string): boolean {
    const minClean = this.min?.trim();
    const maxClean = this.max?.trim();
    if (minClean && parseIsoDate(minClean) && iso < minClean) return true;
    if (maxClean && parseIsoDate(maxClean) && iso > maxClean) return true;
    return this.disabledSet.has(iso);
  }

  private getMonthNames(): string[] {
    const out: string[] = [];
    for (let m = 0; m < 12; m++) {
      try {
        out.push(new Intl.DateTimeFormat(this.locale, { month: 'long' }).format(new Date(2026, m, 1)));
      } catch {
        out.push(String(m + 1));
      }
    }
    return out;
  }

  private getWeekdayLabels(): string[] {
    // 2026-01-04 is Sunday
    const labels: string[] = [];
    for (let i = 0; i < 7; i++) {
      const dayOffset = (i + (this.weekStartsOn === 1 ? 1 : 0)) % 7;
      try {
        labels.push(new Intl.DateTimeFormat(this.locale, { weekday: 'short' }).format(new Date(2026, 0, 4 + dayOffset)).slice(0, 2));
      } catch {
        labels.push(['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'][dayOffset]);
      }
    }
    return labels;
  }

  private buildMonthCells(year: number, month: number): Array<{ iso: string; day: number; outside: boolean }> {
    const firstWeekday = new Date(year, month - 1, 1).getDay();
    const startOffset = this.weekStartsOn === 1 ? (firstWeekday + 6) % 7 : firstWeekday;
    const daysInMonth = new Date(year, month, 0).getDate();
    const prevYm = addMonthsYm(year, month, -1);
    const daysInPrev = new Date(prevYm.year, prevYm.month, 0).getDate();
    const nextYm = addMonthsYm(year, month, 1);

    const cells: Array<{ iso: string; day: number; outside: boolean }> = [];
    for (let i = startOffset - 1; i >= 0; i--) {
      const d = daysInPrev - i;
      cells.push({ iso: formatIsoDate(prevYm.year, prevYm.month, d), day: d, outside: true });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({ iso: formatIsoDate(year, month, d), day: d, outside: false });
    }
    let nextDay = 1;
    while (cells.length % 7 !== 0) {
      cells.push({ iso: formatIsoDate(nextYm.year, nextYm.month, nextDay), day: nextDay, outside: true });
      nextDay++;
    }
    return cells;
  }

  private stepMonth(delta: number): void {
    const next = addMonthsYm(this.viewYear, this.viewMonth, delta);
    this.viewYear = next.year;
    this.viewMonth = next.month;
    this.focusedDate = formatIsoDate(next.year, next.month, 1);
  }

  private selectDate(iso: string): void {
    if (this.isDateDisabled(iso)) return;
    this.focusedDate = iso;

    if (this.mode === 'range') {
      if (!this.rangeStart || (this.rangeStart && this.rangeEnd)) {
        this.rangeStart = iso;
        this.rangeEnd = '';
      } else {
        if (iso < this.rangeStart) {
          this.rangeEnd = this.rangeStart;
          this.rangeStart = iso;
        } else {
          this.rangeEnd = iso;
        }
      }
      this.hoverDate = '';
      this.dispatchEvent(
        new CustomEvent<MiCalendarRangeChangeDetail>('mi-range-change', {
          bubbles: true,
          composed: true,
          detail: { start: this.rangeStart, end: this.rangeEnd },
        })
      );
      return;
    }

    this.value = iso;
    this.dispatchEvent(
      new CustomEvent<MiCalendarChangeDetail>('mi-change', {
        bubbles: true,
        composed: true,
        detail: { value: iso },
      })
    );
  }

  private moveFocusTo(targetIso: string): void {
    const p = parseIsoDate(targetIso);
    if (!p) return;
    this.focusedDate = targetIso;

    if (!this.isYmVisible(p.year, p.month)) {
      this.viewYear = p.year;
      this.viewMonth = p.month;
    }

    void this.updateComplete.then(() => {
      if (!this.isConnected) return;
      const target =
        this.shadowRoot?.querySelector<HTMLButtonElement>(`button[data-iso="${targetIso}"]:not(.mi-day--outside)`) ??
        this.shadowRoot?.querySelector<HTMLButtonElement>(`button[data-iso="${targetIso}"]`);
      target?.focus();
    });
  }

  private handleGridKeyDown = (event: KeyboardEvent, iso: string): void => {
    let target = '';
    if (event.key === 'ArrowRight') target = addDaysIso(iso, 1);
    else if (event.key === 'ArrowLeft') target = addDaysIso(iso, -1);
    else if (event.key === 'ArrowDown') target = addDaysIso(iso, 7);
    else if (event.key === 'ArrowUp') target = addDaysIso(iso, -7);
    else if (event.key === 'PageDown') {
      const p = parseIsoDate(iso)!;
      const next = addMonthsYm(p.year, p.month, 1);
      const maxD = new Date(next.year, next.month, 0).getDate();
      target = formatIsoDate(next.year, next.month, Math.min(p.day, maxD));
    } else if (event.key === 'PageUp') {
      const p = parseIsoDate(iso)!;
      const prev = addMonthsYm(p.year, p.month, -1);
      const maxD = new Date(prev.year, prev.month, 0).getDate();
      target = formatIsoDate(prev.year, prev.month, Math.min(p.day, maxD));
    } else if (event.key === 'Home') {
      const p = parseIsoDate(iso)!;
      const wd = new Date(p.year, p.month - 1, p.day).getDay();
      const offset = this.weekStartsOn === 1 ? (wd + 6) % 7 : wd;
      target = addDaysIso(iso, -offset);
    } else if (event.key === 'End') {
      const p = parseIsoDate(iso)!;
      const wd = new Date(p.year, p.month - 1, p.day).getDay();
      const offset = this.weekStartsOn === 1 ? (wd + 6) % 7 : wd;
      target = addDaysIso(iso, 6 - offset);
    }

    if (target) {
      event.preventDefault();
      this.moveFocusTo(target);
    }
  };

  private renderMonth(year: number, month: number, secondary: boolean) {
    const weekdays = this.getWeekdayLabels();
    const cells = this.buildMonthCells(year, month);
    const today = todayIsoDate();
    const monthNames = this.getMonthNames();
    const monthLabel = `${monthNames[month - 1]} ${year}`;

    // Resolve effective range endpoints (including hover preview)
    let effStart = this.rangeStart;
    let effEnd = this.rangeEnd;
    if (this.mode === 'range' && this.rangeStart && !this.rangeEnd && this.hoverDate) {
      if (this.hoverDate < this.rangeStart) {
        effStart = this.hoverDate;
        effEnd = this.rangeStart;
      } else {
        effEnd = this.hoverDate;
      }
    }

    const focusCandidate = cells.some((c) => !c.outside && c.iso === this.focusedDate)
      ? this.focusedDate
      : cells.find((c) => !c.outside)?.iso ?? '';

    const weeks: Array<Array<{ iso: string; day: number; outside: boolean }>> = [];
    for (let i = 0; i < cells.length; i += 7) {
      weeks.push(cells.slice(i, i + 7));
    }

    return html`
      <div class=${`mi-month ${secondary ? 'mi-month--secondary' : ''}`}>
        ${this.months === 2 ? html`<div class="mi-month-title">${monthLabel}</div>` : nothing}
        <div class="mi-grid" role="grid" aria-label=${monthLabel}>
          <div class="mi-row" role="row">
            ${weekdays.map((w) => html`<div class="mi-weekday" role="columnheader" aria-label=${w}>${w}</div>`)}
          </div>
          ${weeks.map(
            (week) => html`
              <div class="mi-row" role="row">
                ${week.map((cell) => {
                  const disabled = this.isDateDisabled(cell.iso);
                  const isToday = cell.iso === today;
                  const isSingleSel = this.mode === 'single' && !cell.outside && cell.iso === this.value;
                  const isRangeStart = this.mode === 'range' && !cell.outside && Boolean(effStart) && cell.iso === effStart;
                  const isRangeEnd = this.mode === 'range' && !cell.outside && Boolean(effEnd) && cell.iso === effEnd;
                  const isSelected = isSingleSel || isRangeStart || isRangeEnd;
                  const inRange =
                    this.mode === 'range' &&
                    !cell.outside &&
                    Boolean(effStart) &&
                    Boolean(effEnd) &&
                    cell.iso > effStart &&
                    cell.iso < effEnd;
                  const isTabStop = !secondary && !cell.outside && cell.iso === focusCandidate;

                  const cls = [
                    'mi-day',
                    cell.outside ? 'mi-day--outside' : '',
                    isToday ? 'mi-day--today' : '',
                    inRange ? 'mi-day--in-range' : '',
                    isSelected ? 'mi-day--selected' : '',
                    isRangeStart ? 'mi-day--range-start' : '',
                    isRangeEnd ? 'mi-day--range-end' : '',
                  ]
                    .filter(Boolean)
                    .join(' ');

                  return html`
                    <div role="gridcell" aria-selected=${isSelected ? 'true' : 'false'}>
                      <button
                        type="button"
                        class=${cls}
                        data-iso=${cell.iso}
                        tabindex=${isTabStop ? '0' : '-1'}
                        aria-label=${formatHumanDate(cell.iso, this.locale)}
                        aria-pressed=${isSelected ? 'true' : 'false'}
                        aria-current=${isToday ? 'date' : nothing}
                        ?disabled=${disabled}
                        @mouseenter=${() => {
                          if (this.mode === 'range' && this.rangeStart && !this.rangeEnd && !disabled) {
                            this.hoverDate = cell.iso;
                          }
                        }}
                        @keydown=${(e: KeyboardEvent) => this.handleGridKeyDown(e, cell.iso)}
                        @click=${() => this.selectDate(cell.iso)}
                      >
                        ${cell.day}
                      </button>
                    </div>
                  `;
                })}
              </div>
            `
          )}
        </div>
      </div>
    `;
  }

  override render() {
    const monthNames = this.getMonthNames();
    const minYear = parseIsoDate(this.min)?.year ?? this.viewYear - 50;
    const maxYear = parseIsoDate(this.max)?.year ?? this.viewYear + 20;
    const startYear = Math.min(minYear, this.viewYear - 5);
    const endYear = Math.max(maxYear, this.viewYear + 5);
    const years: number[] = [];
    for (let y = startYear; y <= endYear; y++) years.push(y);

    const nextYm = addMonthsYm(this.viewYear, this.viewMonth, 1);

    return html`
      <div part="base" class="mi-cal" @mouseleave=${() => (this.hoverDate = '')}>
        <div class="mi-cal-header">
          <button
            type="button"
            class="mi-nav-btn"
            aria-label="Previous month"
            @click=${() => this.stepMonth(-1)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          <div class="mi-jump-group">
            <select
              class="mi-select-jump"
              aria-label="Select month"
              .value=${String(this.viewMonth)}
              @change=${(e: Event) => {
                this.viewMonth = Number((e.target as HTMLSelectElement).value);
                this.focusedDate = formatIsoDate(this.viewYear, this.viewMonth, 1);
              }}
            >
              ${monthNames.map(
                (name, idx) => html`<option value=${String(idx + 1)} ?selected=${idx + 1 === this.viewMonth}>${name}</option>`
              )}
            </select>
            <select
              class="mi-select-jump"
              aria-label="Select year"
              .value=${String(this.viewYear)}
              @change=${(e: Event) => {
                this.viewYear = Number((e.target as HTMLSelectElement).value);
                this.focusedDate = formatIsoDate(this.viewYear, this.viewMonth, 1);
              }}
            >
              ${years.map((y) => html`<option value=${String(y)} ?selected=${y === this.viewYear}>${y}</option>`)}
            </select>
          </div>

          <button
            type="button"
            class="mi-nav-btn"
            aria-label="Next month"
            @click=${() => this.stepMonth(1)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>

        <span class="mi-sr-only" aria-live="polite">${monthNames[this.viewMonth - 1]} ${this.viewYear}</span>

        <div class="mi-months">
          ${this.renderMonth(this.viewYear, this.viewMonth, false)}
          ${this.months === 2 ? this.renderMonth(nextYm.year, nextYm.month, true) : nothing}
        </div>
      </div>
    `;
  }
}

export function defineMiCalendar(tagName = 'mi-calendar'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiCalendarElement);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mi-calendar': MiCalendarElement;
  }
}
