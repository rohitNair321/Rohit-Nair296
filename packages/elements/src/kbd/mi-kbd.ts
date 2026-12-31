import { LitElement, css, html, nothing } from 'lit';
import { property } from 'lit/decorators.js';

export type MiKbdSize = 'sm' | 'md' | 'lg';
export type MiKbdVariant = 'default' | 'subtle' | 'outline';

/**
 * Mimas UI Keyboard Shortcut Keycap (`<mi-kbd>`)
 *
 * Tactile keyboard shortcut badge supporting either a single slotted key
 * (`<mi-kbd>Esc</mi-kbd>`) or multi-key combos (`<mi-kbd keys="⌘,K"></mi-kbd>`
 * or `.keys=${['Ctrl', 'Shift', 'P']}`) with optional `+` separators.
 *
 * @slot - Single keycap label when `keys` is not provided
 * @csspart base - Wrapper `<kbd>` container
 * @csspart key - Individual keycap chip
 */
export class MiKbdElement extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
      align-items: center;
      vertical-align: middle;
      max-width: 100%;
      box-sizing: border-box;
      font-family: var(--mi-font-mono, 'JetBrains Mono', ui-monospace, monospace);
    }

    .mi-kbd-group {
      display: inline-flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 4px;
      font-family: inherit;
    }

    .mi-key {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 1.5em;
      font-family: inherit;
      font-weight: 600;
      line-height: 1;
      white-space: nowrap;
      user-select: none;
      box-sizing: border-box;
      border-radius: var(--mi-radius-sm, 6px);
      color: var(--mi-text-secondary, #334155);
    }

    /* Variants */
    .mi-v--default .mi-key {
      background: var(--mi-surface, #F8FAFC);
      border: 1px solid var(--mi-border-strong, #CBD5E1);
      box-shadow: inset 0 -1.5px 0 var(--mi-border-strong, #CBD5E1), 0 1px 1px rgb(15 23 42 / 6%);
    }

    .mi-v--subtle .mi-key {
      background: var(--mi-surface-alt, #F1F5F9);
      border: 1px solid transparent;
      color: var(--mi-text, #0F172A);
    }

    .mi-v--outline .mi-key {
      background: transparent;
      border: 1px solid var(--mi-border-strong, #CBD5E1);
    }

    /* Sizes */
    .mi-s--sm .mi-key {
      height: 20px;
      padding: 0 5px;
      font-size: 0.6875rem;
    }

    .mi-s--md .mi-key {
      height: 24px;
      padding: 0 7px;
      font-size: 0.75rem;
    }

    .mi-s--lg .mi-key {
      height: 28px;
      padding: 0 9px;
      font-size: 0.8125rem;
    }

    .mi-sep {
      font-size: 0.7rem;
      color: var(--mi-text-muted, #475569);
      user-select: none;
    }
  `;

  /** Array of key labels (`['⌘', 'K']`) or comma-separated string (`"⌘,K"`). */
  @property({
    converter: {
      fromAttribute(value: string | null): string[] {
        if (!value) return [];
        return value
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
      },
    },
  })
  keys: string[] = [];

  @property({ type: String, reflect: true }) size: MiKbdSize = 'md';
  @property({ type: String, reflect: true }) variant: MiKbdVariant = 'default';
  @property({ type: String }) separator = '';

  override render() {
    const keyList = Array.isArray(this.keys)
      ? this.keys.filter((k) => typeof k === 'string' && k.trim().length > 0)
      : [];
    const cls = `mi-kbd-group mi-s--${this.size} mi-v--${this.variant}`;

    return html`
      <span part="base" class=${cls}>
        ${keyList.length > 0
          ? keyList.map(
              (key, idx) => html`
                ${idx > 0 && this.separator
                  ? html`<span class="mi-sep" aria-hidden="true">${this.separator}</span>`
                  : nothing}
                <kbd part="key" class="mi-key">${key}</kbd>
              `
            )
          : html`<kbd part="key" class="mi-key"><slot></slot></kbd>`}
      </span>
    `;
  }
}

export function defineMiKbd(tagName = 'mi-kbd'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiKbdElement);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mi-kbd': MiKbdElement;
  }
}
