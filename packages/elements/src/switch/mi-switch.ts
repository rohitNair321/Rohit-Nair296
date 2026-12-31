import { LitElement, html, css } from 'lit';
import { property } from 'lit/decorators.js';
import { playMimasSound } from '@mimas-ui/core';

export type MiSwitchSize = 'sm' | 'md' | 'lg';
export type MiSwitchLabelPosition = 'right' | 'left';

/**
 * Mimas UI Switch (`<mi-switch>`)
 *
 * Accessible toggle switch (`role="switch"`) with smooth spring thumb animation,
 * optional 2-line description, and optional Web Audio sound feedback.
 */
export class MiSwitchElement extends LitElement {
  static styles = css`
    :host {
      display: inline-block;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      --mi-switch-transition: var(--mi-transition, 200ms cubic-bezier(0.2, 0.8, 0.2, 1));
    }

    .mi-switch {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      cursor: pointer;
      user-select: none;
      touch-action: manipulation;
    }

    @media (pointer: coarse) {
      .mi-switch {
        min-height: 44px;
      }
    }

    .mi-switch--left {
      flex-direction: row-reverse;
    }

    .mi-switch--disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }

    .mi-track {
      position: relative;
      display: inline-flex;
      align-items: center;
      padding: 2px;
      border: none;
      border-radius: 9999px;
      background: var(--mi-border-strong, #CBD5E1);
      cursor: inherit;
      flex-shrink: 0;
      transition: background-color var(--mi-switch-transition), box-shadow var(--mi-switch-transition);
    }

    .mi-track--sm {
      width: 34px;
      height: 20px;
    }

    .mi-track--md {
      width: 42px;
      height: 24px;
    }

    .mi-track--lg {
      width: 50px;
      height: 28px;
    }

    .mi-track--checked {
      background: var(--mi-primary, #7C3AED);
      box-shadow: 0 2px 10px var(--mi-primary-glow, rgba(124, 58, 237, 0.3));
    }

    .mi-track:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-thumb {
      display: block;
      border-radius: 9999px;
      background: #FFFFFF;
      box-shadow: 0 1px 3px rgba(15, 23, 42, 0.25);
      transition: transform var(--mi-switch-transition);
    }

    .mi-track--sm .mi-thumb {
      width: 16px;
      height: 16px;
    }
    .mi-track--sm.mi-track--checked .mi-thumb {
      transform: translateX(14px);
    }

    .mi-track--md .mi-thumb {
      width: 20px;
      height: 20px;
    }
    .mi-track--md.mi-track--checked .mi-thumb {
      transform: translateX(18px);
    }

    .mi-track--lg .mi-thumb {
      width: 24px;
      height: 24px;
    }
    .mi-track--lg.mi-track--checked .mi-thumb {
      transform: translateX(22px);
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
      line-height: 1.3;
    }

    .mi-desc {
      font-size: 0.75rem;
      color: var(--mi-text-muted, #64748B);
    }
  `;

  @property({ type: Boolean, reflect: true }) checked = false;
  @property({ type: String }) label = '';
  @property({ type: String }) description = '';
  @property({ type: String, reflect: true }) size: MiSwitchSize = 'md';
  @property({ type: String, attribute: 'label-position' }) labelPosition: MiSwitchLabelPosition = 'right';
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: Boolean, reflect: true }) sound = false;

  private toggle(): void {
    if (this.disabled) return;
    this.checked = !this.checked;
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
    const wrapperClasses = [
      'mi-switch',
      this.labelPosition === 'left' ? 'mi-switch--left' : '',
      this.disabled ? 'mi-switch--disabled' : '',
    ]
      .filter(Boolean)
      .join(' ');

    const trackClasses = [
      'mi-track',
      `mi-track--${this.size}`,
      this.checked ? 'mi-track--checked' : '',
    ]
      .filter(Boolean)
      .join(' ');

    return html`
      <div class=${wrapperClasses} @click=${this.toggle}>
        <button
          part="base"
          type="button"
          role="switch"
          class=${trackClasses}
          aria-checked=${this.checked ? 'true' : 'false'}
          aria-label=${this.label || 'Toggle switch'}
          ?disabled=${this.disabled}
          @click=${(e: Event) => {
            e.stopPropagation();
            this.toggle();
          }}
          @blur=${this.handleBlur}
        >
          <span part="thumb" class="mi-thumb"></span>
        </button>

        ${this.label || this.description
          ? html`
              <span class="mi-text">
                ${this.label ? html`<span part="label" class="mi-label">${this.label}</span>` : null}
                ${this.description ? html`<span class="mi-desc">${this.description}</span>` : null}
              </span>
            `
          : html`<slot></slot>`}
      </div>
    `;
  }
}

export function defineMiSwitch(tagName = 'mi-switch'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiSwitchElement);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-switch': MiSwitchElement;
  }
}
