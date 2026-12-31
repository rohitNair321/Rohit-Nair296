import { LitElement, html, css } from 'lit';
import { property } from 'lit/decorators.js';
import { createFocusTrap, playMimasSound, type MimasSoundType } from '@mimas-ui/core';
import { pushOverlay } from '../internal/overlay-stack.js';
import { defaultTrueBooleanConverter } from '../internal/converters.js';

export type MiAlertVariant = 'success' | 'error' | 'warning' | 'info' | 'confirm';
export type MiAlertConfirmVariant = 'auto' | 'primary' | 'danger' | 'warning' | 'success';

export interface MiAlertOptions {
  variant?: MiAlertVariant;
  /** Confirm button tone. Defaults to `'auto'` (`error` → danger, `warning` → warning amber, others → primary). */
  confirmVariant?: MiAlertConfirmVariant;
  title: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  showCancel?: boolean;
  sound?: boolean;
  closeOnBackdrop?: boolean;
}

/**
 * Mimas UI Sound-Enabled SweetAlert (`<mi-alert>` + `miAlert()`)
 *
 * Graduated & upgraded from PrepAI's SweetAlert-style ConfirmModal:
 * - Animated glowing status halo + SVG glyph
 * - Zero-asset Web Audio procedural sound (`success`, `error`, `warning`, `info`)
 * - Works declaratively as `<mi-alert>` OR imperatively via `await miAlert({ ... })` in Angular, React, Vue & HTML!
 */
export class MiAlertElement extends LitElement {
  static styles = css`
    :host {
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    .mi-overlay {
      position: fixed;
      inset: 0;
      z-index: var(--mi-z-alert, 1600);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: max(16px, env(safe-area-inset-top, 0px)) max(16px, env(safe-area-inset-right, 0px))
        max(16px, env(safe-area-inset-bottom, 0px)) max(16px, env(safe-area-inset-left, 0px));
      box-sizing: border-box;
      background: rgba(7, 11, 20, 0.62);
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
      animation: mi-fade-in 150ms ease;
    }

    .mi-card {
      width: 100%;
      max-width: 420px;
      max-height: calc(100dvh - 32px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px));
      overflow-y: auto;
      overscroll-behavior: contain;
      box-sizing: border-box;
      padding: 28px 24px 24px;
      border-radius: var(--mi-radius-xl, 16px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text, #0F172A);
      box-shadow: var(--mi-shadow-lg, 0 24px 56px rgba(0, 0, 0, 0.32));
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
      animation: mi-alert-spring 240ms cubic-bezier(0.18, 0.96, 0.32, 1.12);
    }

    .mi-halo {
      width: 60px;
      height: 60px;
      border-radius: 9999px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 4px;
      animation: mi-halo-pop 340ms cubic-bezier(0.2, 1.1, 0.35, 1.15);
    }

    .mi-halo--success {
      background: var(--mi-success-bg, #DCFCE7);
      color: var(--mi-success-text, #15803D);
      box-shadow: 0 0 0 8px rgba(34, 197, 94, 0.12);
    }

    .mi-halo--error {
      background: var(--mi-danger-bg, #FEE2E2);
      color: var(--mi-danger-text, #B91C1C);
      box-shadow: 0 0 0 8px rgba(239, 68, 68, 0.12);
    }

    .mi-halo--warning {
      background: var(--mi-warning-bg, #FEF3C7);
      color: var(--mi-warning-text, #B45309);
      box-shadow: 0 0 0 8px rgba(245, 158, 11, 0.12);
    }

    .mi-halo--info {
      background: var(--mi-info-bg, #E0F2FE);
      color: var(--mi-info-text, #0369A1);
      box-shadow: 0 0 0 8px rgba(56, 189, 248, 0.14);
    }

    .mi-halo--confirm {
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #6D28D9);
      box-shadow: 0 0 0 8px var(--mi-primary-glow, rgba(124, 58, 237, 0.16));
    }

    .mi-title {
      margin: 0;
      font-size: 1.125rem;
      font-weight: 700;
      line-height: 1.3;
    }

    .mi-message {
      margin: 0;
      font-size: 0.875rem;
      line-height: 1.55;
      color: var(--mi-text-secondary, #334155);
      max-width: 36ch;
    }

    .mi-actions {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      width: 100%;
      margin-top: 10px;
    }

    .mi-btn {
      flex: 1;
      max-width: 170px;
      height: 40px;
      padding: 0 18px;
      border-radius: var(--mi-radius-md, 8px);
      font-family: inherit;
      font-size: 0.875rem;
      font-weight: 600;
      cursor: pointer;
      transition: transform 140ms ease, filter 140ms ease, background-color 140ms ease;
    }

    .mi-btn:active {
      transform: scale(0.98);
    }

    .mi-btn:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-btn--cancel {
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FBFF);
      color: var(--mi-text, #0F172A);
    }

    .mi-btn--cancel:hover {
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-btn--confirm {
      border: none;
      background: var(--mi-primary, #7C3AED);
      color: var(--mi-primary-fg, #FFFFFF);
    }

    .mi-btn--confirm:hover {
      background: var(--mi-primary-hover, #6D28D9);
    }

    .mi-btn--danger {
      background: var(--mi-danger, #DC2626);
      color: var(--mi-danger-fg, #FFFFFF);
    }

    .mi-btn--danger:hover {
      background: var(--mi-danger-hover, #B91C1C);
    }

    .mi-btn--warning {
      background: var(--mi-alert-warning-bg, #B45309);
      color: var(--mi-alert-warning-fg, #FFFFFF);
    }

    .mi-btn--warning:hover {
      background: var(--mi-alert-warning-hover, #92400E);
    }

    .mi-btn--success {
      background: var(--mi-alert-success-bg, #15803D);
      color: var(--mi-alert-success-fg, #FFFFFF);
    }

    .mi-btn--success:hover {
      background: var(--mi-alert-success-hover, #166534);
    }

    @media (pointer: coarse) {
      .mi-btn {
        min-height: 44px;
      }
    }

    @keyframes mi-fade-in {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes mi-alert-spring {
      from { opacity: 0; transform: scale(0.9) translateY(10px); }
      to { opacity: 1; transform: scale(1) translateY(0); }
    }

    @keyframes mi-halo-pop {
      0% { transform: scale(0.6); opacity: 0; }
      70% { transform: scale(1.08); opacity: 1; }
      100% { transform: scale(1); }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-overlay,
      .mi-card,
      .mi-halo {
        animation: none;
      }
    }
  `;

  @property({ type: Boolean, reflect: true }) open = false;
  @property({ type: String, reflect: true }) variant: MiAlertVariant = 'info';
  @property({ type: String, attribute: 'confirm-variant' }) confirmVariant: MiAlertConfirmVariant = 'auto';
  @property({ type: String }) title = '';
  @property({ type: String }) message = '';
  @property({ type: String, attribute: 'confirm-text' }) confirmText = 'OK';
  @property({ type: String, attribute: 'cancel-text' }) cancelText = 'Cancel';
  @property({ type: Boolean, attribute: 'show-cancel' }) showCancel = false;
  @property({ converter: defaultTrueBooleanConverter }) sound = true;
  @property({ attribute: 'close-on-backdrop', converter: defaultTrueBooleanConverter }) closeOnBackdrop = true;

  private releaseFocusTrap?: () => void;
  private releaseOverlay?: () => void;

  override updated(changed: Map<string, unknown>): void {
    if (changed.has('open')) {
      if (this.open) {
        if (this.sound) {
          const soundMap: Record<MiAlertVariant, MimasSoundType> = {
            success: 'success',
            error: 'error',
            warning: 'warning',
            info: 'info',
            confirm: 'info',
          };
          playMimasSound(soundMap[this.variant]);
        }
        this.releaseOverlay?.();
        this.releaseOverlay = pushOverlay(() => this.handleCancel());
        void this.updateComplete.then(() => {
          if (!this.open || !this.isConnected) return;
          const card = this.shadowRoot?.querySelector<HTMLElement>('.mi-card');
          if (card) {
            this.releaseFocusTrap?.();
            this.releaseFocusTrap = createFocusTrap(card);
          }
        });
      } else {
        this.releaseOverlay?.();
        this.releaseOverlay = undefined;
        this.releaseFocusTrap?.();
        this.releaseFocusTrap = undefined;
      }
    }
  }

  override disconnectedCallback(): void {
    this.releaseOverlay?.();
    this.releaseOverlay = undefined;
    this.releaseFocusTrap?.();
    super.disconnectedCallback();
  }

  private handleConfirm(): void {
    this.open = false;
    this.dispatchEvent(new CustomEvent('mi-confirm', { bubbles: true, composed: true }));
  }

  private handleCancel(): void {
    this.open = false;
    this.dispatchEvent(new CustomEvent('mi-cancel', { bubbles: true, composed: true }));
  }

  private renderIcon() {
    switch (this.variant) {
      case 'success':
        return html`
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        `;
      case 'error':
        return html`
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        `;
      case 'warning':
        return html`
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 9v4" />
            <path d="M12 17h.01" />
            <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          </svg>
        `;
      case 'confirm':
        return html`
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <path d="M12 17h.01" />
          </svg>
        `;
      default:
        return html`
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4" />
            <path d="M12 8h.01" />
          </svg>
        `;
    }
  }

  private resolveConfirmTone(): 'primary' | 'danger' | 'warning' | 'success' {
    if (
      this.confirmVariant === 'primary' ||
      this.confirmVariant === 'danger' ||
      this.confirmVariant === 'warning' ||
      this.confirmVariant === 'success'
    ) {
      return this.confirmVariant;
    }
    if (this.variant === 'error') return 'danger';
    if (this.variant === 'warning') return 'warning';
    return 'primary';
  }

  override render() {
    if (!this.open) return null;
    const tone = this.resolveConfirmTone();
    const confirmClass =
      tone === 'primary' ? 'mi-btn mi-btn--confirm' : `mi-btn mi-btn--confirm mi-btn--${tone}`;

    return html`
      <div
        part="overlay"
        class="mi-overlay"
        @click=${(e: MouseEvent) => {
          if (this.closeOnBackdrop && e.target === e.currentTarget) {
            this.handleCancel();
          }
        }}
      >
        <div part="base" class="mi-card" role="alertdialog" aria-modal="true" aria-label=${this.title}>
          <div part="icon" class=${`mi-halo mi-halo--${this.variant}`} aria-hidden="true">
            ${this.renderIcon()}
          </div>
          <h3 part="title" class="mi-title">${this.title}</h3>
          ${this.message ? html`<p part="message" class="mi-message">${this.message}</p>` : null}
          <slot></slot>
          <div class="mi-actions">
            ${this.showCancel
              ? html`
                  <button type="button" class="mi-btn mi-btn--cancel" @click=${this.handleCancel}>
                    ${this.cancelText}
                  </button>
                `
              : null}
            <button
              type="button"
              class=${confirmClass}
              @click=${this.handleConfirm}
            >
              ${this.confirmText}
            </button>
          </div>
        </div>
      </div>
    `;
  }
}

export function defineMiAlert(tagName = 'mi-alert'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiAlertElement);
  }
}


/**
 * Imperative Promise-based Sound SweetAlert helper.
 * Works identically in Angular, React, Vue, and vanilla JS.
 */
export function miAlert(options: MiAlertOptions): Promise<boolean> {
  if (typeof document === 'undefined') return Promise.resolve(false);
  defineMiAlert();

  return new Promise<boolean>((resolve) => {
    const el = document.createElement('mi-alert') as MiAlertElement;
    el.variant = options.variant ?? 'info';
    el.confirmVariant = options.confirmVariant ?? 'auto';
    el.title = options.title;
    el.message = options.message ?? '';
    el.confirmText = options.confirmText ?? 'OK';
    el.cancelText = options.cancelText ?? 'Cancel';
    el.showCancel = options.showCancel ?? false;
    el.sound = options.sound ?? true;
    el.closeOnBackdrop = options.closeOnBackdrop ?? true;

    const cleanup = (result: boolean) => {
      el.remove();
      resolve(result);
    };

    el.addEventListener('mi-confirm', () => cleanup(true), { once: true });
    el.addEventListener('mi-cancel', () => cleanup(false), { once: true });

    document.body.appendChild(el);
    requestAnimationFrame(() => {
      el.open = true;
    });
  });
}

declare global {
  interface HTMLElementTagNameMap {
    'mi-alert': MiAlertElement;
  }
}
