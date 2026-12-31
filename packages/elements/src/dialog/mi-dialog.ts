import { LitElement, html, css } from 'lit';
import { property } from 'lit/decorators.js';
import { createFocusTrap } from '@mimas-ui/core';
import { pushOverlay } from '../internal/overlay-stack.js';
import { defaultTrueBooleanConverter } from '../internal/converters.js';

export type MiDialogSize = 'sm' | 'md' | 'lg' | 'xl';
export type MiDialogPlacement =
  | 'center'
  | 'top'
  | 'bottom'
  | 'top-right'
  | 'top-left'
  | 'bottom-right'
  | 'bottom-left';

/**
 * Mimas UI Dialog (`<mi-dialog>`)
 *
 * Accessible modal dialog with frosted backdrop, flex-centered spring entrance,
 * automatic focus trap, Escape & backdrop dismissal, and configurable `--mi-z-dialog`.
 */
export class MiDialogElement extends LitElement {
  static styles = css`
    :host {
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    .mi-overlay {
      position: fixed;
      inset: 0;
      z-index: var(--mi-z-dialog, 1500);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: max(16px, env(safe-area-inset-top, 0px)) max(16px, env(safe-area-inset-right, 0px))
        max(16px, env(safe-area-inset-bottom, 0px)) max(16px, env(safe-area-inset-left, 0px));
      box-sizing: border-box;
      background: rgba(7, 11, 20, 0.58);
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
      animation: mi-fade-in 160ms ease;
    }

    .mi-panel {
      width: 100%;
      max-height: calc(100dvh - 32px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px));
      display: flex;
      flex-direction: column;
      border-radius: var(--mi-radius-xl, 16px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text, #0F172A);
      box-shadow: var(--mi-shadow-lg, 0 20px 50px rgba(0, 0, 0, 0.28));
      overflow: hidden;
      box-sizing: border-box;
      animation: mi-spring-in 210ms cubic-bezier(0.2, 0.9, 0.3, 1.08);
    }

    .mi-overlay--center { align-items: center; justify-content: center; }
    .mi-overlay--top { align-items: flex-start; justify-content: center; }
    .mi-overlay--bottom { align-items: flex-end; justify-content: center; }
    .mi-overlay--top-right { align-items: flex-start; justify-content: flex-end; }
    .mi-overlay--top-left { align-items: flex-start; justify-content: flex-start; }
    .mi-overlay--bottom-right { align-items: flex-end; justify-content: flex-end; }
    .mi-overlay--bottom-left { align-items: flex-end; justify-content: flex-start; }

    .mi-panel--sm { max-width: 400px; }
    .mi-panel--md { max-width: 540px; }
    .mi-panel--lg { max-width: 740px; }
    .mi-panel--xl { max-width: 960px; }

    .mi-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 16px;
      padding: 18px 20px 14px;
      border-bottom: 1px solid var(--mi-border, #E2E8F0);
    }

    .mi-title-wrap {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .mi-title {
      margin: 0;
      font-size: 1.0625rem;
      font-weight: 700;
      line-height: 1.3;
    }

    .mi-desc {
      margin: 0;
      font-size: 0.8125rem;
      color: var(--mi-text-muted, #64748B);
    }

    .mi-close {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 30px;
      height: 30px;
      border: none;
      border-radius: 8px;
      background: transparent;
      color: var(--mi-text-muted, #64748B);
      cursor: pointer;
      flex-shrink: 0;
      transition: background-color 140ms ease, color 140ms ease;
    }

    .mi-close:hover {
      background: var(--mi-surface-alt, #F1F5F9);
      color: var(--mi-text, #0F172A);
    }

    .mi-close:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-body {
      padding: 18px 20px;
      overflow-y: auto;
      overscroll-behavior: contain;
      -webkit-overflow-scrolling: touch;
      font-size: 0.875rem;
      line-height: 1.6;
      color: var(--mi-text-secondary, #334155);
    }

    .mi-footer {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: flex-end;
      gap: 10px;
      padding: 14px 20px;
      border-top: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FBFF);
    }

    @media (pointer: coarse) {
      .mi-close {
        width: 44px;
        height: 44px;
      }
    }

    @keyframes mi-fade-in {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes mi-spring-in {
      from { opacity: 0; transform: scale(0.94) translateY(8px); }
      to { opacity: 1; transform: scale(1) translateY(0); }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-overlay,
      .mi-panel {
        animation: none;
      }
    }
  `;

  @property({ type: Boolean, reflect: true }) open = false;
  @property({ type: String }) title = '';
  @property({ type: String }) description = '';
  @property({ type: String, reflect: true }) size: MiDialogSize = 'md';
  @property({ type: String, reflect: true }) placement: MiDialogPlacement = 'center';
  @property({ converter: defaultTrueBooleanConverter }) closable = true;
  @property({ attribute: 'close-on-backdrop', converter: defaultTrueBooleanConverter }) closeOnBackdrop = true;
  @property({ attribute: 'close-on-escape', converter: defaultTrueBooleanConverter }) closeOnEscape = true;

  private releaseFocusTrap?: () => void;
  private releaseOverlay?: () => void;

  override updated(changed: Map<string, unknown>): void {
    if (changed.has('open')) {
      if (this.open) {
        this.releaseOverlay?.();
        if (this.closeOnEscape) {
          this.releaseOverlay = pushOverlay(() => this.requestClose('escape'));
        }
        void this.updateComplete.then(() => {
          if (!this.open || !this.isConnected) return;
          const panel = this.shadowRoot?.querySelector<HTMLElement>('.mi-panel');
          if (panel) {
            this.releaseFocusTrap?.();
            this.releaseFocusTrap = createFocusTrap(panel);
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

  private requestClose(reason: 'close-button' | 'backdrop' | 'escape'): void {
    this.open = false;
    this.dispatchEvent(
      new CustomEvent('mi-close', {
        bubbles: false,
        composed: false,
        detail: { reason },
      })
    );
  }

  override render() {
    if (!this.open) return null;

    return html`
      <div
        part="overlay"
        class=${`mi-overlay mi-overlay--${this.placement}`}
        @click=${(e: MouseEvent) => {
          if (this.closeOnBackdrop && e.target === e.currentTarget) {
            this.requestClose('backdrop');
          }
        }}
      >
        <div
          part="base"
          class=${`mi-panel mi-panel--${this.size}`}
          role="dialog"
          aria-modal="true"
          aria-label=${this.title || 'Dialog'}
        >
          <div part="header" class="mi-header">
            <div class="mi-title-wrap">
              ${this.title ? html`<h2 class="mi-title">${this.title}</h2>` : html`<slot name="header"></slot>`}
              ${this.description ? html`<p class="mi-desc">${this.description}</p>` : null}
            </div>
            ${this.closable
              ? html`
                  <button
                    type="button"
                    class="mi-close"
                    aria-label="Close dialog"
                    @click=${() => this.requestClose('close-button')}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  </button>
                `
              : null}
          </div>

          <div part="body" class="mi-body">
            <slot></slot>
          </div>

          <div part="footer" class="mi-footer">
            <slot name="footer"></slot>
          </div>
        </div>
      </div>
    `;
  }
}

export function defineMiDialog(tagName = 'mi-dialog'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiDialogElement);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-dialog': MiDialogElement;
  }
}
