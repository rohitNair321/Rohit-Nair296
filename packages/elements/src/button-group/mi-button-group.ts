import { LitElement, css, html } from 'lit';
import { property } from 'lit/decorators.js';
import { defaultTrueBooleanConverter } from '../internal/converters.js';

export type MiButtonGroupOrientation = 'horizontal' | 'vertical';

/**
 * Mimas UI Button Group (`<mi-button-group>`)
 *
 * Groups related `<mi-button>` controls cleanly in horizontal or vertical orientation,
 * with seamless attached borders or spaced gaps.
 */
export class MiButtonGroupElement extends LitElement {
  static styles = css`
    :host {
      display: inline-flex;
      vertical-align: middle;
      max-width: 100%;
    }

    .mi-group {
      display: inline-flex;
      align-items: stretch;
      max-width: 100%;
    }

    .mi-group--horizontal {
      flex-direction: row;
      flex-wrap: wrap;
    }

    .mi-group--vertical {
      flex-direction: column;
    }

    .mi-group--spaced {
      gap: 8px;
    }

    /* Seamless attached radii via --mi-btn-radius CSS token inheritance */
    .mi-group--attached.mi-group--horizontal {
      padding: 1px 0 0 1px;
    }
    .mi-group--attached.mi-group--horizontal ::slotted(mi-button) {
      --mi-btn-radius: 0px;
      margin-left: -1px;
      margin-top: -1px;
    }
    .mi-group--attached.mi-group--horizontal ::slotted(mi-button:first-child) {
      --mi-btn-radius: var(--mi-radius-md, 8px) 0 0 var(--mi-radius-md, 8px);
    }
    .mi-group--attached.mi-group--horizontal ::slotted(mi-button:last-child) {
      --mi-btn-radius: 0 var(--mi-radius-md, 8px) var(--mi-radius-md, 8px) 0;
    }
    .mi-group--attached.mi-group--horizontal ::slotted(mi-button:only-child) {
      --mi-btn-radius: var(--mi-radius-md, 8px);
    }

    .mi-group--attached.mi-group--vertical ::slotted(mi-button) {
      --mi-btn-radius: 0px;
      margin-top: -1px;
    }
    .mi-group--attached.mi-group--vertical ::slotted(mi-button:first-child) {
      --mi-btn-radius: var(--mi-radius-md, 8px) var(--mi-radius-md, 8px) 0 0;
      margin-top: 0;
    }
    .mi-group--attached.mi-group--vertical ::slotted(mi-button:last-child) {
      --mi-btn-radius: 0 0 var(--mi-radius-md, 8px) var(--mi-radius-md, 8px);
    }
  `;

  @property({ type: String, reflect: true }) orientation: MiButtonGroupOrientation = 'horizontal';
  @property({ reflect: true, converter: defaultTrueBooleanConverter }) attached = true;
  @property({ type: String }) label = 'Button group';

  override render() {
    return html`
      <div
        part="base"
        role="group"
        aria-label=${this.label}
        class=${`mi-group mi-group--${this.orientation} ${this.attached ? 'mi-group--attached' : 'mi-group--spaced'}`}
      >
        <slot></slot>
      </div>
    `;
  }
}

export function defineMiButtonGroup(tagName = 'mi-button-group'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiButtonGroupElement);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-button-group': MiButtonGroupElement;
  }
}
