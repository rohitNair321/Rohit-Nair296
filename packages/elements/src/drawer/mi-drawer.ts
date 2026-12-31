import { LitElement, css, html } from 'lit';
import { property } from 'lit/decorators.js';
import { createFocusTrap } from '@mimas-ui/core';
import { pushOverlay } from '../internal/overlay-stack.js';
import { defaultTrueBooleanConverter } from '../internal/converters.js';

export type MiDrawerSide = 'right' | 'left' | 'top' | 'bottom';
export type MiDrawerSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

/**
 * Mimas UI Drawer (`<mi-drawer>`)
 *
 * Slide-over panel opening cleanly from `right`, `left`, `top`, or `bottom`,
 * with frosted backdrop, focus trap, Escape/backdrop dismissal, and `--mi-z-drawer`.
 */
export class MiDrawerElement extends LitElement {
  static styles = css`
    :host {
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    .mi-backdrop {
      position: fixed;
      inset: 0;
      z-index: var(--mi-z-drawer, 1400);
      display: flex;
      background: rgba(7, 11, 20, 0.56);
      backdrop-filter: blur(5px);
      -webkit-backdrop-filter: blur(5px);
      animation: mi-drawer-fade 160ms ease;
    }

    .mi-backdrop--right { justify-content: flex-end; align-items: stretch; }
    .mi-backdrop--left { justify-content: flex-start; align-items: stretch; }
    .mi-backdrop--top { justify-content: stretch; align-items: flex-start; }
    .mi-backdrop--bottom { justify-content: stretch; align-items: flex-end; }

    .mi-sheet {
      display: flex;
      flex-direction: column;
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text, #0F172A);
      border: 1px solid var(--mi-border, #E2E8F0);
      box-shadow: var(--mi-shadow-lg, 0 20px 56px rgba(0, 0, 0, 0.3));
      overflow: hidden;
      box-sizing: border-box;
    }

    .mi-sheet--right {
      height: 100dvh;
      max-width: min(92vw, 100%);
      padding-right: env(safe-area-inset-right, 0px);
      border-right: none;
      border-radius: var(--mi-radius-xl, 16px) 0 0 var(--mi-radius-xl, 16px);
      animation: mi-slide-right 220ms cubic-bezier(0.2, 0.9, 0.25, 1);
    }

    .mi-sheet--left {
      height: 100dvh;
      max-width: min(92vw, 100%);
      padding-left: env(safe-area-inset-left, 0px);
      border-left: none;
      border-radius: 0 var(--mi-radius-xl, 16px) var(--mi-radius-xl, 16px) 0;
      animation: mi-slide-left 220ms cubic-bezier(0.2, 0.9, 0.25, 1);
    }

    .mi-sheet--top {
      width: 100vw;
      max-height: 85dvh;
      border-top: none;
      border-radius: 0 0 var(--mi-radius-xl, 16px) var(--mi-radius-xl, 16px);
      animation: mi-slide-top 220ms cubic-bezier(0.2, 0.9, 0.25, 1);
    }

    .mi-sheet--bottom {
      width: 100vw;
      max-height: 85dvh;
      border-bottom: none;
      border-radius: var(--mi-radius-xl, 16px) var(--mi-radius-xl, 16px) 0 0;
      animation: mi-slide-bottom 220ms cubic-bezier(0.2, 0.9, 0.25, 1);
    }

    .mi-sheet--right.mi-size--sm, .mi-sheet--left.mi-size--sm { width: 320px; }
    .mi-sheet--right.mi-size--md, .mi-sheet--left.mi-size--md { width: 440px; }
    .mi-sheet--right.mi-size--lg, .mi-sheet--left.mi-size--lg { width: 640px; }
    .mi-sheet--right.mi-size--xl, .mi-sheet--left.mi-size--xl { width: 880px; }
    .mi-sheet--right.mi-size--full, .mi-sheet--left.mi-size--full { width: 100%; max-width: 100%; border-radius: 0; }

    .mi-sheet--top.mi-size--sm, .mi-sheet--bottom.mi-size--sm { height: 240px; }
    .mi-sheet--top.mi-size--md, .mi-sheet--bottom.mi-size--md { height: 380px; }
    .mi-sheet--top.mi-size--lg, .mi-sheet--bottom.mi-size--lg { height: 540px; }
    .mi-sheet--top.mi-size--xl, .mi-sheet--bottom.mi-size--xl { height: 72dvh; }
    .mi-sheet--top.mi-size--full, .mi-sheet--bottom.mi-size--full { height: 100dvh; max-height: 100dvh; border-radius: 0; }

    .mi-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 14px;
      padding: 18px 20px 14px;
      border-bottom: 1px solid var(--mi-border, #E2E8F0);
    }

    .mi-sheet--right .mi-header,
    .mi-sheet--left .mi-header,
    .mi-sheet--top .mi-header {
      padding-top: calc(18px + env(safe-area-inset-top, 0px));
    }

    .mi-title {
      margin: 0;
      font-size: 1.05rem;
      font-weight: 700;
    }

    .mi-desc {
      margin: 4px 0 0;
      font-size: 0.8125rem;
      color: var(--mi-text-muted, #64748B);
    }

    .mi-close {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border: none;
      border-radius: 8px;
      background: transparent;
      color: var(--mi-text-muted, #64748B);
      cursor: pointer;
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
      flex: 1;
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
      padding: 14px 20px calc(14px + env(safe-area-inset-bottom, 0px));
      border-top: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FBFF);
    }

    @media (pointer: coarse) {
      .mi-close {
        width: 44px;
        height: 44px;
      }
    }

    @keyframes mi-drawer-fade { from { opacity: 0; } to { opacity: 1; } }
    @keyframes mi-slide-right { from { transform: translateX(100%); } to { transform: translateX(0); } }
    @keyframes mi-slide-left { from { transform: translateX(-100%); } to { transform: translateX(0); } }
    @keyframes mi-slide-top { from { transform: translateY(-100%); } to { transform: translateY(0); } }
    @keyframes mi-slide-bottom { from { transform: translateY(100%); } to { transform: translateY(0); } }

    @media (prefers-reduced-motion: reduce) {
      .mi-backdrop, .mi-sheet { animation: none; }
    }
  `;

  @property({ type: Boolean, reflect: true }) open = false;
  @property({ type: String, reflect: true }) side: MiDrawerSide = 'right';
  @property({ type: String, reflect: true }) size: MiDrawerSize = 'md';
  @property({ type: String }) title = '';
  @property({ type: String }) description = '';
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
          const sheet = this.shadowRoot?.querySelector<HTMLElement>('.mi-sheet');
          if (sheet) {
            this.releaseFocusTrap?.();
            this.releaseFocusTrap = createFocusTrap(sheet);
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
    this.dispatchEvent(new CustomEvent('mi-close', { bubbles: false, composed: false, detail: { reason } }));
  }

  override render() {
    if (!this.open) return null;

    return html`
      <div
        part="backdrop"
        class=${`mi-backdrop mi-backdrop--${this.side}`}
        @click=${(e: MouseEvent) => {
          if (this.closeOnBackdrop && e.target === e.currentTarget) this.requestClose('backdrop');
        }}
      >
        <aside
          part="base"
          class=${`mi-sheet mi-sheet--${this.side} mi-size--${this.size}`}
          role="dialog"
          aria-modal="true"
          aria-label=${this.title || 'Drawer'}
        >
          <div part="header" class="mi-header">
            <div>
              ${this.title ? html`<h2 class="mi-title">${this.title}</h2>` : html`<slot name="header"></slot>`}
              ${this.description ? html`<p class="mi-desc">${this.description}</p>` : null}
            </div>
            ${this.closable
              ? html`
                  <button type="button" class="mi-close" aria-label="Close drawer" @click=${() => this.requestClose('close-button')}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  </button>
                `
              : null}
          </div>
          <div part="body" class="mi-body"><slot></slot></div>
          <div part="footer" class="mi-footer"><slot name="footer"></slot></div>
        </aside>
      </div>
    `;
  }
}

export function defineMiDrawer(tagName = 'mi-drawer'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiDrawerElement);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-drawer': MiDrawerElement;
  }
}
