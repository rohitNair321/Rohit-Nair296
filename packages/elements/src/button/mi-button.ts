import { LitElement, html, css, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { playMimasSound } from '@mimas-ui/core';

export type MiButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'soft' | 'cancel' | 'danger';
export type MiButtonSize = 'sm' | 'md' | 'lg';
export type MiButtonType = 'button' | 'submit' | 'reset';

/**
 * Mimas UI Button (`<mi-button>`)
 *
 * Cross-framework Web Component built with Lit.
 * - Inherits all `--mi-*` semantic tokens cleanly through Shadow DOM.
 * - Exposes CSS Shadow Parts (`base`, `label`, `spinner`, `prefix`, `suffix`) and
 *   component-level `--mi-btn-*` overrides so consumer CSS never needs `!important`.
 * - Fires a composed `mi-click` event when activated (suppressed when disabled or loading).
 *
 * @slot - Default button label content
 * @slot prefix - Optional leading icon
 * @slot suffix - Optional trailing icon
 * @csspart base - Native <button> element
 * @csspart label - Text wrapper
 * @csspart spinner - Loading indicator SVG
 */
export class MiButtonElement extends LitElement {
  static override shadowRootOptions = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true,
  };

  static styles = css`
    :host {
      display: inline-block;
      vertical-align: middle;
      --mi-btn-font: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      --mi-btn-radius: var(--mi-radius-md, 8px);
      --mi-btn-transition: var(--mi-transition-fast, 150ms cubic-bezier(0.2, 0.8, 0.2, 1));
    }

    :host([full-width]) {
      display: block;
      width: 100%;
    }

    .mi-btn {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      width: 100%;
      box-sizing: border-box;
      margin: 0;
      border: 1px solid transparent;
      border-radius: var(--mi-btn-radius);
      font-family: var(--mi-btn-font);
      font-weight: 500;
      line-height: 1;
      letter-spacing: -0.01em;
      text-decoration: none;
      white-space: nowrap;
      cursor: pointer;
      user-select: none;
      touch-action: manipulation;
      -webkit-tap-highlight-color: transparent;
      transition:
        background-color var(--mi-btn-transition),
        border-color var(--mi-btn-transition),
        color var(--mi-btn-transition),
        box-shadow var(--mi-btn-transition),
        transform var(--mi-btn-transition);
    }

    /* Sizes (40px default matching Mimas spec) */
    .mi-btn--sm {
      height: var(--mi-btn-height, 32px);
      padding: 0 12px;
      font-size: 0.8125rem;
    }

    .mi-btn--md {
      height: var(--mi-btn-height, 40px);
      padding: 0 16px;
      font-size: 0.875rem;
    }

    .mi-btn--lg {
      height: var(--mi-btn-height, 48px);
      padding: 0 22px;
      font-size: 1rem;
    }

    @media (pointer: coarse) {
      .mi-btn--sm,
      .mi-btn--md {
        min-height: 44px;
      }
    }

    .mi-btn--pill {
      border-radius: var(--mi-radius-full, 9999px);
    }

    .mi-btn--icon-only {
      padding: 0;
    }

    .mi-btn--icon-only.mi-btn--sm {
      width: var(--mi-btn-height, 32px);
    }

    .mi-btn--icon-only.mi-btn--md {
      width: var(--mi-btn-height, 40px);
    }

    .mi-btn--icon-only.mi-btn--lg {
      width: var(--mi-btn-height, 48px);
    }

    @media (pointer: coarse) {
      .mi-btn--icon-only.mi-btn--sm,
      .mi-btn--icon-only.mi-btn--md {
        min-width: 44px;
        min-height: 44px;
      }
    }

    /* Variants */
    .mi-btn--primary {
      background: var(--mi-btn-bg, var(--mi-primary, #7C3AED));
      color: var(--mi-btn-color, var(--mi-primary-fg, #FFFFFF));
      box-shadow: var(--mi-shadow-sm, 0 1px 2px rgb(15 23 42 / 6%));
    }

    .mi-btn--primary:hover:not(:disabled) {
      background: var(--mi-btn-bg-hover, var(--mi-primary-hover, #6D28D9));
      box-shadow: 0 6px 18px var(--mi-primary-glow, rgba(124, 58, 237, 0.25));
      transform: translateY(-1px);
    }

    .mi-btn--primary:active:not(:disabled) {
      background: var(--mi-primary-active, #5B21B6);
      transform: translateY(0) scale(0.985);
    }

    .mi-btn--secondary {
      background: var(--mi-btn-bg, var(--mi-surface, #F8FAFC));
      color: var(--mi-btn-color, var(--mi-text, #0F172A));
      border-color: var(--mi-border, #E2E8F0);
      box-shadow: var(--mi-shadow-sm, 0 1px 2px rgb(15 23 42 / 6%));
    }

    .mi-btn--secondary:hover:not(:disabled) {
      background: var(--mi-btn-bg-hover, var(--mi-surface-alt, #F1F5F9));
      border-color: var(--mi-border-strong, #CBD5E1);
      transform: translateY(-1px);
    }

    .mi-btn--secondary:active:not(:disabled) {
      transform: translateY(0) scale(0.985);
    }

    .mi-btn--outline {
      background: var(--mi-btn-bg, transparent);
      color: var(--mi-btn-color, var(--mi-primary-text, #6D28D9));
      border-color: var(--mi-primary, #7C3AED);
    }

    .mi-btn--outline:hover:not(:disabled) {
      background: var(--mi-btn-bg-hover, var(--mi-primary-soft, #EDE9FE));
      transform: translateY(-1px);
    }

    .mi-btn--outline:active:not(:disabled) {
      transform: translateY(0) scale(0.985);
    }

    .mi-btn--soft {
      background: var(--mi-btn-bg, var(--mi-primary-soft, #EDE9FE));
      color: var(--mi-btn-color, var(--mi-primary-text, #6D28D9));
    }

    .mi-btn--soft:hover:not(:disabled) {
      filter: brightness(0.96);
      transform: translateY(-1px);
    }

    .mi-btn--soft:active:not(:disabled) {
      transform: translateY(0) scale(0.985);
    }

    .mi-btn--ghost {
      background: var(--mi-btn-bg, transparent);
      color: var(--mi-btn-color, var(--mi-text-secondary, #334155));
    }

    .mi-btn--ghost:hover:not(:disabled) {
      background: var(--mi-btn-bg-hover, var(--mi-surface-alt, #F1F5F9));
      color: var(--mi-text, #0F172A);
    }

    .mi-btn--ghost:active:not(:disabled) {
      transform: scale(0.985);
    }

    .mi-btn--cancel {
      background: var(--mi-btn-bg, var(--mi-surface-alt, #F1F5F9));
      color: var(--mi-btn-color, var(--mi-text-secondary, #334155));
      border-color: var(--mi-border, #E2E8F0);
    }

    .mi-btn--cancel:hover:not(:disabled) {
      background: var(--mi-btn-bg-hover, var(--mi-danger-bg, #FEE2E2));
      color: var(--mi-danger-text, #B91C1C);
      border-color: color-mix(in srgb, var(--mi-danger, #DC2626) 35%, var(--mi-border, #E2E8F0));
    }

    .mi-btn--cancel:active:not(:disabled) {
      transform: scale(0.985);
    }

    .mi-btn--danger {
      background: var(--mi-btn-bg, var(--mi-danger, #DC2626));
      color: var(--mi-btn-color, #FFFFFF);
      box-shadow: var(--mi-shadow-sm, 0 1px 2px rgb(15 23 42 / 6%));
    }

    .mi-btn--danger:hover:not(:disabled) {
      background: var(--mi-btn-bg-hover, var(--mi-danger-hover, #B91C1C));
      box-shadow: 0 6px 18px rgba(220, 38, 38, 0.24);
      transform: translateY(-1px);
    }

    .mi-btn--danger:active:not(:disabled) {
      transform: translateY(0) scale(0.985);
    }

    /* Accessible Focus Ring (WCAG 2.2 AA) */
    .mi-btn:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    /* Disabled & Loading States */
    .mi-btn:disabled {
      opacity: 0.55;
      cursor: not-allowed;
      transform: none;
      box-shadow: none;
    }

    .mi-btn--loading {
      cursor: progress;
    }

    .mi-btn__content {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      transition: opacity var(--mi-btn-transition);
    }

    .mi-btn--loading .mi-btn__content {
      opacity: 0;
    }

    .mi-btn__spinner {
      position: absolute;
      width: 1em;
      height: 1em;
      animation: mi-spin 0.7s linear infinite;
    }

    @keyframes mi-spin {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(360deg);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-btn,
      .mi-btn__content {
        transition: none;
      }
      .mi-btn:hover:not(:disabled),
      .mi-btn:active:not(:disabled) {
        transform: none;
      }
    }
  `;

  @property({ type: String, reflect: true })
  variant: MiButtonVariant = 'primary';

  @property({ type: String, reflect: true })
  size: MiButtonSize = 'md';

  @property({ type: String })
  type: MiButtonType = 'button';

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: Boolean, reflect: true })
  loading = false;

  @property({ type: Boolean, reflect: true })
  pill = false;

  @property({ type: Boolean, reflect: true, attribute: 'icon-only' })
  iconOnly = false;

  @property({ type: Boolean, reflect: true, attribute: 'full-width' })
  fullWidth = false;

  @property({ type: Boolean, reflect: true })
  sound = false;

  @property({ type: String, attribute: 'aria-label' })
  override ariaLabel: string | null = null;

  private handleFocus(event: FocusEvent): void {
    this.dispatchEvent(new CustomEvent('mi-focus', { bubbles: true, composed: true, detail: { originalEvent: event } }));
  }

  private handleBlur(event: FocusEvent): void {
    this.dispatchEvent(new CustomEvent('mi-blur', { bubbles: true, composed: true, detail: { originalEvent: event } }));
  }

  private handleClick(event: MouseEvent): void {
    if (this.disabled || this.loading) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    if (this.sound) {
      playMimasSound('click');
    }

    const clickEvent = new CustomEvent('mi-click', {
      bubbles: true,
      composed: true,
      cancelable: true,
      detail: { originalEvent: event },
    });
    this.dispatchEvent(clickEvent);

    if (clickEvent.defaultPrevented) return;

    if (this.type === 'submit') {
      const form = this.closest('form');
      if (form) {
        if (typeof form.requestSubmit === 'function') {
          form.requestSubmit();
        } else {
          form.submit();
        }
      }
    } else if (this.type === 'reset') {
      this.closest('form')?.reset();
    }
  }

  override render() {
    const classes = [
      'mi-btn',
      `mi-btn--${this.variant}`,
      `mi-btn--${this.size}`,
      this.pill ? 'mi-btn--pill' : '',
      this.iconOnly ? 'mi-btn--icon-only' : '',
      this.loading ? 'mi-btn--loading' : '',
    ]
      .filter(Boolean)
      .join(' ');

    return html`
      <button
        part="base"
        class=${classes}
        type=${this.type}
        ?disabled=${this.disabled || this.loading}
        aria-busy=${this.loading ? 'true' : 'false'}
        aria-label=${this.ariaLabel || nothing}
        @click=${this.handleClick}
        @focus=${this.handleFocus}
        @blur=${this.handleBlur}
      >
        ${this.loading
          ? html`
              <svg
                part="spinner"
                class="mi-btn__spinner"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  stroke="currentColor"
                  stroke-opacity="0.25"
                  stroke-width="3"
                />
                <path
                  d="M21 12a9 9 0 0 0-9-9"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                />
              </svg>
            `
          : null}
        <span part="label" class="mi-btn__content">
          <slot name="prefix"></slot>
          <slot></slot>
          <slot name="suffix"></slot>
        </span>
      </button>
    `;
  }
}

export function defineMiButton(tagName = 'mi-button'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiButtonElement);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-button': MiButtonElement;
  }
}
