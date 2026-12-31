import { LitElement, html, css } from 'lit';
import { property, state } from 'lit/decorators.js';

export type MiInputType = 'text' | 'email' | 'password' | 'number' | 'search' | 'tel' | 'url';
export type MiInputSize = 'sm' | 'md' | 'lg';

/**
 * Mimas UI Input (`<mi-input>`)
 *
 * Accessible text input with label, hint, error state, password visibility toggle,
 * clearable button, prefix/suffix slots, and CSS Shadow Parts.
 */
export class MiInputElement extends LitElement {
  static styles = css`
    :host {
      display: block;
      width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      --mi-input-radius: var(--mi-radius-md, 8px);
      --mi-input-transition: var(--mi-transition-fast, 150ms cubic-bezier(0.2, 0.8, 0.2, 1));
    }

    .mi-field {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .mi-label {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--mi-text, #0F172A);
      line-height: 1.3;
    }

    .mi-required {
      color: var(--mi-danger, #DC2626);
    }

    .mi-control {
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      box-sizing: border-box;
      border-radius: var(--mi-input-radius);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-input-bg, var(--mi-background, #FFFFFF));
      color: var(--mi-text, #0F172A);
      transition:
        border-color var(--mi-input-transition),
        box-shadow var(--mi-input-transition),
        background-color var(--mi-input-transition);
    }

    .mi-control--sm {
      height: var(--mi-input-height, 32px);
      padding: 0 10px;
      font-size: 0.8125rem;
    }

    .mi-control--md {
      height: var(--mi-input-height, 40px);
      padding: 0 12px;
      font-size: 0.875rem;
    }

    .mi-control--lg {
      height: var(--mi-input-height, 48px);
      padding: 0 14px;
      font-size: 1rem;
    }

    .mi-control:hover:not(.mi-control--disabled) {
      border-color: var(--mi-border-strong, #CBD5E1);
    }

    .mi-control:focus-within:not(.mi-control--disabled) {
      border-color: var(--mi-primary, #7C3AED);
      box-shadow: 0 0 0 3px var(--mi-primary-glow, rgba(124, 58, 237, 0.22));
    }

    .mi-control--error {
      border-color: var(--mi-danger, #DC2626);
    }

    .mi-control--error:focus-within:not(.mi-control--disabled) {
      border-color: var(--mi-danger, #DC2626);
      box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.2);
    }

    .mi-control--disabled {
      opacity: 0.58;
      background: var(--mi-surface-alt, #F1F5F9);
      cursor: not-allowed;
    }

    .mi-native {
      flex: 1;
      min-width: 0;
      width: 100%;
      height: 100%;
      border: none;
      outline: none;
      background: transparent;
      color: inherit;
      font: inherit;
      padding: 0;
    }

    .mi-native::placeholder {
      color: var(--mi-text-muted, #64748B);
    }

    .mi-native:disabled {
      cursor: not-allowed;
    }

    .mi-action-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      padding: 0;
      border: none;
      border-radius: 6px;
      background: transparent;
      color: var(--mi-text-muted, #64748B);
      cursor: pointer;
      flex-shrink: 0;
      transition: color var(--mi-input-transition), background-color var(--mi-input-transition);
    }

    .mi-action-btn:hover {
      color: var(--mi-text, #0F172A);
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-action-btn:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 1px;
    }

    .mi-hint {
      font-size: 0.75rem;
      color: var(--mi-text-muted, #64748B);
      line-height: 1.4;
    }

    .mi-error {
      font-size: 0.75rem;
      font-weight: 500;
      color: var(--mi-danger-text, #DC2626);
      line-height: 1.4;
    }

    @media (pointer: coarse) {
      .mi-control--sm,
      .mi-control--md {
        min-height: 44px;
        font-size: 16px;
      }

      .mi-action-btn {
        min-width: 40px;
        min-height: 40px;
      }
    }
  `;

  private readonly inputId = `mi-input-${Math.random().toString(36).slice(2, 9)}`;

  @property({ type: String }) value = '';
  @property({ type: String }) type: MiInputType = 'text';
  @property({ type: String }) label = '';
  @property({ type: String }) placeholder = '';
  @property({ type: String }) hint = '';
  @property({ type: String }) error = '';
  @property({ type: String, reflect: true }) size: MiInputSize = 'md';
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: Boolean, reflect: true }) readonly = false;
  @property({ type: Boolean, reflect: true }) required = false;
  @property({ type: Boolean, reflect: true }) clearable = false;
  @property({ type: String }) name = '';
  @property({ type: String }) autocomplete = 'off';

  @state() private passwordVisible = false;

  private handleInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.value = target.value;
    this.dispatchEvent(
      new CustomEvent('mi-input', {
        bubbles: true,
        composed: true,
        detail: { value: this.value },
      })
    );
  }

  private handleChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.value = target.value;
    this.dispatchEvent(
      new CustomEvent('mi-change', {
        bubbles: true,
        composed: true,
        detail: { value: this.value },
      })
    );
  }

  private handleBlur(): void {
    this.dispatchEvent(new CustomEvent('mi-blur', { bubbles: true, composed: true }));
  }

  private handleClear(): void {
    if (this.disabled || this.readonly) return;
    this.value = '';
    this.dispatchEvent(
      new CustomEvent('mi-input', { bubbles: true, composed: true, detail: { value: '' } })
    );
    this.dispatchEvent(
      new CustomEvent('mi-change', { bubbles: true, composed: true, detail: { value: '' } })
    );
    this.dispatchEvent(new CustomEvent('mi-clear', { bubbles: true, composed: true }));
    this.shadowRoot?.querySelector<HTMLInputElement>('input')?.focus();
  }

  private togglePassword(): void {
    this.passwordVisible = !this.passwordVisible;
  }

  override render() {
    const resolvedType = this.type === 'password' && this.passwordVisible ? 'text' : this.type;
    const hasError = Boolean(this.error);
    const describedById = hasError ? `${this.inputId}-err` : this.hint ? `${this.inputId}-hint` : undefined;

    const controlClasses = [
      'mi-control',
      `mi-control--${this.size}`,
      hasError ? 'mi-control--error' : '',
      this.disabled ? 'mi-control--disabled' : '',
    ]
      .filter(Boolean)
      .join(' ');

    return html`
      <div class="mi-field">
        ${this.label
          ? html`
              <label part="label" class="mi-label" for=${this.inputId}>
                <span>${this.label}</span>
                ${this.required ? html`<span class="mi-required" aria-hidden="true">*</span>` : null}
              </label>
            `
          : null}

        <div part="base" class=${controlClasses}>
          <slot name="prefix"></slot>
          <input
            part="input"
            id=${this.inputId}
            class="mi-native"
            type=${resolvedType}
            name=${this.name}
            autocomplete=${this.autocomplete}
            .value=${this.value ?? ''}
            placeholder=${this.placeholder}
            ?disabled=${this.disabled}
            ?readonly=${this.readonly}
            ?required=${this.required}
            aria-invalid=${hasError ? 'true' : 'false'}
            aria-describedby=${describedById ?? ''}
            @input=${this.handleInput}
            @change=${this.handleChange}
            @blur=${this.handleBlur}
          />

          ${this.clearable && this.value && !this.disabled && !this.readonly
            ? html`
                <button
                  type="button"
                  class="mi-action-btn"
                  aria-label="Clear input"
                  @click=${this.handleClear}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              `
            : null}

          ${this.type === 'password'
            ? html`
                <button
                  type="button"
                  class="mi-action-btn"
                  aria-label=${this.passwordVisible ? 'Hide password' : 'Show password'}
                  @click=${this.togglePassword}
                >
                  ${this.passwordVisible
                    ? html`
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                          <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                          <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                          <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                          <line x1="2" y1="2" x2="22" y2="22" />
                        </svg>
                      `
                    : html`
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                          <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      `}
                </button>
              `
            : null}

          <slot name="suffix"></slot>
        </div>

        ${hasError
          ? html`<span part="error" id=${`${this.inputId}-err`} class="mi-error" role="alert">${this.error}</span>`
          : this.hint
            ? html`<span part="hint" id=${`${this.inputId}-hint`} class="mi-hint">${this.hint}</span>`
            : null}
      </div>
    `;
  }
}

export function defineMiInput(tagName = 'mi-input'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiInputElement);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-input': MiInputElement;
  }
}
