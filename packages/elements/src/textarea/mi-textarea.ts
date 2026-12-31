import { LitElement, html, css } from 'lit';
import { property } from 'lit/decorators.js';

export type MiTextareaResize = 'vertical' | 'none' | 'both';

/**
 * Mimas UI Textarea (`<mi-textarea>`)
 *
 * Accessible multi-line input with optional auto-resize, character counter,
 * hint/error messaging, and CSS Shadow Parts.
 */
export class MiTextareaElement extends LitElement {
  static styles = css`
    :host {
      display: block;
      width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      --mi-textarea-radius: var(--mi-radius-md, 8px);
      --mi-textarea-transition: var(--mi-transition-fast, 150ms cubic-bezier(0.2, 0.8, 0.2, 1));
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
    }

    .mi-required {
      color: var(--mi-danger, #DC2626);
    }

    .mi-native {
      width: 100%;
      box-sizing: border-box;
      padding: 10px 12px;
      border-radius: var(--mi-textarea-radius);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-textarea-bg, var(--mi-background, #FFFFFF));
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.875rem;
      line-height: 1.5;
      outline: none;
      transition:
        border-color var(--mi-textarea-transition),
        box-shadow var(--mi-textarea-transition);
    }

    .mi-native::placeholder {
      color: var(--mi-text-muted, #64748B);
    }

    .mi-native:hover:not(:disabled) {
      border-color: var(--mi-border-strong, #CBD5E1);
    }

    .mi-native:focus:not(:disabled) {
      border-color: var(--mi-primary, #7C3AED);
      box-shadow: 0 0 0 3px var(--mi-primary-glow, rgba(124, 58, 237, 0.22));
    }

    .mi-native--error {
      border-color: var(--mi-danger, #DC2626);
    }

    .mi-native--error:focus:not(:disabled) {
      border-color: var(--mi-danger, #DC2626);
      box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.2);
    }

    .mi-native:disabled {
      opacity: 0.58;
      background: var(--mi-surface-alt, #F1F5F9);
      cursor: not-allowed;
    }

    .mi-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      min-height: 18px;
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

    .mi-counter {
      margin-left: auto;
      font-size: 0.75rem;
      font-family: var(--mi-font-mono, monospace);
      color: var(--mi-text-muted, #64748B);
    }

    @media (pointer: coarse) {
      .mi-native {
        font-size: 16px;
      }
    }
  `;

  private readonly textareaId = `mi-ta-${Math.random().toString(36).slice(2, 9)}`;

  @property({ type: String }) value = '';
  @property({ type: String }) label = '';
  @property({ type: String }) placeholder = '';
  @property({ type: String }) hint = '';
  @property({ type: String }) error = '';
  @property({ type: Number }) rows = 3;
  @property({ type: Number, attribute: 'max-length' }) maxLength?: number;
  @property({ type: Boolean, attribute: 'auto-resize' }) autoResize = false;
  @property({ type: String }) resize: MiTextareaResize = 'vertical';
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: Boolean, reflect: true }) readonly = false;
  @property({ type: Boolean, reflect: true }) required = false;
  @property({ type: String }) name = '';

  private syncAutoResize(el: HTMLTextAreaElement): void {
    if (!this.autoResize) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight + 2}px`;
  }

  private handleInput(event: Event): void {
    const target = event.target as HTMLTextAreaElement;
    this.value = target.value;
    this.syncAutoResize(target);
    this.dispatchEvent(
      new CustomEvent('mi-input', {
        bubbles: true,
        composed: true,
        detail: { value: this.value },
      })
    );
  }

  private handleChange(event: Event): void {
    const target = event.target as HTMLTextAreaElement;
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

  override render() {
    const hasError = Boolean(this.error);
    const val = this.value ?? '';
    const resizeStyle = this.autoResize ? 'resize: none; overflow: hidden;' : `resize: ${this.resize};`;

    return html`
      <div class="mi-field">
        ${this.label
          ? html`
              <label part="label" class="mi-label" for=${this.textareaId}>
                <span>${this.label}</span>
                ${this.required ? html`<span class="mi-required" aria-hidden="true">*</span>` : null}
              </label>
            `
          : null}

        <textarea
          part="base"
          id=${this.textareaId}
          class=${hasError ? 'mi-native mi-native--error' : 'mi-native'}
          style=${resizeStyle}
          name=${this.name}
          rows=${this.rows}
          maxlength=${this.maxLength ?? ''}
          .value=${val}
          placeholder=${this.placeholder}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?required=${this.required}
          aria-invalid=${hasError ? 'true' : 'false'}
          @input=${this.handleInput}
          @change=${this.handleChange}
          @blur=${this.handleBlur}
        ></textarea>

        ${hasError || this.hint || this.maxLength
          ? html`
              <div class="mi-footer">
                ${hasError
                  ? html`<span part="error" class="mi-error" role="alert">${this.error}</span>`
                  : this.hint
                    ? html`<span part="hint" class="mi-hint">${this.hint}</span>`
                    : null}
                ${this.maxLength
                  ? html`<span class="mi-counter">${val.length} / ${this.maxLength}</span>`
                  : null}
              </div>
            `
          : null}
      </div>
    `;
  }
}

export function defineMiTextarea(tagName = 'mi-textarea'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiTextareaElement);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-textarea': MiTextareaElement;
  }
}
