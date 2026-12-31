import { LitElement, css, html } from 'lit';
import { property, state } from 'lit/decorators.js';
import { defaultTrueBooleanConverter, sanitizeCssDimension } from '../internal/converters.js';

export type MiSplitOrientation = 'horizontal' | 'vertical';

export interface MiSplitResizeDetail {
  position: number;
}

/**
 * Mimas UI Resizable Split Pane (`<mi-split-pane>`)
 *
 * Draggable two-panel workbench (ideal for AI artifacts, coding interviews,
 * and Resume-vs-JD side-by-side comparison) with pointer-capture smooth resize,
 * full WAI-ARIA `role="separator"` keyboard controls, double-click 50% reset,
 * and automatic mobile vertical stacking (`<= 640px` container width).
 *
 * @slot start - Left (or top) pane content
 * @slot end - Right (or bottom) pane content
 * @csspart base - Outer bordered split shell
 * @csspart start - Start pane container
 * @csspart handle - Interactive draggable separator
 * @csspart end - End pane container
 */
export class MiSplitPaneElement extends LitElement {
  static override styles = css`
    :host {
      display: block;
      width: 100%;
      min-width: 0;
      max-width: 100%;
      box-sizing: border-box;
      container-type: inline-size;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
    }

    .mi-split {
      position: relative;
      display: flex;
      width: 100%;
      height: var(--_mi-split-h, 420px);
      min-width: 0;
      max-width: 100%;
      box-sizing: border-box;
      border-radius: var(--mi-radius-xl, 14px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      overflow: hidden;
    }

    .mi-split--horizontal {
      flex-direction: row;
    }

    .mi-split--vertical {
      flex-direction: column;
    }

    .mi-split--dragging {
      user-select: none;
    }

    .mi-pane {
      min-width: 0;
      min-height: 0;
      overflow: auto;
      overscroll-behavior: contain;
      -webkit-overflow-scrolling: touch;
      box-sizing: border-box;
    }

    .mi-pane--start {
      flex: 0 0 var(--_mi-split-pos, 50%);
    }

    .mi-pane--end {
      flex: 1 1 0%;
    }

    .mi-handle {
      position: relative;
      flex: 0 0 auto;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--mi-surface, #F8FAFC);
      border: none;
      padding: 0;
      touch-action: none;
      transition: background-color 140ms ease;
    }

    .mi-split--horizontal > .mi-handle {
      width: 10px;
      cursor: col-resize;
      border-left: 1px solid var(--mi-border, #E2E8F0);
      border-right: 1px solid var(--mi-border, #E2E8F0);
    }

    .mi-split--vertical > .mi-handle {
      height: 10px;
      cursor: row-resize;
      border-top: 1px solid var(--mi-border, #E2E8F0);
      border-bottom: 1px solid var(--mi-border, #E2E8F0);
    }

    .mi-handle:hover,
    .mi-split--dragging > .mi-handle {
      background: var(--mi-primary-soft, #EDE9FE);
    }

    .mi-handle:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: -2px;
      background: var(--mi-primary-soft, #EDE9FE);
    }

    .mi-handle--disabled {
      cursor: default;
      pointer-events: none;
      opacity: 0.5;
    }

    .mi-grip {
      border-radius: 999px;
      background: var(--mi-border-strong, #CBD5E1);
      transition: background-color 140ms ease;
    }

    .mi-split--horizontal .mi-grip {
      width: 3px;
      height: 28px;
    }

    .mi-split--vertical .mi-grip {
      width: 28px;
      height: 3px;
    }

    .mi-handle:hover .mi-grip,
    .mi-handle:focus-visible .mi-grip,
    .mi-split--dragging .mi-grip {
      background: var(--mi-primary, #7C3AED);
    }

    @media (pointer: coarse) {
      .mi-split--horizontal > .mi-handle {
        width: 16px;
      }
      .mi-split--vertical > .mi-handle {
        height: 16px;
      }
    }

    @container (max-width: 640px) {
      .mi-split--horizontal.mi-split--stack {
        flex-direction: column;
        height: auto;
      }
      .mi-split--horizontal.mi-split--stack > .mi-pane--start {
        flex: 0 0 auto;
        width: 100%;
        border-bottom: 1px solid var(--mi-border, #E2E8F0);
      }
      .mi-split--horizontal.mi-split--stack > .mi-pane--end {
        flex: 0 0 auto;
        width: 100%;
      }
      .mi-split--horizontal.mi-split--stack > .mi-handle {
        display: none;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-handle, .mi-grip { transition: none; }
    }
  `;

  @property({ type: String, reflect: true }) orientation: MiSplitOrientation = 'horizontal';
  @property({ type: Number }) position = 50;
  @property({ type: Number }) min = 15;
  @property({ type: Number }) max = 85;
  @property({ type: String }) height = '420px';
  @property({ attribute: 'stack-on-mobile', converter: defaultTrueBooleanConverter }) stackOnMobile = true;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: String }) label = 'Resize panels';

  @state() private dragging = false;
  private activePointerId: number | null = null;

  private clamp(val: number): number {
    const lo = Number.isFinite(this.min) ? Math.max(5, Math.min(90, this.min)) : 15;
    const hi = Number.isFinite(this.max) ? Math.max(lo, Math.min(95, this.max)) : 85;
    const n = Number.isFinite(val) ? val : 50;
    return Math.round(Math.max(lo, Math.min(hi, n)) * 10) / 10;
  }

  private setPosition(next: number): void {
    const clamped = this.clamp(next);
    if (clamped === this.position) return;
    this.position = clamped;
    this.dispatchEvent(
      new CustomEvent<MiSplitResizeDetail>('mi-resize', {
        bubbles: true,
        composed: true,
        detail: { position: clamped },
      })
    );
  }

  private onPointerDown = (e: PointerEvent): void => {
    if (this.disabled) return;
    const handle = e.currentTarget as HTMLElement;
    this.dragging = true;
    this.activePointerId = e.pointerId;
    handle.setPointerCapture?.(e.pointerId);
    e.preventDefault();
  };

  private onPointerMove = (e: PointerEvent): void => {
    if (!this.dragging || this.activePointerId !== e.pointerId) return;
    const shell = this.shadowRoot?.querySelector<HTMLElement>('.mi-split');
    if (!shell) return;
    const rect = shell.getBoundingClientRect();
    if (this.orientation === 'horizontal') {
      if (rect.width <= 0) return;
      const pct = ((e.clientX - rect.left) / rect.width) * 100;
      this.setPosition(pct);
    } else {
      if (rect.height <= 0) return;
      const pct = ((e.clientY - rect.top) / rect.height) * 100;
      this.setPosition(pct);
    }
  };

  private onPointerUp = (e: PointerEvent): void => {
    if (this.activePointerId !== e.pointerId) return;
    const handle = e.currentTarget as HTMLElement;
    if (handle.hasPointerCapture?.(e.pointerId)) {
      handle.releasePointerCapture(e.pointerId);
    }
    this.dragging = false;
    this.activePointerId = null;
  };

  private onKeyDown = (e: KeyboardEvent): void => {
    if (this.disabled) return;
    const step = e.shiftKey ? 10 : 2;
    const isH = this.orientation === 'horizontal';
    if ((isH && e.key === 'ArrowLeft') || (!isH && e.key === 'ArrowUp')) {
      e.preventDefault();
      this.setPosition(this.position - step);
    } else if ((isH && e.key === 'ArrowRight') || (!isH && e.key === 'ArrowDown')) {
      e.preventDefault();
      this.setPosition(this.position + step);
    } else if (e.key === 'Home') {
      e.preventDefault();
      this.setPosition(this.min);
    } else if (e.key === 'End') {
      e.preventDefault();
      this.setPosition(this.max);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      this.setPosition(50);
    }
  };

  private onDoubleClick = (): void => {
    if (this.disabled) return;
    this.setPosition(50);
  };

  override render() {
    const safeH = sanitizeCssDimension(this.height, '420px');
    const pos = this.clamp(this.position);
    const cls = [
      'mi-split',
      `mi-split--${this.orientation}`,
      this.stackOnMobile ? 'mi-split--stack' : '',
      this.dragging ? 'mi-split--dragging' : '',
    ]
      .filter(Boolean)
      .join(' ');
    const startStyle = `--_mi-split-pos: ${pos}%;`;
    const shellStyle = safeH ? `--_mi-split-h: ${safeH};` : '';

    return html`
      <div part="base" class=${cls} style=${shellStyle}>
        <div part="start" class="mi-pane mi-pane--start" style=${startStyle}>
          <slot name="start"></slot>
        </div>
        <div
          part="handle"
          class="mi-handle ${this.disabled ? 'mi-handle--disabled' : ''}"
          role="separator"
          tabindex=${this.disabled ? -1 : 0}
          aria-label=${this.label || 'Resize panels'}
          aria-orientation=${this.orientation === 'horizontal' ? 'vertical' : 'horizontal'}
          aria-valuemin=${this.clamp(this.min)}
          aria-valuemax=${this.clamp(this.max)}
          aria-valuenow=${Math.round(pos)}
          @pointerdown=${this.onPointerDown}
          @pointermove=${this.onPointerMove}
          @pointerup=${this.onPointerUp}
          @pointercancel=${this.onPointerUp}
          @keydown=${this.onKeyDown}
          @dblclick=${this.onDoubleClick}
        >
          <span class="mi-grip" aria-hidden="true"></span>
        </div>
        <div part="end" class="mi-pane mi-pane--end">
          <slot name="end"></slot>
        </div>
      </div>
    `;
  }
}

export function defineMiSplitPane(tagName = 'mi-split-pane'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiSplitPaneElement);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mi-split-pane': MiSplitPaneElement;
  }
}
