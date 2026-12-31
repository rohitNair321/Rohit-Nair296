import { LitElement, css, html, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { defaultTrueBooleanConverter } from '../internal/converters.js';

export interface MiPasswordStrength {
  score: 0 | 1 | 2 | 3 | 4;
  label: 'Empty' | 'Weak' | 'Fair' | 'Good' | 'Strong';
  rules: { minLength: boolean; uppercase: boolean; number: boolean; symbol: boolean };
}

/**
 * Mimas UI Password Input (`<mi-password-input>`)
 *
 * Security-focused password control with show/hide visibility toggle, live 4-segment
 * strength meter, interactive policy checklist, and optional 1-click strong password generator.
 */
export class MiPasswordInputElement extends LitElement {
  static styles = css`
    :host {
      display: block;
      width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
    }

    .mi-label-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 6px;
    }

    .mi-label {
      font-size: 0.8125rem;
      font-weight: 600;
    }

    .mi-gen-btn {
      border: none;
      background: transparent;
      color: var(--mi-primary-text, var(--mi-primary, #6D28D9));
      font-size: 0.75rem;
      font-weight: 600;
      cursor: pointer;
      padding: 2px 6px;
      border-radius: 6px;
    }

    .mi-gen-btn:hover {
      background: var(--mi-primary-soft, #EDE9FE);
    }

    .mi-field {
      position: relative;
      display: flex;
      align-items: center;
    }

    .mi-input {
      width: 100%;
      box-sizing: border-box;
      height: 40px;
      padding: 0 42px 0 12px;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.875rem;
      outline: none;
      transition: border-color 140ms ease, box-shadow 140ms ease;
    }

    .mi-input:focus {
      border-color: var(--mi-primary, #7C3AED);
      box-shadow: 0 0 0 3px var(--mi-primary-glow, rgba(124, 58, 237, 0.2));
    }

    .mi-input--error {
      border-color: var(--mi-danger, #DC2626);
    }

    .mi-eye {
      position: absolute;
      right: 6px;
      width: 30px;
      height: 30px;
      border: none;
      border-radius: 6px;
      background: transparent;
      color: var(--mi-text-muted, #64748B);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }

    .mi-eye:hover {
      color: var(--mi-text, #0F172A);
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-meter-wrap {
      margin-top: 8px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .mi-bars {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 6px;
    }

    .mi-bar {
      height: 5px;
      border-radius: 999px;
      background: var(--mi-border, #E2E8F0);
      transition: background-color 180ms ease;
    }

    .mi-bar--1 { background: var(--mi-danger, #DC2626); }
    .mi-bar--2 { background: var(--mi-warning, #D97706); }
    .mi-bar--3 { background: var(--mi-info, #0284C7); }
    .mi-bar--4 { background: var(--mi-success, #16A34A); }

    .mi-strength-meta {
      display: flex;
      justify-content: space-between;
      font-size: 0.74rem;
      color: var(--mi-text-muted, #64748B);
    }

    .mi-rules {
      margin: 4px 0 0;
      padding: 0;
      list-style: none;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(145px, 1fr));
      gap: 4px 10px;
      font-size: 0.74rem;
      color: var(--mi-text-muted, #64748B);
    }

    .mi-rule--pass {
      color: var(--mi-success-text, #15803D);
      font-weight: 500;
    }

    .mi-error {
      margin: 6px 0 0;
      font-size: 0.78rem;
      color: var(--mi-danger-text, #B91C1C);
    }

    @media (pointer: coarse) {
      .mi-input {
        min-height: 44px;
        padding-right: 48px;
        font-size: 16px;
      }

      .mi-eye {
        right: 2px;
        width: 44px;
        height: 44px;
      }

      .mi-gen-btn {
        min-height: 36px;
        padding: 6px 10px;
      }
    }
  `;

  @property({ type: String }) value = '';
  @property({ type: String }) label = 'Password';
  @property({ type: String }) placeholder = 'Enter strong password';
  @property({ type: String }) error = '';
  @property({ type: Number, attribute: 'min-length' }) minLength = 8;
  @property({ attribute: 'show-meter', converter: defaultTrueBooleanConverter }) showMeter = true;
  @property({ attribute: 'show-rules', converter: defaultTrueBooleanConverter }) showRules = true;
  @property({ type: Boolean }) generatable = false;
  @property({ type: Boolean }) disabled = false;

  @state() private revealed = false;

  private evaluate(val: string): MiPasswordStrength {
    const rules = {
      minLength: val.length >= this.minLength,
      uppercase: /[A-Z]/.test(val),
      number: /\d/.test(val),
      symbol: /[^A-Za-z0-9]/.test(val),
    };
    if (!val) return { score: 0, label: 'Empty', rules };
    const passed = Object.values(rules).filter(Boolean).length as 0 | 1 | 2 | 3 | 4;
    const score = Math.max(1, passed) as 1 | 2 | 3 | 4;
    const labels: Record<1 | 2 | 3 | 4, MiPasswordStrength['label']> = {
      1: 'Weak',
      2: 'Fair',
      3: 'Good',
      4: 'Strong',
    };
    return { score, label: labels[score], rules };
  }

  private emitValue(next: string): void {
    this.value = next;
    const strength = this.evaluate(next);
    this.dispatchEvent(new CustomEvent('mi-input', { bubbles: true, composed: true, detail: { value: next, strength } }));
    this.dispatchEvent(new CustomEvent('mi-change', { bubbles: true, composed: true, detail: { value: next, strength } }));
  }

  private generatePassword(): void {
    const sets = ['ABCDEFGHJKLMNPQRSTUVWXYZ', 'abcdefghijkmnopqrstuvwxyz', '23456789', '!@#$%&*?'];
    const all = sets.join('');
    const chars = sets.map((s) => s[Math.floor(Math.random() * s.length)]);
    for (let i = chars.length; i < Math.max(14, this.minLength); i++) {
      chars.push(all[Math.floor(Math.random() * all.length)]);
    }
    for (let i = chars.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [chars[i], chars[j]] = [chars[j], chars[i]];
    }
    this.revealed = true;
    this.emitValue(chars.join(''));
  }

  override render() {
    const strength = this.evaluate(this.value);

    return html`
      <div part="base">
        <div class="mi-label-row">
          ${this.label ? html`<label class="mi-label" for="mi-password-field">${this.label}</label>` : html`<span></span>`}
          ${this.generatable
            ? html`<button type="button" class="mi-gen-btn" ?disabled=${this.disabled} @click=${this.generatePassword}>Generate strong</button>`
            : null}
        </div>

        <div class="mi-field">
          <input
            id="mi-password-field"
            part="input"
            class=${`mi-input ${this.error ? 'mi-input--error' : ''}`}
            type=${this.revealed ? 'text' : 'password'}
            aria-label=${!this.label ? (this.placeholder || 'Password') : nothing}
            .value=${this.value}
            placeholder=${this.placeholder}
            autocomplete="new-password"
            ?disabled=${this.disabled}
            @input=${(e: Event) => this.emitValue((e.target as HTMLInputElement).value)}
          />
          <button
            type="button"
            class="mi-eye"
            aria-label=${this.revealed ? 'Hide password' : 'Show password'}
            @click=${() => (this.revealed = !this.revealed)}
          >
            ${this.revealed
              ? html`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-6.5 0-10-8-10-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c6.5 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`
              : html`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`}
          </button>
        </div>

        ${this.showMeter
          ? html`
              <div class="mi-meter-wrap">
                <div class="mi-bars" aria-hidden="true">
                  ${[1, 2, 3, 4].map(
                    (idx) => html`<span class=${`mi-bar ${strength.score >= idx ? `mi-bar--${strength.score}` : ''}`}></span>`
                  )}
                </div>
                <div class="mi-strength-meta">
                  <span>Password strength</span>
                  <strong>${strength.label}</strong>
                </div>
                ${this.showRules
                  ? html`
                      <ul class="mi-rules">
                        <li class=${strength.rules.minLength ? 'mi-rule--pass' : ''}>${strength.rules.minLength ? '✓' : '○'} ${this.minLength}+ characters</li>
                        <li class=${strength.rules.uppercase ? 'mi-rule--pass' : ''}>${strength.rules.uppercase ? '✓' : '○'} Uppercase letter</li>
                        <li class=${strength.rules.number ? 'mi-rule--pass' : ''}>${strength.rules.number ? '✓' : '○'} Contains number</li>
                        <li class=${strength.rules.symbol ? 'mi-rule--pass' : ''}>${strength.rules.symbol ? '✓' : '○'} Special symbol</li>
                      </ul>
                    `
                  : null}
              </div>
            `
          : null}

        ${this.error ? html`<p class="mi-error" role="alert">${this.error}</p>` : null}
      </div>
    `;
  }
}

export function defineMiPasswordInput(tagName = 'mi-password-input'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiPasswordInputElement);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-password-input': MiPasswordInputElement;
  }
}
