import { LitElement, css, html } from 'lit';
import { property } from 'lit/decorators.js';
import { autoUpdateFloating, type MiFloatingPlacement } from '../internal/floating.js';
import { pushOverlay } from '../internal/overlay-stack.js';
import { defaultTrueBooleanConverter, sanitizeCssDimension } from '../internal/converters.js';

export type MiPopoverPlacement = MiFloatingPlacement;

/**
 * Mimas UI Popover (`<mi-popover>`)
 *
 * Click-triggered interactive floating panel (for filter bars, inline quick-edit forms,
 * confirm popovers, and composed `<mi-date-picker>`). Escapes `overflow: hidden/auto`
 * containers via fixed viewport positioning + flip/shift and integrates with `overlay-stack`.
 */
export class MiPopoverElement extends LitElement {
  static styles = css`
    :host {
      display: inline-block;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    .mi-trigger-wrap {
      display: inline-flex;
      align-items: center;
    }

    .mi-panel {
      position: fixed;
      z-index: var(--mi-z-popover, 1300);
      min-width: 220px;
      max-width: calc(100vw - 16px);
      max-height: calc(100dvh - 24px);
      overflow: auto;
      overscroll-behavior: contain;
      overflow-wrap: break-word;
      border-radius: var(--mi-radius-lg, 12px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text, #0F172A);
      box-shadow: var(--mi-shadow-lg, 0 14px 36px rgb(15 23 42 / 16%));
      box-sizing: border-box;
      animation: mi-pop-in 130ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    @keyframes mi-pop-in {
      from { opacity: 0; transform: translateY(-4px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-panel { animation: none; }
    }

    .mi-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 14px 10px;
      border-bottom: 1px solid var(--mi-border, #E2E8F0);
    }

    .mi-title {
      margin: 0;
      font-size: 0.9rem;
      font-weight: 600;
      color: var(--mi-text, #0F172A);
    }

    .mi-close {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      border: none;
      border-radius: 6px;
      background: transparent;
      color: var(--mi-text-muted, #475569);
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

    @media (pointer: coarse) {
      .mi-close {
        min-width: 44px;
        min-height: 44px;
      }
    }

    .mi-body {
      padding: 14px;
    }

    .mi-footer {
      padding: 10px 14px;
      border-top: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FAFC);
    }

    .mi-footer:empty {
      display: none;
    }
  `;

  @property({ type: Boolean, reflect: true }) open = false;
  @property({ type: String }) placement: MiPopoverPlacement = 'bottom-start';
  @property({ type: Number }) offset = 8;
  @property({ type: String }) width = '';
  @property({ type: String }) title = '';
  @property({ type: Boolean }) closable = false;
  @property({ attribute: 'close-on-outside-click', converter: defaultTrueBooleanConverter }) closeOnOutsideClick = true;
  @property({ attribute: 'close-on-escape', converter: defaultTrueBooleanConverter }) closeOnEscape = true;
  @property({ type: Boolean, reflect: true }) disabled = false;

  private cleanupFloating?: () => void;
  private releaseOverlay?: () => void;
  private previouslyFocused: HTMLElement | null = null;

  private readonly onOutsidePointerDown = (event: PointerEvent): void => {
    if (!this.open || !this.closeOnOutsideClick) return;
    if (!event.composedPath().includes(this)) {
      this.setOpen(false, false);
    }
  };

  override connectedCallback(): void {
    super.connectedCallback();
    if (typeof document !== 'undefined') {
      document.addEventListener('pointerdown', this.onOutsidePointerDown, true);
    }
  }

  override disconnectedCallback(): void {
    if (typeof document !== 'undefined') {
      document.removeEventListener('pointerdown', this.onOutsidePointerDown, true);
    }
    this.teardownOpenState();
    super.disconnectedCallback();
  }

  override updated(changed: Map<string, unknown>): void {
    if (changed.has('open')) {
      if (this.open) {
        this.setupOpenState();
      } else {
        this.teardownOpenState();
      }
    } else if ((changed.has('placement') || changed.has('offset') || changed.has('width')) && this.open) {
      this.rebindFloating();
    }
  }

  private setupOpenState(): void {
    this.teardownOpenState();
    if (typeof document !== 'undefined') {
      this.previouslyFocused = document.activeElement as HTMLElement | null;
    }
    if (this.closeOnEscape) {
      this.releaseOverlay = pushOverlay(() => this.setOpen(false, true));
    }
    this.rebindFloating();
  }

  private rebindFloating(): void {
    this.cleanupFloating?.();
    this.cleanupFloating = undefined;
    if (!this.open || !this.isConnected) return;
    const anchor = this.shadowRoot?.querySelector<HTMLElement>('.mi-trigger-wrap');
    const panel = this.shadowRoot?.querySelector<HTMLElement>('.mi-panel');
    if (anchor && panel) {
      const safeW = sanitizeCssDimension(this.width, '');
      panel.style.width = safeW ? (safeW === 'auto' ? 'auto' : `min(${safeW}, calc(100vw - 16px))`) : '';
      this.cleanupFloating = autoUpdateFloating(anchor, panel, {
        placement: this.placement,
        offset: this.offset,
        viewportPadding: 8,
      });
    }
  }

  private teardownOpenState(): void {
    this.cleanupFloating?.();
    this.cleanupFloating = undefined;
    this.releaseOverlay?.();
    this.releaseOverlay = undefined;
  }

  public setOpen(next: boolean, restoreFocus = false): void {
    if (this.disabled && next) return;
    if (this.open === next) return;
    this.open = next;
    this.dispatchEvent(
      new CustomEvent('mi-open-change', {
        bubbles: false,
        composed: false,
        detail: { open: next },
      })
    );
    this.dispatchEvent(new CustomEvent(next ? 'mi-open' : 'mi-close', { bubbles: false, composed: false }));

    if (!next && restoreFocus) {
      const triggerSlot = this.shadowRoot?.querySelector<HTMLSlotElement>('slot[name="trigger"]');
      const assigned = triggerSlot?.assignedElements({ flatten: true })[0] as HTMLElement | undefined;
      const focusTarget =
        assigned?.matches?.('mi-button, button, a[href], [tabindex]')
          ? assigned
          : assigned?.querySelector<HTMLElement>('mi-button, button, a[href], [tabindex]') ?? this.previouslyFocused;
      focusTarget?.focus?.();
      this.previouslyFocused = null;
    }
  }

  public toggle(): void {
    this.setOpen(!this.open, false);
  }

  private handleTriggerClick = (): void => {
    if (this.disabled) return;
    this.toggle();
  };

  override render() {
    const hasHeader = Boolean(this.title) || this.closable;
    return html`
      <span
        class="mi-trigger-wrap"
        part="trigger"
        @click=${this.handleTriggerClick}
      >
        <slot name="trigger"></slot>
      </span>

      ${this.open
        ? html`
            <div
              part="panel"
              class="mi-panel"
              role="dialog"
              aria-modal="false"
              aria-label=${this.title || 'Popover'}
            >
              ${hasHeader
                ? html`
                    <div part="header" class="mi-header">
                      <h3 class="mi-title">${this.title}</h3>
                      ${this.closable
                        ? html`
                            <button
                              type="button"
                              class="mi-close"
                              aria-label="Close popover"
                              @click=${() => this.setOpen(false, true)}
                            >
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
                            </button>
                          `
                        : null}
                    </div>
                  `
                : html`<slot name="header"></slot>`}
              <div part="body" class="mi-body">
                <slot></slot>
              </div>
              <div part="footer" class="mi-footer">
                <slot name="footer"></slot>
              </div>
            </div>
          `
        : null}
    `;
  }
}

export function defineMiPopover(tagName = 'mi-popover'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiPopoverElement);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mi-popover': MiPopoverElement;
  }
}
