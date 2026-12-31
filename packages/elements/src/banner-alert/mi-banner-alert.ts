import { LitElement, css, html } from 'lit';
import { property, state } from 'lit/decorators.js';

export type MiBannerAlertVariant = 'info' | 'success' | 'warning' | 'danger' | 'neutral';
export type MiBannerAlertAppearance = 'soft' | 'solid' | 'accent';

/**
 * Mimas UI Inline Banner Alert (`<mi-banner-alert>`)
 *
 * Non-modal contextual alert message with WCAG 2.2 AA contrast tokens,
 * built-in status SVG glyph, action slot, and optional dismissible button.
 */
export class MiBannerAlertElement extends LitElement {
  static styles = css`
    :host {
      display: block;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    .mi-alert {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 13px 15px;
      border-radius: var(--mi-radius-lg, 12px);
      border: 1px solid transparent;
      font-size: 0.875rem;
      line-height: 1.5;
    }

    .mi-alert--accent {
      border-left-width: 4px;
    }

    /* Soft */
    .mi-alert--soft.mi-v--info, .mi-alert--accent.mi-v--info {
      background: var(--mi-info-bg, #E0F2FE); color: var(--mi-info-text, #075985); border-color: color-mix(in srgb, var(--mi-info, #0284C7) 35%, transparent);
    }
    .mi-alert--soft.mi-v--success, .mi-alert--accent.mi-v--success {
      background: var(--mi-success-bg, #DCFCE7); color: var(--mi-success-text, #15803D); border-color: color-mix(in srgb, var(--mi-success, #16A34A) 35%, transparent);
    }
    .mi-alert--soft.mi-v--warning, .mi-alert--accent.mi-v--warning {
      background: var(--mi-warning-bg, #FEF3C7); color: var(--mi-warning-text, #B45309); border-color: color-mix(in srgb, var(--mi-warning, #D97706) 35%, transparent);
    }
    .mi-alert--soft.mi-v--danger, .mi-alert--accent.mi-v--danger {
      background: var(--mi-danger-bg, #FEE2E2); color: var(--mi-danger-text, #B91C1C); border-color: color-mix(in srgb, var(--mi-danger, #DC2626) 35%, transparent);
    }
    .mi-alert--soft.mi-v--neutral, .mi-alert--accent.mi-v--neutral {
      background: var(--mi-surface-alt, #F1F5F9); color: var(--mi-text, #0F172A); border-color: var(--mi-border, #E2E8F0);
    }

    /* Solid */
    .mi-alert--solid.mi-v--info { background: #0369A1; color: #FFFFFF; }
    .mi-alert--solid.mi-v--success { background: #15803D; color: #FFFFFF; }
    .mi-alert--solid.mi-v--warning { background: #B45309; color: #FFFFFF; }
    .mi-alert--solid.mi-v--danger { background: #DC2626; color: #FFFFFF; }
    .mi-alert--solid.mi-v--neutral { background: #334155; color: #FFFFFF; }

    .mi-icon {
      display: inline-flex;
      margin-top: 2px;
      flex-shrink: 0;
    }

    .mi-body {
      flex: 1;
      min-width: 0;
    }

    .mi-title {
      font-weight: 700;
      margin: 0 0 2px;
    }

    .mi-desc {
      margin: 0;
    }

    .mi-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
    }

    .mi-dismiss {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 26px;
      height: 26px;
      border: none;
      border-radius: 6px;
      background: transparent;
      color: currentColor;
      opacity: 0.75;
      cursor: pointer;
    }

    .mi-dismiss:hover { opacity: 1; background: rgba(15, 23, 42, 0.08); }

    @media (pointer: coarse) {
      .mi-dismiss {
        width: 44px;
        height: 44px;
      }
    }
  `;

  @property({ type: String, reflect: true }) variant: MiBannerAlertVariant = 'info';
  @property({ type: String, reflect: true }) appearance: MiBannerAlertAppearance = 'soft';
  @property({ type: String }) title = '';
  @property({ type: String }) message = '';
  @property({ type: Boolean }) dismissible = false;

  @state() private dismissed = false;

  private renderGlyph() {
    if (this.variant === 'success') {
      return html`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`;
    }
    if (this.variant === 'warning') {
      return html`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/></svg>`;
    }
    if (this.variant === 'danger') {
      return html`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/></svg>`;
    }
    return html`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>`;
  }

  private handleDismiss(): void {
    this.dismissed = true;
    this.dispatchEvent(new CustomEvent('mi-dismiss', { bubbles: true, composed: true }));
  }

  override render() {
    if (this.dismissed) return null;

    return html`
      <div
        part="base"
        class=${`mi-alert mi-alert--${this.appearance} mi-v--${this.variant}`}
        role=${this.variant === 'danger' || this.variant === 'warning' ? 'alert' : 'status'}
      >
        <span class="mi-icon" aria-hidden="true">${this.renderGlyph()}</span>
        <div class="mi-body">
          ${this.title ? html`<div class="mi-title">${this.title}</div>` : null}
          <div class="mi-desc">${this.message}<slot></slot></div>
        </div>
        <div class="mi-actions">
          <slot name="action"></slot>
          ${this.dismissible
            ? html`
                <button type="button" class="mi-dismiss" aria-label="Dismiss alert" @click=${this.handleDismiss}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
                </button>
              `
            : null}
        </div>
      </div>
    `;
  }
}

export function defineMiBannerAlert(tagName = 'mi-banner-alert'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiBannerAlertElement);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-banner-alert': MiBannerAlertElement;
  }
}
