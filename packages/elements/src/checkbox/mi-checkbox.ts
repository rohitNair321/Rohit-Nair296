import { LitElement, html, css } from 'lit';
import { property } from 'lit/decorators.js';
import { playMimasSound } from '@mimas-ui/core';

export type MiCheckboxSize = 'sm' | 'md';

/**
 * Mimas UI Checkbox (`<mi-checkbox>`)
 *
 * Supports checked, indeterminate, 2-line label + description, animated SVG check,
 * optional Web Audio tactile sound, and CSS Shadow Parts.
 */
export class MiCheckboxElement extends LitElement {
  static styles = css`
    :host {
      display: inline-block;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      --mi-check-transition: var(--mi-transition-fast, 150ms cubic-bezier(0.2, 0.8, 0.2, 1));
    }

    .mi-check {
      display: inline-flex;
      align-items: flex-start;
      gap: 10px;
      cursor: pointer;
      user-select: none;
    }

    .mi-check--disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }

    .mi-native {
      position: absolute;
      opacity: 0;
      width: 0;
      height: 0;
      margin: 0;
    }

    .mi-box {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      margin-top: 1px;
      border-radius: 6px;
      border: 1.5px solid var(--mi-border-strong, #CBD5E1);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-primary-fg, #FFFFFF);
      transition:
        background-color var(--mi-check-transition),
        border-color var(--mi-check-transition),
        box-shadow var(--mi-check-transition),
        transform var(--mi-check-transition);
    }

    .mi-box--sm {
      width: 16px;
      height: 16px;
      border-radius: 5px;
    }

    .mi-box--md {
      width: 20px;
      height: 20px;
    }

    .mi-check:hover:not(.mi-check--disabled) .mi-box {
      border-color: var(--mi-primary, #7C3AED);
    }

    .mi-native:focus-visible + .mi-box {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-box--active {
      background: var(--mi-primary, #7C3AED);
      border-color: var(--mi-primary, #7C3AED);
      box-shadow: 0 2px 8px var(--mi-primary-glow, rgba(124, 58, 237, 0.25));
    }

    .mi-check:active:not(.mi-check--disabled) .mi-box {
      transform: scale(0.92);
    }

    .mi-icon {
      width: 72%;
      height: 72%;
    }

    .mi-text {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .mi-label {
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--mi-text, #0F172A);
      line-height: 1.4;
    }

    .mi-desc {
      font-size: 0.75rem;
      color: var(--mi-text-muted, #64748B);
      line-height: 1.4;
    }
  `;

  @property({ type: Boolean, reflect: true }) checked = false;
  @property({ type: Boolean, reflect: true }) indeterminate = false;
  @property({ type: String }) label = '';
  @property({ type: String }) description = '';
  @property({ type: String, reflect: true }) size: MiCheckboxSize = 'md';
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: Boolean, reflect: true }) sound = false;

  private handleChange(event: Event): void {
    if (this.disabled) return;
    const input = event.target as HTMLInputElement;
    this.indeterminate = false;
    this.checked = input.checked;
    if (this.sound) {
      playMimasSound('click');
    }
    this.dispatchEvent(
      new CustomEvent('mi-change', {
        bubbles: true,
        composed: true,
        detail: { checked: this.checked },
      })
    );
  }

  private handleBlur(): void {
    this.dispatchEvent(new CustomEvent('mi-blur', { bubbles: true, composed: true }));
  }

  override render() {
    const active = this.checked || this.indeterminate;

    return html`
      <label class=${this.disabled ? 'mi-check mi-check--disabled' : 'mi-check'}>
        <input
          class="mi-native"
          type="checkbox"
          .checked=${this.checked}
          .indeterminate=${this.indeterminate}
          ?disabled=${this.disabled}
          @change=${this.handleChange}
          @blur=${this.handleBlur}
        />
        <span
          part="base"
          class=${`mi-box mi-box--${this.size} ${active ? 'mi-box--active' : ''}`}
          aria-hidden="true"
        >
          ${this.indeterminate
            ? html`
                <svg class="mi-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
                  <line x1="3.5" y1="8" x2="12.5" y2="8" />
                </svg>
              `
            : this.checked
              ? html`
                  <svg class="mi-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="3.5 8.5 6.5 11.5 12.5 4.5" />
                  </svg>
                `
              : null}
        </span>

        <span class="mi-text">
          <span part="label" class="mi-label">
            ${this.label ? this.label : html`<slot></slot>`}
          </span>
          ${this.description ? html`<span class="mi-desc">${this.description}</span>` : null}
        </span>
      </label>
    `;
  }
}

export function defineMiCheckbox(tagName = 'mi-checkbox'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiCheckboxElement);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-checkbox': MiCheckboxElement;
  }
}
