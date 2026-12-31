import { LitElement, html, css } from 'lit';
import { property } from 'lit/decorators.js';
import { playMimasSound } from '@mimas-ui/core';

export interface MiRadioOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export type MiRadioOrientation = 'vertical' | 'horizontal';
export type MiRadioVariant = 'default' | 'card';

/**
 * Mimas UI Radio Group (`<mi-radio-group>`)
 *
 * Supports `default` and `card` layouts, horizontal/vertical orientation,
 * roving arrow-key navigation (ARIA radiogroup), and optional tactile sound.
 */
export class MiRadioGroupElement extends LitElement {
  static styles = css`
    :host {
      display: block;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      --mi-radio-transition: var(--mi-transition-fast, 150ms cubic-bezier(0.2, 0.8, 0.2, 1));
    }

    .mi-group {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .mi-group-label {
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--mi-text, #0F172A);
    }

    .mi-options {
      display: flex;
      gap: 10px;
    }

    .mi-options--vertical {
      flex-direction: column;
    }

    .mi-options--horizontal {
      flex-direction: row;
      flex-wrap: wrap;
    }

    .mi-item {
      display: inline-flex;
      align-items: flex-start;
      gap: 10px;
      padding: 0;
      border: none;
      background: transparent;
      text-align: left;
      font-family: inherit;
      cursor: pointer;
      color: var(--mi-text, #0F172A);
      transition: border-color var(--mi-radio-transition), background-color var(--mi-radio-transition), box-shadow var(--mi-radio-transition);
    }

    .mi-item--card {
      padding: 12px 14px;
      border-radius: var(--mi-radius-md, 8px);
      border: 1.5px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      box-sizing: border-box;
    }

    .mi-options--horizontal .mi-item--card {
      flex: 1 1 180px;
    }

    .mi-options--vertical .mi-item--card {
      flex: 0 0 auto;
      width: 100%;
    }

    @media (pointer: coarse) {
      .mi-item--card {
        min-height: 44px;
      }
    }

    .mi-item--card:hover:not(:disabled) {
      border-color: var(--mi-border-strong, #CBD5E1);
      background: var(--mi-surface, #F8FBFF);
    }

    .mi-item--card.mi-item--checked {
      border-color: var(--mi-primary, #7C3AED);
      background: var(--mi-primary-soft, #EDE9FE);
      box-shadow: 0 2px 10px var(--mi-primary-glow, rgba(124, 58, 237, 0.16));
    }

    .mi-item:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
      border-radius: 6px;
    }

    .mi-item:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .mi-dot-outer {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 18px;
      height: 18px;
      margin-top: 1px;
      border-radius: 9999px;
      border: 1.5px solid var(--mi-border-strong, #CBD5E1);
      background: var(--mi-background, #FFFFFF);
      flex-shrink: 0;
      transition: border-color var(--mi-radio-transition);
    }

    .mi-item--checked .mi-dot-outer {
      border-color: var(--mi-primary, #7C3AED);
    }

    .mi-dot-inner {
      width: 9px;
      height: 9px;
      border-radius: 9999px;
      background: var(--mi-primary, #7C3AED);
      transform: scale(0);
      transition: transform var(--mi-radio-transition);
    }

    .mi-item--checked .mi-dot-inner {
      transform: scale(1);
    }

    .mi-text {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .mi-opt-label {
      font-size: 0.875rem;
      font-weight: 500;
      line-height: 1.35;
    }

    .mi-opt-desc {
      font-size: 0.75rem;
      color: var(--mi-text-muted, #64748B);
      line-height: 1.4;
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
  `;

  @property({ type: Array }) options: MiRadioOption[] = [];
  @property({ type: String }) value = '';
  @property({ type: String }) label = '';
  @property({ type: String }) hint = '';
  @property({ type: String }) error = '';
  @property({ type: String, reflect: true }) orientation: MiRadioOrientation = 'vertical';
  @property({ type: String, reflect: true }) variant: MiRadioVariant = 'default';
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: Boolean, reflect: true }) sound = false;

  private selectOption(opt: MiRadioOption): void {
    if (this.disabled || opt.disabled) return;
    if (this.value === opt.value) return;
    this.value = opt.value;
    if (this.sound) {
      playMimasSound('click');
    }
    this.dispatchEvent(
      new CustomEvent('mi-change', {
        bubbles: true,
        composed: true,
        detail: { value: this.value, option: opt },
      })
    );
  }

  private handleKeyDown(event: KeyboardEvent, index: number): void {
    const enabled = this.options
      .map((opt, i) => ({ opt, i }))
      .filter((x) => !x.opt.disabled && !this.disabled);
    if (enabled.length === 0) return;

    const currentPos = enabled.findIndex((x) => x.i === index);
    if (currentPos < 0) return;

    let nextPos = currentPos;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextPos = (currentPos + 1) % enabled.length;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextPos = (currentPos - 1 + enabled.length) % enabled.length;
    } else {
      return;
    }

    event.preventDefault();
    const target = enabled[nextPos];
    this.selectOption(target.opt);
    const buttons = this.shadowRoot?.querySelectorAll<HTMLButtonElement>('button[role="radio"]');
    buttons?.[target.i]?.focus();
  }

  private handleBlur(): void {
    this.dispatchEvent(new CustomEvent('mi-blur', { bubbles: true, composed: true }));
  }

  override render() {
    const firstEnabledIdx = this.options.findIndex((o) => !o.disabled);

    return html`
      <div class="mi-group" role="radiogroup" aria-label=${this.label || 'Radio group'}>
        ${this.label ? html`<span part="label" class="mi-group-label">${this.label}</span>` : null}

        <div part="base" class=${`mi-options mi-options--${this.orientation}`}>
          ${this.options.map((opt, idx) => {
            const checked = this.value === opt.value;
            const isTabStop = checked || (!this.value && idx === firstEnabledIdx);
            const itemClasses = [
              'mi-item',
              this.variant === 'card' ? 'mi-item--card' : '',
              checked ? 'mi-item--checked' : '',
            ]
              .filter(Boolean)
              .join(' ');

            return html`
              <button
                part="option"
                type="button"
                role="radio"
                class=${itemClasses}
                aria-checked=${checked ? 'true' : 'false'}
                tabindex=${isTabStop ? '0' : '-1'}
                ?disabled=${this.disabled || opt.disabled}
                @click=${() => this.selectOption(opt)}
                @keydown=${(e: KeyboardEvent) => this.handleKeyDown(e, idx)}
                @blur=${this.handleBlur}
              >
                <span class="mi-dot-outer" aria-hidden="true">
                  <span class="mi-dot-inner"></span>
                </span>
                <span class="mi-text">
                  <span class="mi-opt-label">${opt.label}</span>
                  ${opt.description ? html`<span class="mi-opt-desc">${opt.description}</span>` : null}
                </span>
              </button>
            `;
          })}
        </div>

        ${this.error
          ? html`<span class="mi-error" role="alert">${this.error}</span>`
          : this.hint
            ? html`<span class="mi-hint">${this.hint}</span>`
            : null}
      </div>
    `;
  }
}

export function defineMiRadioGroup(tagName = 'mi-radio-group'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiRadioGroupElement);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-radio-group': MiRadioGroupElement;
  }
}
