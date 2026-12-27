/**
 * Shared topmost overlay stack for Mimas UI.
 *
 * Ensures pressing Escape when overlays are nested (e.g. `<mi-popover>`,
 * `<mi-select>`, or `<mi-dropdown-menu>` inside `<mi-drawer>` / `<mi-dialog>`)
 * dismisses ONLY the active topmost layer instead of collapsing every parent.
 */

interface OverlayEntry {
  id: symbol;
  onEscape: () => void;
}

const stack: OverlayEntry[] = [];
let listenerAttached = false;

function handleDocumentKeyDown(event: KeyboardEvent): void {
  if (event.key !== 'Escape' || event.defaultPrevented || stack.length === 0) return;
  const top = stack[stack.length - 1];
  if (!top) return;
  event.preventDefault();
  event.stopPropagation();
  top.onEscape();
}

function syncListener(): void {
  if (typeof document === 'undefined') return;
  if (stack.length > 0 && !listenerAttached) {
    document.addEventListener('keydown', handleDocumentKeyDown, true);
    listenerAttached = true;
  } else if (stack.length === 0 && listenerAttached) {
    document.removeEventListener('keydown', handleDocumentKeyDown, true);
    listenerAttached = false;
  }
}

export function pushOverlay(onEscape: () => void): () => void {
  const id = Symbol('mi-overlay');
  stack.push({ id, onEscape });
  syncListener();

  return () => {
    const idx = stack.findIndex((entry) => entry.id === id);
    if (idx !== -1) {
      stack.splice(idx, 1);
      syncListener();
    }
  };
}
