import { LitElement, css, html } from 'lit';
import { property, state } from 'lit/decorators.js';

export type MiHoverCardPlacement = 'top' | 'bottom' | 'left' | 'right';

/**
 * Mimas UI Hover Card (`<mi-hover-card>`)
 *
 * Rich interactive detail popup revealed on hover or keyboard focus, with a
 * cursor-safe delay bridge so users can interact with buttons/links inside the popup.
 */
export class MiHoverCardElement extends LitElement {
  static styles = css`
    :host {
      position: relative;
      display: inline-block;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    .mi-trigger {
      display: inline-flex;
      align-items: center;
      cursor: pointer;
    }

    .mi-popover {
      position: absolute;
      z-index: var(--mi-z-popover, 1300);
      min-width: 240px;
      max-width: 340px;
      padding: 14px 16px;
      border-radius: var(--mi-radius-lg, 14px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text, #0F172A);
      box-shadow: var(--mi-shadow-lg, 0 16px 40px rgba(15, 23, 42, 0.22));
      font-size: 0.84rem;
      line-height: 1.5;
      animation: mi-hc-in 160ms cubic-bezier(0.2, 0.9, 0.25, 1);
    }

    .mi-popover--bottom { top: calc(100% + 10px); left: 50%; transform: translateX(-50%); }
    .mi-popover--top { bottom: calc(100% + 10px); left: 50%; transform: translateX(-50%); }
    .mi-popover--right { left: calc(100% + 10px); top: 50%; transform: translateY(-50%); }
    .mi-popover--left { right: calc(100% + 10px); top: 50%; transform: translateY(-50%); }

    @keyframes mi-hc-in {
      from { opacity: 0; filter: blur(2px); }
      to { opacity: 1; filter: blur(0); }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-popover { animation: none; }
    }
  `;

  @property({ type: String, reflect: true }) placement: MiHoverCardPlacement = 'bottom';
  @property({ type: Number, attribute: 'open-delay' }) openDelay = 160;
  @property({ type: Number, attribute: 'close-delay' }) closeDelay = 200;
  @property({ type: String }) width = '290px';

  @state() private isOpen = false;
  private timer: number | null = null;

  override disconnectedCallback(): void {
    this.clearTimer();
    super.disconnectedCallback();
  }

  private clearTimer(): void {
    if (this.timer !== null) {
      window.clearTimeout(this.timer);
      this.timer = null;
    }
  }

  private scheduleOpen(): void {
    this.clearTimer();
    this.timer = window.setTimeout(() => {
      this.isOpen = true;
      this.dispatchEvent(new CustomEvent('mi-open-change', { bubbles: true, composed: true, detail: { open: true } }));
    }, this.openDelay);
  }

  private scheduleClose(): void {
    this.clearTimer();
    this.timer = window.setTimeout(() => {
      this.isOpen = false;
      this.dispatchEvent(new CustomEvent('mi-open-change', { bubbles: true, composed: true, detail: { open: false } }));
    }, this.closeDelay);
  }

  override render() {
    return html`
      <span
        class="mi-trigger"
        part="trigger"
        @mouseenter=${this.scheduleOpen}
        @mouseleave=${this.scheduleClose}
        @focusin=${this.scheduleOpen}
        @focusout=${this.scheduleClose}
      >
        <slot></slot>
      </span>
      ${this.isOpen
        ? html`
            <div
              part="content"
              class=${`mi-popover mi-popover--${this.placement}`}
              style=${`width: ${this.width};`}
              role="dialog"
              @mouseenter=${this.scheduleOpen}
              @mouseleave=${this.scheduleClose}
            >
              <slot name="content"></slot>
            </div>
          `
        : null}
    `;
  }
}

export function defineMiHoverCard(tagName = 'mi-hover-card'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiHoverCardElement);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-hover-card': MiHoverCardElement;
  }
}
