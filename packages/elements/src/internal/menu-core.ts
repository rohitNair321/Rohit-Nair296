import { css, html, nothing, type TemplateResult } from 'lit';

export type MiMenuItemType = 'item' | 'separator' | 'label' | 'checkbox';

export interface MiMenuItem {
  id: string;
  label?: string;
  description?: string;
  type?: MiMenuItemType;
  shortcut?: string;
  icon?: string;
  disabled?: boolean;
  danger?: boolean;
  checked?: boolean;
  children?: MiMenuItem[];
}

export interface MiMenuSelectDetail {
  id: string;
  item: MiMenuItem;
  checked?: boolean;
}

export const MENU_SHARED_STYLES = css`
  .mi-menu {
    position: fixed;
    top: 0;
    left: 0;
    min-width: 210px;
    max-width: min(320px, calc(100vw - 16px));
    max-height: min(380px, calc(100dvh - 24px));
    overflow-y: auto;
    padding: 6px;
    border-radius: var(--mi-radius-lg, 12px);
    border: 1px solid var(--mi-border, #E2E8F0);
    background: var(--mi-background, #FFFFFF);
    color: var(--mi-text, #0F172A);
    box-shadow: var(--mi-shadow-lg, 0 14px 36px rgb(15 23 42 / 16%));
    z-index: var(--mi-z-popover, 1300);
    outline: none;
    box-sizing: border-box;
    animation: mi-menu-in 120ms cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  @keyframes mi-menu-in {
    from { opacity: 0; transform: translateY(-4px) scale(0.98); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }

  @media (prefers-reduced-motion: reduce) {
    .mi-menu { animation: none; }
  }

  .mi-menu-label {
    padding: 6px 10px 4px;
    font-size: 0.7rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--mi-text-muted, #475569);
  }

  .mi-menu-sep {
    height: 1px;
    margin: 5px 4px;
    background: var(--mi-border, #E2E8F0);
  }

  .mi-menu-item {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 8px 10px;
    min-height: 36px;
    border: none;
    border-radius: var(--mi-radius-md, 8px);
    background: transparent;
    color: var(--mi-text, #0F172A);
    font-family: inherit;
    font-size: 0.84rem;
    font-weight: 500;
    text-align: left;
    cursor: pointer;
    box-sizing: border-box;
    transition: background-color 110ms ease, color 110ms ease;
  }

  .mi-menu-item:hover:not(:disabled),
  .mi-menu-item:focus-visible:not(:disabled),
  .mi-menu-item--active:not(:disabled) {
    background: var(--mi-surface-alt, #F1F5F9);
    outline: none;
  }

  .mi-menu-item:focus-visible {
    box-shadow: inset 0 0 0 2px var(--mi-focus-ring, #A78BFA);
  }

  .mi-menu-item--danger {
    color: var(--mi-danger-text, #B91C1C);
  }

  .mi-menu-item--danger:hover:not(:disabled),
  .mi-menu-item--danger:focus-visible:not(:disabled) {
    background: var(--mi-danger-bg, #FEE2E2);
  }

  .mi-menu-item:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  .mi-menu-left {
    display: flex;
    align-items: center;
    gap: 9px;
    min-width: 0;
    flex: 1;
  }

  .mi-menu-text {
    display: flex;
    flex-direction: column;
    gap: 1px;
    min-width: 0;
  }

  .mi-menu-title {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .mi-menu-desc {
    font-size: 0.72rem;
    font-weight: 400;
    color: var(--mi-text-muted, #475569);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .mi-menu-check {
    width: 15px;
    height: 15px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 4px;
    border: 1.5px solid var(--mi-border-strong, #CBD5E1);
    color: var(--mi-primary-fg, #FFFFFF);
    flex-shrink: 0;
  }

  .mi-menu-check--on {
    border-color: var(--mi-primary, #7C3AED);
    background: var(--mi-primary, #7C3AED);
  }

  .mi-menu-kbd {
    font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
    font-size: 0.7rem;
    padding: 1px 5px;
    border-radius: 5px;
    border: 1px solid var(--mi-border, #E2E8F0);
    background: var(--mi-surface, #F8FAFC);
    color: var(--mi-text-muted, #475569);
    flex-shrink: 0;
  }

  .mi-menu-sub {
    padding-left: 14px;
    margin-top: 2px;
    border-left: 2px solid var(--mi-border, #E2E8F0);
    margin-left: 14px;
  }

  @media (pointer: coarse) {
    .mi-menu-item {
      min-height: 44px;
      padding: 10px 12px;
    }
  }
`;

/**
 * Immutably clones menu items and flips `checked` on the matched item id
 * (supports 1-level nested children without mutating frozen consumer state).
 */
export function toggleMenuItemChecked(
  items: MiMenuItem[],
  targetId: string
): { items: MiMenuItem[]; updatedItem?: MiMenuItem } {
  let updatedItem: MiMenuItem | undefined;
  const next = items.map((entry) => {
    if (entry.id === targetId) {
      const cloned: MiMenuItem = { ...entry, checked: !entry.checked };
      updatedItem = cloned;
      return cloned;
    }
    if (Array.isArray(entry.children) && entry.children.length > 0) {
      const sub = toggleMenuItemChecked(entry.children, targetId);
      if (sub.updatedItem) {
        updatedItem = sub.updatedItem;
        return { ...entry, children: sub.items };
      }
    }
    return entry;
  });
  return { items: next, updatedItem };
}

export function renderMenuItems(
  items: MiMenuItem[],
  opts: {
    expandedSubId: string;
    onSelect: (item: MiMenuItem) => void;
    onToggleSub: (id: string) => void;
  }
): TemplateResult[] {
  return items.map((item) => {
    const type = item.type ?? 'item';
    if (type === 'separator') {
      return html`<div class="mi-menu-sep" role="separator"></div>`;
    }
    if (type === 'label') {
      return html`<div class="mi-menu-label" role="presentation">${item.label}</div>`;
    }
    const hasSub = Array.isArray(item.children) && item.children.length > 0;
    const isSubOpen = hasSub && opts.expandedSubId === item.id;
    const isCheckbox = type === 'checkbox';

    return html`
      <div>
        <button
          part="item"
          type="button"
          class=${`mi-menu-item ${item.danger ? 'mi-menu-item--danger' : ''}`}
          role=${isCheckbox ? 'menuitemcheckbox' : 'menuitem'}
          aria-checked=${isCheckbox ? (item.checked ? 'true' : 'false') : nothing}
          aria-expanded=${hasSub ? (isSubOpen ? 'true' : 'false') : nothing}
          ?disabled=${Boolean(item.disabled)}
          @click=${() => (hasSub ? opts.onToggleSub(item.id) : opts.onSelect(item))}
        >
          <span class="mi-menu-left">
            ${isCheckbox
              ? html`<span class=${`mi-menu-check ${item.checked ? 'mi-menu-check--on' : ''}`} aria-hidden="true">
                  ${item.checked
                    ? html`<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`
                    : null}
                </span>`
              : null}
            <span class="mi-menu-text">
              <span class="mi-menu-title">${item.label ?? item.id}</span>
              ${item.description ? html`<span class="mi-menu-desc">${item.description}</span>` : null}
            </span>
          </span>
          ${hasSub
            ? html`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style=${`transform: rotate(${isSubOpen ? '90deg' : '0deg'}); transition: transform 120ms ease;`} aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`
            : item.shortcut
              ? html`<kbd class="mi-menu-kbd">${item.shortcut}</kbd>`
              : null}
        </button>
        ${isSubOpen
          ? html`<div class="mi-menu-sub" role="group">
              ${renderMenuItems(item.children!, {
                expandedSubId: '',
                onSelect: opts.onSelect,
                onToggleSub: () => {},
              })}
            </div>`
          : null}
      </div>
    `;
  });
}

export function handleMenuKeyNavigation(event: KeyboardEvent, container: HTMLElement | null): void {
  if (!container) return;
  const buttons = Array.from(container.querySelectorAll<HTMLButtonElement>('button.mi-menu-item:not(:disabled)'));
  if (buttons.length === 0) return;

  const activeEl = (container.getRootNode() as ShadowRoot | Document).activeElement as HTMLElement | null;
  const idx = buttons.indexOf(activeEl as HTMLButtonElement);

  if (event.key === 'ArrowDown') {
    event.preventDefault();
    buttons[(idx + 1) % buttons.length]?.focus();
  } else if (event.key === 'ArrowUp') {
    event.preventDefault();
    buttons[idx <= 0 ? buttons.length - 1 : idx - 1]?.focus();
  } else if (event.key === 'Home') {
    event.preventDefault();
    buttons[0]?.focus();
  } else if (event.key === 'End') {
    event.preventDefault();
    buttons[buttons.length - 1]?.focus();
  } else if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const ch = event.key.toLowerCase();
    const match = buttons.find((b, i) => i > idx && b.textContent?.trim().toLowerCase().startsWith(ch))
      ?? buttons.find((b) => b.textContent?.trim().toLowerCase().startsWith(ch));
    match?.focus();
  }
}
