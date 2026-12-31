import { LitElement, html, css } from 'lit';
import { property, state } from 'lit/decorators.js';

export type MiCardVariant = 'default' | 'elevated' | 'glass' | 'interactive';
export type MiCardPadding = 'none' | 'sm' | 'md' | 'lg';

/**
 * Mimas UI Card (`<mi-card>`)
 *
 * Container surface with `default`, `elevated`, Orbital-Ice `glass`, and `interactive` variants,
 * plus optional `header`, default body, and `footer` slots.
 */
export class MiCardElement extends LitElement {
  static styles = css`
    :host {
      display: block;
      min-width: 0;
      max-width: 100%;
      box-sizing: border-box;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      --mi-card-radius: var(--mi-radius-lg, 12px);
      --mi-card-transition: var(--mi-transition, 200ms cubic-bezier(0.2, 0.8, 0.2, 1));
    }

    .mi-card {
      display: flex;
      flex-direction: column;
      min-width: 0;
      max-width: 100%;
      box-sizing: border-box;
      border-radius: var(--mi-card-radius);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-card-bg, var(--mi-background, #FFFFFF));
      color: var(--mi-text, #0F172A);
      overflow: hidden;
      transition:
        transform var(--mi-card-transition),
        border-color var(--mi-card-transition),
        box-shadow var(--mi-card-transition);
    }

    .mi-card--elevated {
      box-shadow: var(--mi-shadow-md, 0 4px 12px rgb(15 23 42 / 8%));
    }

    .mi-card--glass {
      background: var(--mi-glass-bg, rgba(255, 255, 255, 0.72));
      border-color: var(--mi-glass-border, rgba(226, 232, 240, 0.9));
      backdrop-filter: blur(var(--mi-glass-blur, 12px));
      -webkit-backdrop-filter: blur(var(--mi-glass-blur, 12px));
      box-shadow: var(--mi-shadow-sm, 0 1px 2px rgb(15 23 42 / 6%));
    }

    .mi-card--interactive {
      cursor: pointer;
      box-shadow: var(--mi-shadow-sm, 0 1px 2px rgb(15 23 42 / 6%));
    }

    .mi-card--interactive:hover {
      transform: translateY(-2px);
      border-color: var(--mi-primary, #7C3AED);
      box-shadow: 0 12px 28px var(--mi-primary-glow, rgba(124, 58, 237, 0.18));
    }

    .mi-card__header {
      border-bottom: 1px solid var(--mi-border, #E2E8F0);
      font-weight: 600;
      font-size: 0.9375rem;
    }

    .mi-card__body {
      min-width: 0;
    }

    .mi-card__footer {
      border-top: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FBFF);
    }

    .mi-card__header--hidden,
    .mi-card__footer--hidden {
      display: none;
    }

    /* Padding scales */
    .mi-pad--none .mi-card__header,
    .mi-pad--none .mi-card__body,
    .mi-pad--none .mi-card__footer {
      padding: 0;
    }

    .mi-pad--sm .mi-card__header,
    .mi-pad--sm .mi-card__footer {
      padding: 10px 14px;
    }
    .mi-pad--sm .mi-card__body {
      padding: 14px;
    }

    .mi-pad--md .mi-card__header,
    .mi-pad--md .mi-card__footer {
      padding: 14px 18px;
    }
    .mi-pad--md .mi-card__body {
      padding: 18px;
    }

    .mi-pad--lg .mi-card__header,
    .mi-pad--lg .mi-card__footer {
      padding: 16px 24px;
    }
    .mi-pad--lg .mi-card__body {
      padding: 24px;
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-card {
        transition: none;
      }
      .mi-card--interactive:hover {
        transform: none;
      }
    }
  `;

  @property({ type: String, reflect: true }) variant: MiCardVariant = 'default';
  @property({ type: String, reflect: true }) padding: MiCardPadding = 'md';

  @state() private hasHeader = false;
  @state() private hasFooter = false;

  private onHeaderSlotChange(e: Event): void {
    const slot = e.target as HTMLSlotElement;
    this.hasHeader = slot.assignedNodes({ flatten: true }).length > 0;
  }

  private onFooterSlotChange(e: Event): void {
    const slot = e.target as HTMLSlotElement;
    this.hasFooter = slot.assignedNodes({ flatten: true }).length > 0;
  }

  override render() {
    const cls = `mi-card mi-card--${this.variant} mi-pad--${this.padding}`;

    return html`
      <div part="base" class=${cls}>
        <div
          part="header"
          class=${this.hasHeader ? 'mi-card__header' : 'mi-card__header mi-card__header--hidden'}
        >
          <slot name="header" @slotchange=${this.onHeaderSlotChange}></slot>
        </div>

        <div part="body" class="mi-card__body">
          <slot></slot>
        </div>

        <div
          part="footer"
          class=${this.hasFooter ? 'mi-card__footer' : 'mi-card__footer mi-card__footer--hidden'}
        >
          <slot name="footer" @slotchange=${this.onFooterSlotChange}></slot>
        </div>
      </div>
    `;
  }
}

export function defineMiCard(tagName = 'mi-card'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiCardElement);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-card': MiCardElement;
  }
}
