import { LitElement, html, css } from 'lit';
import { property, state } from 'lit/decorators.js';

export type MiTooltipPlacement = 'top' | 'bottom' | 'left' | 'right';

/**
 * Mimas UI Tooltip (`<mi-tooltip>`)
 *
 * Accessible hover & keyboard focus tooltip with `top/bottom/left/right` placement
 * and Escape dismissal.
 */
export class MiTooltipElement extends LitElement {
  static styles = css`
    :host {
      display: inline-flex;
      position: relative;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    .mi-trigger {
      display: inline-flex;
    }

    .mi-tip {
      position: absolute;
      z-index: var(--mi-z-tooltip, 1200);
      padding: 6px 10px;
      border-radius: 8px;
      background: #0F172A;
      color: #F8FAFC;
      border: 1px solid rgba(148, 163, 184, 0.24);
      font-size: 0.75rem;
      font-weight: 500;
      line-height: 1.35;
      white-space: nowrap;
      pointer-events: none;
      box-shadow: 0 8px 24px rgba(15, 23, 42, 0.28);
      opacity: 0;
      transition: opacity 140ms ease, transform 140ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    .mi-tip--visible {
      opacity: 1;
    }

    .mi-tip--top {
      bottom: calc(100% + 8px);
      left: 50%;
      transform: translateX(-50%) translateY(3px);
    }
    .mi-tip--top.mi-tip--visible {
      transform: translateX(-50%) translateY(0);
    }

    .mi-tip--bottom {
      top: calc(100% + 8px);
      left: 50%;
      transform: translateX(-50%) translateY(-3px);
    }
    .mi-tip--bottom.mi-tip--visible {
      transform: translateX(-50%) translateY(0);
    }

    .mi-tip--left {
      right: calc(100% + 8px);
      top: 50%;
      transform: translateY(-50%) translateX(3px);
    }
    .mi-tip--left.mi-tip--visible {
      transform: translateY(-50%) translateX(0);
    }

    .mi-tip--right {
      left: calc(100% + 8px);
      top: 50%;
      transform: translateY(-50%) translateX(-3px);
    }
    .mi-tip--right.mi-tip--visible {
      transform: translateY(-50%) translateX(0);
    }
  `;

  private readonly tipId = `mi-tip-${Math.random().toString(36).slice(2, 9)}`;
  private timer?: ReturnType<typeof setTimeout>;

  @property({ type: String }) content = '';
  @property({ type: String, reflect: true }) placement: MiTooltipPlacement = 'top';
  @property({ type: Number }) delay = 120;
  @property({ type: Boolean, reflect: true }) disabled = false;

  @state() private visible = false;

  override disconnectedCallback(): void {
    if (this.timer) clearTimeout(this.timer);
    super.disconnectedCallback();
  }

  private show(): void {
    if (this.disabled || !this.content) return;
    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.visible = true;
    }, this.delay);
  }

  private hide(): void {
    if (this.timer) clearTimeout(this.timer);
    this.visible = false;
  }

  private onKeyDown(e: KeyboardEvent): void {
    if (e.key === 'Escape') this.hide();
  }

  override render() {
    const cls = [
      'mi-tip',
      `mi-tip--${this.placement}`,
      this.visible ? 'mi-tip--visible' : '',
    ]
      .filter(Boolean)
      .join(' ');

    return html`
      <span
        class="mi-trigger"
        aria-describedby=${this.visible ? this.tipId : ''}
        @mouseenter=${this.show}
        @mouseleave=${this.hide}
        @focusin=${this.show}
        @focusout=${this.hide}
        @keydown=${this.onKeyDown}
      >
        <slot></slot>
      </span>
      ${this.content
        ? html`<span part="base" id=${this.tipId} role="tooltip" class=${cls}>${this.content}</span>`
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
