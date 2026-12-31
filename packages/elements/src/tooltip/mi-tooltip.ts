import { LitElement, html, css, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { autoUpdateFloating } from '../internal/floating.js';
import { pushOverlay } from '../internal/overlay-stack.js';
import { defaultTrueBooleanConverter } from '../internal/converters.js';

export type MiTooltipPlacement = 'top' | 'bottom' | 'left' | 'right';

/**
 * Mimas UI Tooltip (`<mi-tooltip>`)
 *
 * Accessible hover & desktop keyboard-focus tooltip powered by viewport-clamped
 * `position: fixed` floating positioning (never clipped by `overflow: hidden`
 * containers or overflowing mobile screens), Escape dismissal, and touch-tap guard.
 */
export class MiTooltipElement extends LitElement {
  static styles = css`
    :host {
      display: inline-flex;
      position: relative;
      max-width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    .mi-trigger {
      display: inline-flex;
      max-width: 100%;
    }

    .mi-tip {
      position: fixed;
      top: 0;
      left: 0;
      z-index: var(--mi-z-tooltip, 1200);
      max-width: min(280px, calc(100vw - 16px));
      padding: 6px 10px;
      border-radius: 8px;
      background: var(--mi-tooltip-bg, #0F172A);
      color: var(--mi-tooltip-fg, #F8FAFC);
      border: 1px solid rgba(148, 163, 184, 0.24);
      font-size: 0.75rem;
      font-weight: 500;
      line-height: 1.4;
      white-space: normal;
      overflow-wrap: break-word;
      pointer-events: none;
      box-shadow: 0 8px 24px rgba(15, 23, 42, 0.28);
      box-sizing: border-box;
      animation: mi-tip-in 130ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    @keyframes mi-tip-in {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-tip { animation: none; }
    }
  `;

  private readonly tipId = `mi-tip-${Math.random().toString(36).slice(2, 9)}`;
  private timer?: ReturnType<typeof setTimeout>;
  private lastTouchTime = 0;
  private cleanupFloating?: () => void;
  private cleanupOverlay?: () => void;

  @property({ type: String }) content = '';
  @property({ type: String, reflect: true }) placement: MiTooltipPlacement = 'top';
  @property({ type: Number }) delay = 120;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ attribute: 'disable-on-touch', converter: defaultTrueBooleanConverter }) disableOnTouch = true;

  @state() private visible = false;

  override disconnectedCallback(): void {
    this.clearTimer();
    this.teardownFloating();
    super.disconnectedCallback();
  }

  override willUpdate(changed: Map<string, unknown>): void {
    if ((changed.has('disabled') || changed.has('content')) && (this.disabled || !this.content)) {
      this.clearTimer();
      this.visible = false;
    }
  }

  override updated(changed: Map<string, unknown>): void {
    if (changed.has('visible')) {
      if (this.visible) {
        this.setupFloating();
      } else {
        this.teardownFloating();
      }
    } else if ((changed.has('placement') || changed.has('content')) && this.visible) {
      this.rebindFloating();
    }
  }

  private clearTimer(): void {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = undefined;
    }
  }

  private isTouchEnvironment(): boolean {
    if (Date.now() - this.lastTouchTime < 800) return true;
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
    return window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  }

  private setupFloating(): void {
    this.teardownFloating();
    this.cleanupOverlay = pushOverlay(() => this.hide());
    this.rebindFloating();
  }

  private rebindFloating(): void {
    this.cleanupFloating?.();
    this.cleanupFloating = undefined;
    const trigger = this.shadowRoot?.querySelector<HTMLElement>('.mi-trigger');
    const tip = this.shadowRoot?.querySelector<HTMLElement>('.mi-tip');
    if (trigger && tip) {
      this.cleanupFloating = autoUpdateFloating(trigger, tip, {
        placement: this.placement,
        offset: 8,
        viewportPadding: 8,
      });
    }
  }

  private teardownFloating(): void {
    this.cleanupFloating?.();
    this.cleanupFloating = undefined;
    this.cleanupOverlay?.();
    this.cleanupOverlay = undefined;
  }

  private handlePointerDown(e: PointerEvent): void {
    if (e.pointerType === 'touch' || e.pointerType === 'pen') {
      this.lastTouchTime = Date.now();
      if (this.disableOnTouch && this.visible) this.hide();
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
      this.show();
      return;
    }
    if (e.pointerType === 'touch' || e.pointerType === 'pen') {
      this.lastTouchTime = Date.now();
      if (this.disableOnTouch) return;
    }
    if (this.disableOnTouch && this.isTouchEnvironment()) return;
    this.show();
  }

  private handleFocusIn(): void {
    if (this.disableOnTouch && this.isTouchEnvironment()) return;
    this.show();
  }

  private show(): void {
    if (this.disabled || !this.content) return;
    this.clearTimer();
    const d = Number.isFinite(this.delay) ? Math.max(0, this.delay) : 120;
    this.timer = setTimeout(() => {
      this.visible = true;
    }, d);
  }

  private hide(): void {
    this.clearTimer();
    this.visible = false;
  }

  private onKeyDown(e: KeyboardEvent): void {
    if (e.key === 'Escape') this.hide();
  }

  override render() {
    return html`
      <span
        class="mi-trigger"
        aria-describedby=${this.visible && this.content ? this.tipId : nothing}
        @pointerdown=${this.handlePointerDown}
        @pointerup=${this.handlePointerUp}
        @pointerenter=${this.handlePointerEnter}
        @mouseleave=${this.hide}
        @focusin=${this.handleFocusIn}
        @focusout=${this.hide}
        @keydown=${this.onKeyDown}
      >
        <slot></slot>
      </span>
      ${this.visible && this.content
        ? html`<span part="base" id=${this.tipId} role="tooltip" class="mi-tip">${this.content}</span>`
        : null}
    `;
  }
}

export function defineMiTooltip(tagName = 'mi-tooltip'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiTooltipElement);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-tooltip': MiTooltipElement;
  }
}
