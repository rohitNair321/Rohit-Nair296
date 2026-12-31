import { LitElement, html, css } from 'lit';
import { property } from 'lit/decorators.js';
import { defaultTrueBooleanConverter } from '../internal/converters.js';

export type MiBadgeVariant = 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';
export type MiBadgeAppearance = 'soft' | 'solid' | 'outline';
export type MiBadgeSize = 'sm' | 'md';

/**
 * Mimas UI Badge (`<mi-badge>`)
 *
 * WCAG 2.2 AA contrast-audited status & label pill with optional live pulse dot and dismiss action.
 */
export class MiBadgeElement extends LitElement {
  static styles = css`
    :host {
      display: inline-flex;
      vertical-align: middle;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    .mi-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-weight: 600;
      line-height: 1;
      border-radius: var(--mi-radius-sm, 6px);
      border: 1px solid transparent;
      white-space: nowrap;
    }

    .mi-badge--pill {
      border-radius: 9999px;
    }

    .mi-badge--sm {
      height: 22px;
      padding: 0 8px;
      font-size: 0.7rem;
    }

    .mi-badge--md {
      height: 26px;
      padding: 0 10px;
      font-size: 0.75rem;
    }

    /* Soft variants (WCAG AA pill pairs) */
    .mi-badge--soft.mi-badge--primary {
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #6D28D9);
    }
    .mi-badge--soft.mi-badge--success {
      background: var(--mi-success-bg, #DCFCE7);
      color: var(--mi-success-text, #15803D);
    }
    .mi-badge--soft.mi-badge--warning {
      background: var(--mi-warning-bg, #FEF3C7);
      color: var(--mi-warning-text, #B45309);
    }
    .mi-badge--soft.mi-badge--danger {
      background: var(--mi-danger-bg, #FEE2E2);
      color: var(--mi-danger-text, #B91C1C);
    }
    .mi-badge--soft.mi-badge--info {
      background: var(--mi-info-bg, #E0F2FE);
      color: var(--mi-info-text, #0369A1);
    }
    .mi-badge--soft.mi-badge--neutral {
      background: var(--mi-surface-alt, #F1F5F9);
      color: var(--mi-text-secondary, #334155);
    }

    /* Solid variants */
    .mi-badge--solid.mi-badge--primary {
      background: var(--mi-primary, #7C3AED);
      color: var(--mi-primary-fg, #FFFFFF);
    }
    .mi-badge--solid.mi-badge--success {
      background: #15803D;
      color: #FFFFFF;
    }
    .mi-badge--solid.mi-badge--warning {
      background: #B45309;
      color: #FFFFFF;
    }
    .mi-badge--solid.mi-badge--danger {
      background: var(--mi-danger, #DC2626);
      color: var(--mi-danger-fg, #FFFFFF);
    }
    .mi-badge--solid.mi-badge--info {
      background: #0369A1;
      color: #FFFFFF;
    }
    .mi-badge--solid.mi-badge--neutral {
      background: var(--mi-text, #0F172A);
      color: var(--mi-background, #FFFFFF);
    }

    /* Outline variants */
    .mi-badge--outline {
      background: transparent;
    }
    .mi-badge--outline.mi-badge--primary {
      border-color: var(--mi-primary, #7C3AED);
      color: var(--mi-primary-text, #6D28D9);
    }
    .mi-badge--outline.mi-badge--success {
      border-color: var(--mi-success, #16A34A);
      color: var(--mi-success-text, #15803D);
    }
    .mi-badge--outline.mi-badge--warning {
      border-color: var(--mi-warning, #D97706);
      color: var(--mi-warning-text, #B45309);
    }
    .mi-badge--outline.mi-badge--danger {
      border-color: var(--mi-danger, #DC2626);
      color: var(--mi-danger-text, #B91C1C);
    }
    .mi-badge--outline.mi-badge--info {
      border-color: var(--mi-info, #0284C7);
      color: var(--mi-info-text, #0369A1);
    }
    .mi-badge--outline.mi-badge--neutral {
      border-color: var(--mi-border-strong, #CBD5E1);
      color: var(--mi-text-secondary, #334155);
    }

    .mi-dot {
      position: relative;
      width: 6px;
      height: 6px;
      border-radius: 9999px;
      background: currentColor;
    }

    .mi-dot--pulse::after {
      content: '';
      position: absolute;
      inset: -2px;
      border-radius: 9999px;
      background: currentColor;
      opacity: 0.55;
      animation: mi-ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
    }

    @keyframes mi-ping {
      75%, 100% {
        transform: scale(2.1);
        opacity: 0;
      }
    }

    .mi-dismiss {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 14px;
      height: 14px;
      margin-right: -3px;
      padding: 0;
      border: none;
      border-radius: 9999px;
      background: transparent;
      color: currentColor;
      opacity: 0.72;
      cursor: pointer;
    }

    .mi-dismiss:hover {
      opacity: 1;
      background: rgba(15, 23, 42, 0.1);
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-dot--pulse::after {
        animation: none;
      }
    }

    @media (pointer: coarse) {
      .mi-dismiss {
        min-width: 28px;
        min-height: 28px;
      }
    }
  `;

  @property({ type: String, reflect: true }) variant: MiBadgeVariant = 'primary';
  @property({ type: String, reflect: true }) appearance: MiBadgeAppearance = 'soft';
  @property({ type: String, reflect: true }) size: MiBadgeSize = 'md';
  @property({ reflect: true, converter: defaultTrueBooleanConverter }) pill = true;
  @property({ type: Boolean, reflect: true }) dot = false;
  @property({ type: Boolean, reflect: true }) pulse = false;
  @property({ type: Boolean, reflect: true }) dismissible = false;

  private handleDismiss(): void {
    this.dispatchEvent(new CustomEvent('mi-dismiss', { bubbles: true, composed: true }));
  }

  override render() {
    const cls = [
      'mi-badge',
      `mi-badge--${this.appearance}`,
      `mi-badge--${this.variant}`,
      `mi-badge--${this.size}`,
      this.pill ? 'mi-badge--pill' : '',
    ]
      .filter(Boolean)
      .join(' ');

    return html`
      <span part="base" class=${cls}>
        ${this.dot || this.pulse
          ? html`<span class=${this.pulse ? 'mi-dot mi-dot--pulse' : 'mi-dot'} aria-hidden="true"></span>`
          : null}
        <slot></slot>
        ${this.dismissible
          ? html`
              <button type="button" class="mi-dismiss" aria-label="Dismiss badge" @click=${this.handleDismiss}>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            `
          : null}
      </span>
    `;
  }
}

export function defineMiBadge(tagName = 'mi-badge'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiBadgeElement);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-badge': MiBadgeElement;
  }
}
