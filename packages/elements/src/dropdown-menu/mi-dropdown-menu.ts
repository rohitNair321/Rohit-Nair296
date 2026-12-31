import { LitElement, css, html } from 'lit';
import { property, state } from 'lit/decorators.js';
import { autoUpdateFloating, type MiFloatingPlacement } from '../internal/floating.js';
import { pushOverlay } from '../internal/overlay-stack.js';
import { defaultTrueBooleanConverter } from '../internal/converters.js';
import {
  MENU_SHARED_STYLES,
  handleMenuKeyNavigation,
  renderMenuItems,
  toggleMenuItemChecked,
  type MiMenuItem,
  type MiMenuSelectDetail,
} from '../internal/menu-core.js';

export type { MiMenuItem, MiMenuSelectDetail };

/**
 * Mimas UI Dropdown Menu (`<mi-dropdown-menu>`)
 *
 * Accessible command/action menu with icons, keyboard shortcuts, checkboxes,
 * separators, destructive actions, and 1-level expandable sub-groups.
 * Uses viewport-aware fixed positioning to escape `overflow: hidden/auto` containers.
 */
export class MiDropdownMenuElement extends LitElement {
  static styles = [
    MENU_SHARED_STYLES,
    css`
      :host {
        display: inline-block;
        font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      }

      .mi-trigger-wrap {
        display: inline-flex;
        align-items: center;
      }
    `,
  ];

  @property({ type: Array }) items: MiMenuItem[] = [];
  @property({ type: Boolean, reflect: true }) open = false;
  @property({ type: String }) placement: MiFloatingPlacement = 'bottom-start';
  @property({ type: Number }) offset = 6;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ attribute: 'close-on-select', converter: defaultTrueBooleanConverter }) closeOnSelect = true;
  @property({ type: String }) label = 'Actions menu';

  @state() private expandedSubId = '';

  private cleanupFloating?: () => void;
  private releaseOverlay?: () => void;
  private previouslyFocused: HTMLElement | null = null;

  private readonly onOutsidePointerDown = (event: PointerEvent): void => {
    if (!this.open) return;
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
    this.teardownOpen();
    super.disconnectedCallback();
  }

  override updated(changed: Map<string, unknown>): void {
    if (changed.has('open') || changed.has('placement') || changed.has('offset')) {
      if (this.open) {
        this.setupOpen();
      } else {
        this.teardownOpen();
      }
    }
  }

  private setupOpen(): void {
    this.teardownOpen();
    this.expandedSubId = '';
    if (typeof document !== 'undefined') {
      this.previouslyFocused = document.activeElement as HTMLElement | null;
    }
    this.releaseOverlay = pushOverlay(() => this.setOpen(false, true));
    void this.updateComplete.then(() => {
      if (!this.open || !this.isConnected) return;
      const anchor = this.shadowRoot?.querySelector<HTMLElement>('.mi-trigger-wrap');
      const menu = this.shadowRoot?.querySelector<HTMLElement>('.mi-menu');
      if (anchor && menu) {
        this.cleanupFloating = autoUpdateFloating(anchor, menu, {
          placement: this.placement,
          offset: this.offset,
        });
        menu.querySelector<HTMLButtonElement>('button.mi-menu-item:not(:disabled)')?.focus();
      }
    });
  }

  private teardownOpen(): void {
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

    if (this.closeOnSelect && item.type !== 'checkbox') {
      this.setOpen(false, true);
    }
  };

  private handleKeyDown = (event: KeyboardEvent): void => {
    if (!this.open) return;
    const menu = this.shadowRoot?.querySelector<HTMLElement>('.mi-menu') ?? null;
    handleMenuKeyNavigation(event, menu);
  };

  override render() {
    return html`
      <span
        class="mi-trigger-wrap"
        part="trigger"
        @click=${() => !this.disabled && this.setOpen(!this.open, false)}
      >
        <slot name="trigger"></slot>
      </span>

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

export function defineMiDropdownMenu(tagName = 'mi-dropdown-menu'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiDropdownMenuElement);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mi-dropdown-menu': MiDropdownMenuElement;
  }
}
