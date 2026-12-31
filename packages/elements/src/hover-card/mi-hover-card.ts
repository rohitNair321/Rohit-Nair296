import { LitElement, css, html } from 'lit';
import { property, state } from 'lit/decorators.js';
import { autoUpdateFloating } from '../internal/floating.js';
import { pushOverlay } from '../internal/overlay-stack.js';
import { defaultTrueBooleanConverter, sanitizeCssDimension } from '../internal/converters.js';

export type MiHoverCardPlacement = 'top' | 'bottom' | 'left' | 'right';

/**
 * Mimas UI Hover Card (`<mi-hover-card>`)
 *
 * Rich interactive detail popup revealed on hover or desktop keyboard focus,
 * using viewport-clamped fixed floating positioning so it never overflows
 * mobile viewports, and avoiding sticky-open traps on touch taps.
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
      position: fixed;
      top: 0;
      left: 0;
      z-index: var(--mi-z-popover, 1300);
      max-width: calc(100vw - 16px);
      max-height: calc(100dvh - 24px);
      overflow-y: auto;
      overflow-wrap: break-word;
      padding: 14px 16px;
      border-radius: var(--mi-radius-lg, 14px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text, #0F172A);
      box-shadow: var(--mi-shadow-lg, 0 16px 40px rgba(15, 23, 42, 0.22));
      font-size: 0.84rem;
      line-height: 1.5;
      box-sizing: border-box;
      animation: mi-hc-in 160ms cubic-bezier(0.2, 0.9, 0.25, 1);
    }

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
  @property({ attribute: 'open-on-focus', converter: defaultTrueBooleanConverter }) openOnFocus = true;
  @property({ attribute: 'disable-on-touch', converter: defaultTrueBooleanConverter }) disableOnTouch = true;

  @state() private isOpen = false;
  private timer: number | null = null;
  private lastTouchTime = 0;
  private cleanupFloating?: () => void;
  private cleanupOverlay?: () => void;
  private outsidePointerHandler?: (e: PointerEvent) => void;

  override disconnectedCallback(): void {
    this.clearTimer();
    this.teardownOpenEffects();
    super.disconnectedCallback();
  }

  override updated(changed: Map<string, unknown>): void {
    if (changed.has('isOpen')) {
      if (this.isOpen) {
        this.setupOpenEffects();
      } else {
        this.teardownOpenEffects();
      }
    } else if ((changed.has('placement') || changed.has('width')) && this.isOpen) {
      this.rebindFloating();
    }
  }

  private get safeWidth(): string {
    return sanitizeCssDimension(this.width, '290px');
  }

  private isTouchEnvironment(): boolean {
    if (Date.now() - this.lastTouchTime < 800) return true;
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
    return window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  }

  private clearTimer(): void {
    if (this.timer !== null && typeof window !== 'undefined') {
      window.clearTimeout(this.timer);
      this.timer = null;
    }
  }

  private setupOpenEffects(): void {
    this.teardownOpenEffects();
    this.cleanupOverlay = pushOverlay(() => this.closeImmediate());

    if (typeof document !== 'undefined') {
      this.outsidePointerHandler = (e: PointerEvent) => {
        const path = e.composedPath();
        if (path.includes(this)) return;
        this.closeImmediate();
      };
      document.addEventListener('pointerdown', this.outsidePointerHandler, true);
    }

    this.rebindFloating();
  }

  private rebindFloating(): void {
    this.cleanupFloating?.();
    this.cleanupFloating = undefined;
    const trigger = this.shadowRoot?.querySelector<HTMLElement>('.mi-trigger');
    const panel = this.shadowRoot?.querySelector<HTMLElement>('.mi-popover');
    if (trigger && panel) {
      const w = this.safeWidth;
      panel.style.width = w === 'auto' ? 'auto' : `min(${w}, calc(100vw - 16px))`;
      this.cleanupFloating = autoUpdateFloating(trigger, panel, {
        placement: this.placement,
        offset: 8,
        viewportPadding: 8,
      });
    }
  }

  private teardownOpenEffects(): void {
    this.cleanupFloating?.();
    this.cleanupFloating = undefined;
    this.cleanupOverlay?.();
    this.cleanupOverlay = undefined;
    if (this.outsidePointerHandler && typeof document !== 'undefined') {
      document.removeEventListener('pointerdown', this.outsidePointerHandler, true);
      this.outsidePointerHandler = undefined;
    }
  }

  private setOpen(next: boolean): void {
    if (this.isOpen === next) return;
    this.isOpen = next;
    this.dispatchEvent(
      new CustomEvent('mi-open-change', {
        bubbles: false,
        composed: false,
        detail: { open: next },
      })
    );
  }

  private closeImmediate(): void {
    this.clearTimer();
    this.setOpen(false);
  }

  private handlePointerDown(e: PointerEvent): void {
    const isTouchLike = e.pointerType === 'touch' || e.pointerType === 'pen';
    if (isTouchLike) {
      this.lastTouchTime = Date.now();
      if (this.disableOnTouch && this.isOpen) {
        this.closeImmediate();
      }
    } else if (e.pointerType === 'mouse') {
      this.lastTouchTime = 0;
    }
  }

  private handlePointerUp(e: PointerEvent): void {
    if (e.pointerType === 'touch' || e.pointerType === 'pen') {
      this.lastTouchTime = Date.now();
    }
  }

  private handlePointerEnter(e: PointerEvent): void {
    if (e.pointerType === 'mouse') {
      this.lastTouchTime = 0;
      this.scheduleOpen();
      return;
    }
    if (e.pointerType === 'touch' || e.pointerType === 'pen') {
      this.lastTouchTime = Date.now();
      if (this.disableOnTouch) return;
    }
    if (this.disableOnTouch && this.isTouchEnvironment()) return;
    this.scheduleOpen();
  }

  private handleFocusIn(): void {
    if (!this.openOnFocus) return;
    if (this.disableOnTouch && this.isTouchEnvironment()) return;
    this.scheduleOpen();
  }

  private handleFocusOut(e: FocusEvent): void {
    const related = e.relatedTarget as Node | null;
    if (related && (this.contains(related) || this.shadowRoot?.contains(related))) {
      return;
    }
    this.scheduleClose();
  }

  private scheduleOpen(): void {
    this.clearTimer();
    if (typeof window === 'undefined') return;
    const delay = Number.isFinite(this.openDelay) ? Math.max(0, this.openDelay) : 160;
    this.timer = window.setTimeout(() => {
      this.setOpen(true);
    }, delay);
  }

  private scheduleClose(): void {
    this.clearTimer();
    if (typeof window === 'undefined') return;
    const delay = Number.isFinite(this.closeDelay) ? Math.max(0, this.closeDelay) : 200;
    this.timer = window.setTimeout(() => {
      this.setOpen(false);
    }, delay);
  }

  override render() {
    return html`
      <span
        class="mi-trigger"
        part="trigger"
        @pointerdown=${this.handlePointerDown}
        @pointerup=${this.handlePointerUp}
        @pointerenter=${this.handlePointerEnter}
        @mouseleave=${this.scheduleClose}
        @focusin=${this.handleFocusIn}
        @focusout=${this.handleFocusOut}
      >
        <slot></slot>
      </span>
      ${this.isOpen
        ? html`
            <div
              part="content"
              class="mi-popover"
              role="dialog"
              aria-label="Details"
              @mouseenter=${this.scheduleOpen}
              @mouseleave=${this.scheduleClose}
              @focusin=${this.scheduleOpen}
              @focusout=${this.handleFocusOut}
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
