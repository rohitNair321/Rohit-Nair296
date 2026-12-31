import { LitElement, css, html, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { defaultTrueBooleanConverter } from '../internal/converters.js';

export interface MiQuestionOption {
  id: string;
  label: string;
  description?: string;
  keyHint?: string;
}

export interface MiQuestionChangeDetail {
  selectedIds: string[];
  customText: string;
}

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

/**
 * Mimas UI Interactive Question Card (`<mi-question-card>`)
 *
 * AI clarification & onboarding multiple-choice card (`A–D` options + optional custom
 * `"Something else..."` input) with scoped keyboard shortcuts (bypassed while typing in
 * the custom input), single/multi selection, `Skip` and `Next ⌘↵` actions.
 */
export class MiQuestionCardElement extends LitElement {
  static override styles = css`
    :host {
      display: block;
      min-width: 0;
      max-width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
    }

    .mi-qcard {
      border-radius: var(--mi-radius-xl, 16px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      box-shadow: var(--mi-shadow-md, 0 8px 24px rgba(15, 23, 42, 0.08));
      padding: 18px;
      display: flex;
      flex-direction: column;
      gap: 14px;
      box-sizing: border-box;
    }

    .mi-head {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .mi-step-pill {
      align-self: flex-start;
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.7rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      padding: 2px 8px;
      border-radius: 999px;
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #6D28D9);
      margin-bottom: 4px;
    }

    .mi-question {
      margin: 0;
      font-size: 1rem;
      font-weight: 700;
      color: var(--mi-text, #0F172A);
      line-height: 1.4;
    }

    .mi-desc {
      margin: 0;
      font-size: 0.82rem;
      color: var(--mi-text-muted, #475569);
      line-height: 1.45;
    }

    .mi-options {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .mi-opt {
      width: 100%;
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 11px 12px;
      border-radius: var(--mi-radius-md, 10px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FAFC);
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      text-align: left;
      cursor: pointer;
      box-sizing: border-box;
      transition: border-color 130ms ease, background-color 130ms ease, box-shadow 130ms ease;
    }

    .mi-opt:hover {
      border-color: var(--mi-primary, #7C3AED);
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-opt--selected {
      border-color: var(--mi-primary, #7C3AED);
      background: var(--mi-primary-soft, #EDE9FE);
      box-shadow: 0 0 0 1px var(--mi-primary, #7C3AED);
    }

    .mi-opt:focus-visible,
    .mi-btn:focus-visible,
    .mi-custom-input:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-key {
      width: 24px;
      height: 24px;
      border-radius: 6px;
      border: 1px solid var(--mi-border-strong, #CBD5E1);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text-secondary, #334155);
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.72rem;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .mi-opt--selected .mi-key {
      border-color: var(--mi-primary, #7C3AED);
      background: var(--mi-primary, #7C3AED);
      color: var(--mi-primary-fg, #FFFFFF);
    }

    .mi-opt-body {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
      flex: 1;
    }

    .mi-opt-label {
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--mi-text, #0F172A);
    }

    .mi-opt-desc {
      font-size: 0.78rem;
      color: var(--mi-text-muted, #475569);
    }

    .mi-custom-wrap {
      margin-top: 2px;
      padding: 10px 12px;
      border-radius: var(--mi-radius-md, 10px);
      border: 1px solid var(--mi-primary, #7C3AED);
      background: var(--mi-background, #FFFFFF);
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .mi-custom-label {
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--mi-text-muted, #475569);
    }

    .mi-custom-input {
      width: 100%;
      box-sizing: border-box;
      min-height: 38px;
      padding: 8px 10px;
      border-radius: var(--mi-radius-sm, 6px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FAFC);
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.875rem;
    }

    @media (max-width: 640px) {
      .mi-custom-input { font-size: 1rem; }
    }

    .mi-foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
      padding-top: 4px;
    }

    .mi-foot-hint {
      font-size: 0.74rem;
      color: var(--mi-text-muted, #475569);
    }

    .mi-foot-actions {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      margin-left: auto;
    }

    .mi-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-height: 36px;
      padding: 0 14px;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FAFC);
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.84rem;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 120ms ease, border-color 120ms ease;
    }

    .mi-btn:hover:not(:disabled) {
      background: var(--mi-surface-alt, #F1F5F9);
      border-color: var(--mi-border-strong, #CBD5E1);
    }

    .mi-btn--primary {
      border-color: var(--mi-primary, #7C3AED);
      background: var(--mi-primary, #7C3AED);
      color: var(--mi-primary-fg, #FFFFFF);
    }

    .mi-btn--primary:hover:not(:disabled) {
      background: var(--mi-primary-hover, #6D28D9);
      border-color: var(--mi-primary-hover, #6D28D9);
    }

    .mi-btn:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    .mi-kbd {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.7rem;
      padding: 1px 5px;
      border-radius: 4px;
      background: rgba(255, 255, 255, 0.2);
    }

    @media (pointer: coarse) {
      .mi-opt,
      .mi-btn {
        min-height: 44px;
      }
    }
  `;

  @property({ type: String }) question = '';
  @property({ type: String }) description = '';
  @property({ type: String, attribute: 'step-label' }) stepLabel = '';
  @property({ attribute: false }) options: MiQuestionOption[] = [];
  @property({ attribute: false }) selectedIds: string[] = [];
  @property({ type: Boolean }) multiple = false;
  @property({ attribute: 'allow-custom', converter: defaultTrueBooleanConverter }) allowCustom = true;
  @property({ type: String, attribute: 'custom-label' }) customLabel = 'Something else...';
  @property({ type: String, attribute: 'custom-placeholder' }) customPlaceholder = 'Describe your preference...';
  @property({ type: String, attribute: 'submit-label' }) submitLabel = 'Continue';
  @property({ type: String, attribute: 'skip-label' }) skipLabel = 'Skip';
  @property({ attribute: 'show-skip', converter: defaultTrueBooleanConverter }) showSkip = true;
  @property({ type: String, attribute: 'custom-text' }) customText = '';

  @state() private customSelected = false;

  private readonly customId = `mi-qcustom-${Math.random().toString(36).slice(2, 8)}`;

  override willUpdate(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('selectedIds')) {
      const ids = Array.isArray(this.selectedIds) ? this.selectedIds : [];
      this.customSelected = ids.includes('__custom__');
    }
  }

  private toggleOption(id: string): void {
    const current = Array.isArray(this.selectedIds) ? this.selectedIds : [];
    let next: string[];
    if (this.multiple) {
      next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
    } else {
      this.customSelected = false;
      next = [id];
    }
    this.selectedIds = next;
    this.emitChange();
  }

  private toggleCustom(): void {
    const current = Array.isArray(this.selectedIds) ? this.selectedIds : [];
    if (this.multiple) {
      const nextSelected = !this.customSelected;
      this.customSelected = nextSelected;
      this.selectedIds = nextSelected
        ? [...current.filter((x) => x !== '__custom__'), '__custom__']
        : current.filter((x) => x !== '__custom__');
    } else {
      this.customSelected = true;
      this.selectedIds = ['__custom__'];
    }
    this.emitChange();
    if (this.customSelected) {
      void this.updateComplete.then(() => {
        if (!this.isConnected) return;
        this.shadowRoot?.querySelector<HTMLInputElement>('.mi-custom-input')?.focus();
      });
    }
  }

  private emitChange(): void {
    const ids = this.customSelected ? [...this.selectedIds.filter((x) => x !== '__custom__'), '__custom__'] : this.selectedIds.filter((x) => x !== '__custom__');
    this.dispatchEvent(
      new CustomEvent<MiQuestionChangeDetail>('mi-change', {
        bubbles: true,
        composed: true,
        detail: { selectedIds: ids, customText: this.customSelected ? this.customText : '' },
      })
    );
  }

  private get canSubmit(): boolean {
    const hasOption = this.selectedIds.filter((x) => x !== '__custom__').length > 0;
    const hasCustom = this.customSelected && this.customText.trim().length > 0;
    return hasOption || hasCustom;
  }

  private handleSubmit(): void {
    if (!this.canSubmit) return;
    const ids = this.customSelected
      ? [...this.selectedIds.filter((x) => x !== '__custom__'), '__custom__']
      : this.selectedIds.filter((x) => x !== '__custom__');
    this.dispatchEvent(
      new CustomEvent<MiQuestionChangeDetail>('mi-submit', {
        bubbles: true,
        composed: true,
        detail: { selectedIds: ids, customText: this.customSelected ? this.customText.trim() : '' },
      })
    );
  }

  private handleSkip(): void {
    this.dispatchEvent(new CustomEvent('mi-skip', { bubbles: true, composed: true }));
  }

  private handleCardKeyDown = (event: KeyboardEvent): void => {
    if (event.isComposing || event.keyCode === 229) return;
    const activeTag = this.shadowRoot?.activeElement?.tagName;
    const isTyping = activeTag === 'INPUT' || activeTag === 'TEXTAREA';

    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
      event.preventDefault();
      this.handleSubmit();
      return;
    }

    if (isTyping || event.metaKey || event.ctrlKey || event.altKey) return;

    const upper = event.key.toUpperCase();
    const list = Array.isArray(this.options) ? this.options : [];
    const idx = list.findIndex((o, i) => (o.keyHint ?? LETTERS[i])?.toUpperCase() === upper);
    if (idx >= 0) {
      event.preventDefault();
      this.toggleOption(list[idx].id);
      return;
    }

    if (this.allowCustom && upper === LETTERS[list.length]) {
      event.preventDefault();
      this.toggleCustom();
    }
  };

  override render() {
    const list = Array.isArray(this.options) ? this.options : [];
    const customLetter = LETTERS[list.length] ?? 'E';

    return html`
      <section part="base" class="mi-qcard" aria-label=${this.question || 'Question'} @keydown=${this.handleCardKeyDown}>
        <div class="mi-head">
          ${this.stepLabel ? html`<span class="mi-step-pill">${this.stepLabel}</span>` : nothing}
          <h3 class="mi-question">${this.question}</h3>
          ${this.description ? html`<p class="mi-desc">${this.description}</p>` : nothing}
        </div>

        <div class="mi-options" role=${this.multiple ? 'group' : 'radiogroup'} aria-label=${this.question || 'Options'}>
          ${list.map((opt, idx) => {
            const selected = this.selectedIds.includes(opt.id);
            const letter = opt.keyHint ?? LETTERS[idx] ?? String(idx + 1);
            return html`
              <button
                type="button"
                role=${this.multiple ? 'checkbox' : 'radio'}
                aria-checked=${selected ? 'true' : 'false'}
                class=${`mi-opt ${selected ? 'mi-opt--selected' : ''}`}
                @click=${() => this.toggleOption(opt.id)}
              >
                <span class="mi-key" aria-hidden="true">${letter}</span>
                <span class="mi-opt-body">
                  <span class="mi-opt-label">${opt.label}</span>
                  ${opt.description ? html`<span class="mi-opt-desc">${opt.description}</span>` : nothing}
                </span>
              </button>
            `;
          })}

          ${this.allowCustom
            ? html`
                <button
                  type="button"
                  role=${this.multiple ? 'checkbox' : 'radio'}
                  aria-checked=${this.customSelected ? 'true' : 'false'}
                  class=${`mi-opt ${this.customSelected ? 'mi-opt--selected' : ''}`}
                  @click=${() => this.toggleCustom()}
                >
                  <span class="mi-key" aria-hidden="true">${customLetter}</span>
                  <span class="mi-opt-body">
                    <span class="mi-opt-label">${this.customLabel}</span>
                    <span class="mi-opt-desc">Provide a custom instruction</span>
                  </span>
                </button>
                ${this.customSelected
                  ? html`
                      <div class="mi-custom-wrap">
                        <label class="mi-custom-label" for=${this.customId}>Custom answer</label>
                        <input
                          id=${this.customId}
                          type="text"
                          class="mi-custom-input"
                          placeholder=${this.customPlaceholder}
                          .value=${this.customText}
                          @input=${(e: Event) => {
                            this.customText = (e.target as HTMLInputElement).value;
                            this.emitChange();
                          }}
                        />
                      </div>
                    `
                  : nothing}
              `
            : nothing}
        </div>

        <div class="mi-foot">
          ${list.length + (this.allowCustom ? 1 : 0) > 1
            ? html`<span class="mi-foot-hint">Press A–${this.allowCustom ? customLetter : LETTERS[Math.max(0, list.length - 1)]} to pick</span>`
            : html`<span class="mi-foot-hint">Press A to pick</span>`}
          <div class="mi-foot-actions">
            ${this.showSkip
              ? html`<button type="button" class="mi-btn" @click=${() => this.handleSkip()}>${this.skipLabel}</button>`
              : nothing}
            <button
              type="button"
              class="mi-btn mi-btn--primary"
              ?disabled=${!this.canSubmit}
              @click=${() => this.handleSubmit()}
            >
              <span>${this.submitLabel}</span>
              <span class="mi-kbd" aria-hidden="true">⌘↵</span>
            </button>
          </div>
        </div>
      </section>
    `;
  }
}

export function defineMiQuestionCard(tagName = 'mi-question-card'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiQuestionCardElement);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mi-question-card': MiQuestionCardElement;
  }
}
