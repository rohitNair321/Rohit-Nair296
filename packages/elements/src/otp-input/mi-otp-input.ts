import { LitElement, css, html } from 'lit';
import { property } from 'lit/decorators.js';

/**
 * Mimas UI OTP Input (`<mi-otp-input>`)
 *
 * Segmented verification code input supporting 4–8 digits, auto-advance,
 * Backspace/Arrow navigation, full-code clipboard paste, optional masking,
 * and `mi-input` / `mi-complete` events.
 */
export class MiOtpInputElement extends LitElement {
  static styles = css`
    :host {
      display: block;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
    }

    .mi-label {
      display: block;
      font-size: 0.8125rem;
      font-weight: 600;
      margin-bottom: 8px;
      color: var(--mi-text, #0F172A);
    }

    .mi-cells {
      display: inline-flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
    }

    .mi-cell {
      width: 44px;
      height: 50px;
      border-radius: var(--mi-radius-md, 10px);
      border: 1.5px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text, #0F172A);
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 1.25rem;
      font-weight: 700;
      text-align: center;
      outline: none;
      transition: border-color 140ms ease, box-shadow 140ms ease, transform 140ms ease;
    }

    .mi-cell:focus {
      border-color: var(--mi-primary, #7C3AED);
      box-shadow: 0 0 0 3px var(--mi-primary-glow, rgba(124, 58, 237, 0.22));
      transform: translateY(-1px);
    }

    .mi-cell--filled {
      border-color: color-mix(in srgb, var(--mi-primary, #7C3AED) 55%, var(--mi-border, #E2E8F0));
      background: color-mix(in srgb, var(--mi-primary-soft, #EDE9FE) 35%, var(--mi-background, #FFFFFF));
    }

    .mi-cell--error {
      border-color: var(--mi-danger, #DC2626);
      animation: mi-otp-shake 260ms ease;
    }

    .mi-cell:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }

    .mi-sep {
      color: var(--mi-text-muted, #64748B);
      font-weight: 600;
      user-select: none;
    }

    .mi-hint {
      margin: 8px 0 0;
      font-size: 0.78rem;
      color: var(--mi-text-muted, #64748B);
    }

    .mi-error {
      margin: 8px 0 0;
      font-size: 0.78rem;
      font-weight: 500;
      color: var(--mi-danger-text, #B91C1C);
    }

    @keyframes mi-otp-shake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-4px); }
      75% { transform: translateX(4px); }
    }

    @media (max-width: 400px) {
      .mi-cells {
        gap: 6px;
      }
      .mi-cell {
        width: 40px;
        height: 46px;
        font-size: 1.125rem;
      }
    }
  `;

  @property({ type: Number }) length = 6;
  @property({ type: String }) value = '';
  @property({ type: String }) label = '';
  @property({ type: String }) hint = '';
  @property({ type: String }) error = '';
  @property({ type: Boolean }) masked = false;
  @property({ type: Boolean }) disabled = false;
  @property({ type: Boolean }) alphanumeric = false;

  private get chars(): string[] {
    const len = Math.max(4, Math.min(8, this.length));
    const arr = this.value.slice(0, len).split('');
    while (arr.length < len) arr.push('');
    return arr;
  }

  private focusCell(index: number): void {
    const inputs = this.shadowRoot?.querySelectorAll<HTMLInputElement>('.mi-cell');
    inputs?.[index]?.focus();
    inputs?.[index]?.select();
  }

  private sanitize(raw: string): string {
    return this.alphanumeric ? raw.replace(/[^a-zA-Z0-9]/g, '').toUpperCase() : raw.replace(/\D/g, '');
  }

  private commit(nextChars: string[]): void {
    const joined = nextChars.join('');
    this.value = joined;
    this.dispatchEvent(new CustomEvent('mi-input', { bubbles: true, composed: true, detail: { value: joined } }));
    this.dispatchEvent(new CustomEvent('mi-change', { bubbles: true, composed: true, detail: { value: joined } }));
    if (joined.length === this.length && !nextChars.includes('')) {
      this.dispatchEvent(new CustomEvent('mi-complete', { bubbles: true, composed: true, detail: { value: joined } }));
    }
  }

  private onInput(idx: number, e: Event): void {
    const input = e.target as HTMLInputElement;
    const clean = this.sanitize(input.value);
    const next = [...this.chars];

    if (clean.length > 1) {
      for (let i = 0; i < clean.length && idx + i < next.length; i++) {
        next[idx + i] = clean[i];
      }
      this.commit(next);
      this.focusCell(Math.min(next.length - 1, idx + clean.length));
      return;
    }

    next[idx] = clean.slice(-1);
    input.value = next[idx];
    this.commit(next);
    if (next[idx] && idx < next.length - 1) {
      this.focusCell(idx + 1);
    }
  }

  private onKeyDown(idx: number, e: KeyboardEvent): void {
    if (e.key === 'Backspace') {
      const next = [...this.chars];
      if (!next[idx] && idx > 0) {
        next[idx - 1] = '';
        this.commit(next);
        this.focusCell(idx - 1);
        e.preventDefault();
      }
    } else if (e.key === 'ArrowLeft' && idx > 0) {
      e.preventDefault();
      this.focusCell(idx - 1);
    } else if (e.key === 'ArrowRight' && idx < this.length - 1) {
      e.preventDefault();
      this.focusCell(idx + 1);
    }
  }

  private onPaste(e: ClipboardEvent): void {
    const pasted = this.sanitize(e.clipboardData?.getData('text') ?? '');
    if (!pasted) return;
    e.preventDefault();
    const next = [...this.chars];
    for (let i = 0; i < next.length; i++) next[i] = pasted[i] ?? '';
    this.commit(next);
    this.focusCell(Math.min(next.length - 1, pasted.length));
  }

  override render() {
    const cells = this.chars;
    const mid = cells.length === 6 ? 3 : cells.length === 8 ? 4 : -1;

    return html`
      <div part="base">
        ${this.label ? html`<label class="mi-label">${this.label}</label>` : null}
        <div class="mi-cells" role="group" aria-label=${this.label || 'Verification code'} @paste=${this.onPaste}>
          ${cells.map(
            (ch, idx) => html`
              ${idx === mid ? html`<span class="mi-sep" aria-hidden="true">–</span>` : null}
              <input
                part="cell"
                class=${`mi-cell ${ch ? 'mi-cell--filled' : ''} ${this.error ? 'mi-cell--error' : ''}`}
                type=${this.masked ? 'password' : 'text'}
                inputmode=${this.alphanumeric ? 'text' : 'numeric'}
                autocomplete=${idx === 0 ? 'one-time-code' : 'off'}
                maxlength="1"
                aria-label=${`Digit ${idx + 1} of ${cells.length}`}
                .value=${ch}
                ?disabled=${this.disabled}
                @input=${(e: Event) => this.onInput(idx, e)}
                @keydown=${(e: KeyboardEvent) => this.onKeyDown(idx, e)}
              />
            `
          )}
        </div>
        ${this.error
          ? html`<p class="mi-error" role="alert">${this.error}</p>`
          : this.hint
            ? html`<p class="mi-hint">${this.hint}</p>`
            : null}
      </div>
    `;
  }
}

export function defineMiOtpInput(tagName = 'mi-otp-input'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiOtpInputElement);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-otp-input': MiOtpInputElement;
  }
}
