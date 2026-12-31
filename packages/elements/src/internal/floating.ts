/**
 * Viewport-aware fixed floating positioning engine for Mimas UI.
 *
 * Uses `position: fixed` (plus optional native Top Layer `popover="manual"` when supported)
 * so popovers, dropdown menus, and table row menus cleanly escape `overflow: hidden/auto`
 * ancestors (`<mi-table>`, `<mi-drawer>`, `<mi-dialog>`, `<mi-card>`) and flip/shift
 * automatically at viewport edges.
 */

export type MiFloatingPlacement =
  | 'bottom-start'
  | 'bottom'
  | 'bottom-end'
  | 'top-start'
  | 'top'
  | 'top-end'
  | 'right-start'
  | 'right'
  | 'left-start'
  | 'left';

export interface FloatingOptions {
  placement?: MiFloatingPlacement;
  offset?: number;
  viewportPadding?: number;
  matchWidth?: boolean;
}

export interface FloatingCoords {
  top: number;
  left: number;
  resolvedPlacement: MiFloatingPlacement;
}

export function computeFloatingCoords(
  anchorRect: DOMRect,
  floatingRect: { width: number; height: number },
  options: FloatingOptions = {}
): FloatingCoords {
  const placement = options.placement ?? 'bottom-start';
  const offset = options.offset ?? 6;
  const pad = options.viewportPadding ?? 8;
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;

  let side = placement.split('-')[0] as 'top' | 'bottom' | 'left' | 'right';
  const align = (placement.split('-')[1] as 'start' | 'end' | undefined) ?? 'center';

  // Auto-flip vertical/horizontal side if insufficient space
  if (side === 'bottom' && anchorRect.bottom + offset + floatingRect.height + pad > vh && anchorRect.top - offset - floatingRect.height >= pad) {
    side = 'top';
  } else if (side === 'top' && anchorRect.top - offset - floatingRect.height < pad && anchorRect.bottom + offset + floatingRect.height + pad <= vh) {
    side = 'bottom';
  } else if (side === 'right' && anchorRect.right + offset + floatingRect.width + pad > vw && anchorRect.left - offset - floatingRect.width >= pad) {
    side = 'left';
  } else if (side === 'left' && anchorRect.left - offset - floatingRect.width < pad && anchorRect.right + offset + floatingRect.width + pad <= vw) {
    side = 'right';
  }

  let top = 0;
  let left = 0;

  if (side === 'bottom' || side === 'top') {
    top = side === 'bottom' ? anchorRect.bottom + offset : anchorRect.top - floatingRect.height - offset;
    if (align === 'start') left = anchorRect.left;
    else if (align === 'end') left = anchorRect.right - floatingRect.width;
    else left = anchorRect.left + (anchorRect.width - floatingRect.width) / 2;
  } else {
    left = side === 'right' ? anchorRect.right + offset : anchorRect.left - floatingRect.width - offset;
    if (align === 'start') top = anchorRect.top;
    else if (align === 'end') top = anchorRect.bottom - floatingRect.height;
    else top = anchorRect.top + (anchorRect.height - floatingRect.height) / 2;
  }

  // Clamp cleanly inside viewport padding
  left = Math.max(pad, Math.min(left, vw - floatingRect.width - pad));
  top = Math.max(pad, Math.min(top, vh - floatingRect.height - pad));

  const resolvedPlacement = (align === 'center' ? side : `${side}-${align}`) as MiFloatingPlacement;
  return { top, left, resolvedPlacement };
}

export function positionPointFloating(
  point: { x: number; y: number },
  floatingEl: HTMLElement,
  viewportPadding = 8
): void {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
  const rect = floatingEl.getBoundingClientRect();
  const left = Math.max(viewportPadding, Math.min(point.x, vw - rect.width - viewportPadding));
  const top = Math.max(viewportPadding, Math.min(point.y, vh - rect.height - viewportPadding));
  floatingEl.style.position = 'fixed';
  floatingEl.style.top = `${Math.round(top)}px`;
  floatingEl.style.left = `${Math.round(left)}px`;
}

export function autoUpdateFloating(
  anchorEl: HTMLElement,
  floatingEl: HTMLElement,
  options: FloatingOptions = {}
): () => void {
  const update = () => {
    if (!anchorEl.isConnected || !floatingEl.isConnected) return;
    const anchorRect = anchorEl.getBoundingClientRect();
    if (options.matchWidth) {
      const pad = options.viewportPadding ?? 8;
      const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
      const maxAvailable = Math.max(0, vw - pad * 2);
      const clamped = Math.min(Math.round(anchorRect.width), maxAvailable);
      floatingEl.style.minWidth = `${clamped}px`;
      floatingEl.style.maxWidth = `${maxAvailable}px`;
    }
    const fRect = floatingEl.getBoundingClientRect();
    const coords = computeFloatingCoords(anchorRect, { width: fRect.width || 220, height: fRect.height || 120 }, options);
    floatingEl.style.position = 'fixed';
    floatingEl.style.top = `${Math.round(coords.top)}px`;
    floatingEl.style.left = `${Math.round(coords.left)}px`;
    floatingEl.dataset.placement = coords.resolvedPlacement;
  };

  update();
  const rafId = typeof requestAnimationFrame !== 'undefined' ? requestAnimationFrame(update) : 0;

  if (typeof window === 'undefined') return () => {};
  window.addEventListener('scroll', update, true);
  window.addEventListener('resize', update);

  let ro: ResizeObserver | undefined;
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(update);
    ro.observe(anchorEl);
    ro.observe(floatingEl);
  }

  return () => {
    if (rafId && typeof cancelAnimationFrame !== 'undefined') cancelAnimationFrame(rafId);
    window.removeEventListener('scroll', update, true);
    window.removeEventListener('resize', update);
    ro?.disconnect();
  };
}
