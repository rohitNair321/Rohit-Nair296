import { LitElement, css, html } from 'lit';
import { property, state } from 'lit/decorators.js';
import { positionPointFloating } from '../internal/floating.js';
import { pushOverlay } from '../internal/overlay-stack.js';
import {
  MENU_SHARED_STYLES,
  handleMenuKeyNavigation,
  renderMenuItems,
  toggleMenuItemChecked,
  type MiMenuItem,
  type MiMenuSelectDetail,
} from '../internal/menu-core.js';

/**
 * Mimas UI Context Menu (`<mi-context-menu>`)
 *
 * Right-click context menu on desktop + automatic long-press (~500ms) fallback on touch devices.
 * Shares keyboard navigation, checkbox items, shortcuts, and `overlay-stack` Escape layering
 * with `<mi-dropdown-menu>`.
 */
export class MiContextMenuElement extends LitElement {
  static styles = [
    MENU_SHARED_STYLES,
    css`
      :host {
        display: block;
        font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      }

      .mi-target {
        display: block;
      }
    `,
  ];

  @property({ type: Array }) items: MiMenuItem[] = [];
  @property({ type: Boolean, reflect: true }) open = false;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: String }) label = 'Context menu';

  @state() private point = { x: 0, y: 0 };
  @state() private expandedSubId = '';

  private releaseOverlay?: () => void;
  private longPressTimer?: ReturnType<typeof setTimeout>;
  private touchOrigin?: { x: number; y: number };

  private readonly onOutsidePointerDown = (event: PointerEvent): void => {
    if (!this.open) return;
    if (!event.composedPath().includes(this)) {
      this.setOpen(false);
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
    this.clearLongPress();
    this.releaseOverlay?.();
    this.releaseOverlay = undefined;
    super.disconnectedCallback();
  }

  override updated(changed: Map<string, unknown>): void {
    if (changed.has('open') || changed.has('point')) {
      if (this.open) {
        this.releaseOverlay?.();
        this.releaseOverlay = pushOverlay(() => this.setOpen(false));
        void this.updateComplete.then(() => {
          if (!this.open || !this.isConnected) return;
          const menu = this.shadowRoot?.querySelector<HTMLElement>('.mi-menu');
          if (menu) {
            positionPointFloating(this.point, menu);
            menu.querySelector<HTMLButtonElement>('button.mi-menu-item:not(:disabled)')?.focus();
          }
        });
      } else {
        this.releaseOverlay?.();
        this.releaseOverlay = undefined;
      }
    } else if (changed.has('expandedSubId') && this.open) {
      void this.updateComplete.then(() => {
        if (!this.open || !this.isConnected) return;
        const menu = this.shadowRoot?.querySelector<HTMLElement>('.mi-menu');
        if (menu) positionPointFloating(this.point, menu);
      });
    }
  }

  public setOpen(next: boolean): void {
    if (this.disabled && next) return;
    if (this.open === next) return;
    this.open = next;
    if (!next) this.expandedSubId = '';
    this.dispatchEvent(
      new CustomEvent('mi-open-change', {
        bubbles: false,
        composed: false,
        detail: { open: next },
      })
    );
  }

  private openAt(x: number, y: number): void {
    if (this.disabled) return;
    this.point = { x, y };
    this.expandedSubId = '';
    if (this.open) {
      this.requestUpdate();
    } else {
      this.setOpen(true);
    }
  }

  private handleContextMenu = (event: MouseEvent): void => {
    if (this.disabled) return;
    event.preventDefault();
    this.openAt(event.clientX, event.clientY);
  };

  private handleTouchStart = (event: TouchEvent): void => {
    if (this.disabled || event.touches.length !== 1) return;
    const t = event.touches[0];
    this.touchOrigin = { x: t.clientX, y: t.clientY };
    this.clearLongPress();
    this.longPressTimer = setTimeout(() => {
      if (this.touchOrigin) {
        this.openAt(this.touchOrigin.x, this.touchOrigin.y);
      }
    }, 500);
  };

  private handleTouchMove = (event: TouchEvent): void => {
    if (!this.touchOrigin || event.touches.length !== 1) {
      this.clearLongPress();
      return;
    }
    const t = event.touches[0];
    if (Math.hypot(t.clientX - this.touchOrigin.x, t.clientY - this.touchOrigin.y) > 10) {
      this.clearLongPress();
    }
  };

  private clearLongPress = (): void => {
    if (this.longPressTimer) {
      clearTimeout(this.longPressTimer);
      this.longPressTimer = undefined;
    }
  };

  private handleSelect = (item: MiMenuItem): void => {
    if (item.disabled) return;
    let selectedItem = item;
    let nextChecked = item.checked;
    if (item.type === 'checkbox') {
      const toggled = toggleMenuItemChecked(this.items ?? [], item.id);
      this.items = toggled.items;
      if (toggled.updatedItem) {
        selectedItem = toggled.updatedItem;
        nextChecked = toggled.updatedItem.checked;
      }
    }
    const detail: MiMenuSelectDetail = { id: selectedItem.id, item: selectedItem, checked: nextChecked };
    this.dispatchEvent(
      new CustomEvent<MiMenuSelectDetail>('mi-select', {
        bubbles: true,
        composed: true,
        detail,
      })
    );
    if (item.type !== 'checkbox') {
      this.setOpen(false);
    }
  };

  private handleKeyDown = (event: KeyboardEvent): void => {
    if (!this.open) return;
    const menu = this.shadowRoot?.querySelector<HTMLElement>('.mi-menu') ?? null;
    handleMenuKeyNavigation(event, menu);
  };

  override render() {
    return html`
      <div
        class="mi-target"
        part="target"
        @contextmenu=${this.handleContextMenu}
        @touchstart=${this.handleTouchStart}
        @touchmove=${this.handleTouchMove}
        @touchend=${this.clearLongPress}
        @touchcancel=${this.clearLongPress}
      >
        <slot></slot>
      </div>

      ${this.open
        ? html`
            <div
              part="menu"
              class="mi-menu"
              role="menu"
              aria-label=${this.label}
              tabindex="-1"
              @keydown=${this.handleKeyDown}
            >
              ${renderMenuItems(this.items ?? [], {
                expandedSubId: this.expandedSubId,
                onSelect: this.handleSelect,
                onToggleSub: (id) => {
                  this.expandedSubId = this.expandedSubId === id ? '' : id;
                },
              })}
            </div>
          `
        : null}
    `;
  }
}

export function defineMiContextMenu(tagName = 'mi-context-menu'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiContextMenuElement);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mi-context-menu': MiContextMenuElement;
  }
}
