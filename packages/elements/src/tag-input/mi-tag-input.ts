import { LitElement, css, html } from 'lit';
import { property, state } from 'lit/decorators.js';

/**
 * Mimas UI Tag Input (`<mi-tag-input>`)
 *
 * Interactive multi-chip tag/skill input: press Enter or comma to add,
 * Backspace to remove last tag, duplicate prevention, optional `maxTags`
 * and quick-add `suggestions` chips.
 */
export class MiTagInputElement extends LitElement {
  static styles = css`
    :host {
      display: block;
      width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
    }

    .mi-label {
      display: block;
      font-size: 0.8125rem;
      font-weight: 600;
      margin-bottom: 6px;
    }

    .mi-box {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      min-height: 42px;
      padding: 6px 10px;
      border-radius: var(--mi-radius-md, 10px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      cursor: text;
      transition: border-color 140ms ease, box-shadow 140ms ease;
    }

    .mi-box:focus-within {
      border-color: var(--mi-primary, #7C3AED);
      box-shadow: 0 0 0 3px var(--mi-primary-glow, rgba(124, 58, 237, 0.2));
    }

    .mi-chip {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 3px 9px;
      border-radius: 999px;
      font-size: 0.78rem;
      font-weight: 600;
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, var(--mi-primary, #6D28D9));
    }

    .mi-chip-rm {
      border: none;
      background: transparent;
      color: currentColor;
      cursor: pointer;
      padding: 0 2px;
      font-size: 0.9rem;
      line-height: 1;
      opacity: 0.75;
    }

    .mi-chip-rm:hover {
      opacity: 1;
    }

    .mi-input {
      flex: 1 1 110px;
      min-width: 90px;
      border: none;
      outline: none;
      background: transparent;
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.875rem;
      padding: 3px 2px;
    }

    .mi-suggestions {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 8px;
    }

    .mi-sug {
      border: 1px dashed var(--mi-border-strong, #CBD5E1);
      background: var(--mi-surface, #F8FBFF);
      color: var(--mi-text-secondary, #334155);
      border-radius: 999px;
      padding: 3px 10px;
      font-size: 0.75rem;
      cursor: pointer;
      transition: border-color 140ms ease, color 140ms ease;
    }

    .mi-sug:hover {
      border-color: var(--mi-primary, #7C3AED);
      color: var(--mi-primary-text, var(--mi-primary, #6D28D9));
    }

    .mi-hint {
      margin: 6px 0 0;
      font-size: 0.75rem;
      color: var(--mi-text-muted, #64748B);
    }

    @media (pointer: coarse) {
      .mi-box {
        min-height: 44px;
      }

      .mi-input {
        font-size: 16px;
      }

      .mi-chip-rm {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 28px;
        min-height: 28px;
      }

      .mi-sug {
        min-height: 36px;
        padding: 6px 12px;
      }
    }
  `;

  @property({ attribute: false }) value: string[] = [];
  @property({ attribute: false }) suggestions: string[] = [];
  @property({ type: String }) label = '';
  @property({ type: String }) placeholder = 'Type and press Enter...';
  @property({ type: String }) hint = '';
  @property({ type: Number, attribute: 'max-tags' }) maxTags = 20;
  @property({ type: Boolean }) disabled = false;

  @state() private draft = '';

  private addTag(raw: string): void {
    const clean = raw.trim();
    if (!clean || this.disabled) return;
    if (this.value.length >= this.maxTags) return;
    if (this.value.some((t) => t.toLowerCase() === clean.toLowerCase())) {
      this.draft = '';
      return;
    }
    const next = [...this.value, clean];
    this.value = next;
    this.draft = '';
    this.emitChange(next);
  }

  private removeTag(tag: string): void {
    if (this.disabled) return;
    const next = this.value.filter((t) => t !== tag);
    this.value = next;
    this.emitChange(next);
  }

  private emitChange(tags: string[]): void {
    this.dispatchEvent(new CustomEvent('mi-change', { bubbles: true, composed: true, detail: { value: tags } }));
  }

  private onKeyDown(e: KeyboardEvent): void {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      this.addTag(this.draft);
    } else if (e.key === 'Backspace' && !this.draft && this.value.length > 0) {
      this.removeTag(this.value[this.value.length - 1]);
    }
  }

  override render() {
    const remainingSuggestions = (this.suggestions ?? []).filter(
      (s) => !this.value.some((v) => v.toLowerCase() === s.toLowerCase())
    );

    return html`
      <div part="base">
        ${this.label ? html`<label class="mi-label" for="mi-tag-field">${this.label}</label>` : null}
        <div
          class="mi-box"
          part="input"
          @click=${() => this.shadowRoot?.querySelector<HTMLInputElement>('.mi-input')?.focus()}
        >
          ${(this.value ?? []).map(
            (tag) => html`
              <span class="mi-chip">
                <span>${tag}</span>
                ${!this.disabled
                  ? html`<button type="button" class="mi-chip-rm" aria-label=${`Remove ${tag}`} @click=${(e: Event) => {
                      e.stopPropagation();
                      this.removeTag(tag);
                    }}>×</button>`
                  : null}
              </span>
            `
          )}
          <input
            id="mi-tag-field"
            class="mi-input"
            type="text"
            aria-label=${this.label || this.placeholder || 'Add tags'}
            .value=${this.draft}
            placeholder=${this.value.length === 0 ? this.placeholder : ''}
            ?disabled=${this.disabled || this.value.length >= this.maxTags}
            @input=${(e: Event) => (this.draft = (e.target as HTMLInputElement).value)}
            @keydown=${this.onKeyDown}
          />
        </div>

        ${remainingSuggestions.length > 0 && !this.disabled
          ? html`
              <div class="mi-suggestions">
                ${remainingSuggestions.map(
                  (s) => html`<button type="button" class="mi-sug" @click=${() => this.addTag(s)}>+ ${s}</button>`
                )}
              </div>
            `
          : null}

        ${this.hint ? html`<p class="mi-hint">${this.hint}</p>` : null}
      </div>
    `;
  }
}

export function defineMiTagInput(tagName = 'mi-tag-input'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiTagInputElement);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-tag-input': MiTagInputElement;
  }
}
