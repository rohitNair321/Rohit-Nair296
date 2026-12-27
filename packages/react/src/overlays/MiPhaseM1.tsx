import React, { useEffect, useRef } from 'react';
import {
  defineMiContextMenu,
  defineMiDropdownMenu,
  defineMiPopover,
  type MiContextMenuElement,
  type MiDropdownMenuElement,
  type MiFloatingPlacement,
  type MiMenuItem,
  type MiMenuSelectDetail,
  type MiPopoverElement,
  type MiPopoverPlacement,
} from '@mimas-ui/elements';

export interface MiPopoverProps extends React.HTMLAttributes<HTMLElement> {
  open?: boolean;
  placement?: MiPopoverPlacement;
  offset?: number;
  width?: string;
  title?: string;
  closable?: boolean;
  closeOnOutsideClick?: boolean;
  closeOnEscape?: boolean;
  disabled?: boolean;
  onOpenChange?: (open: boolean, event: CustomEvent<{ open: boolean }>) => void;
  children?: React.ReactNode;
}

export const MiPopover = /* @__PURE__ */ React.forwardRef<MiPopoverElement, MiPopoverProps>(function MiPopover(
  {
    open,
    placement = 'bottom-start',
    offset = 8,
    width = '',
    title = '',
    closable = false,
    closeOnOutsideClick = true,
    closeOnEscape = true,
    disabled = false,
    onOpenChange,
    className,
    style,
    children,
    ...rest
  },
  forwardedRef
) {
  defineMiPopover();
  const ref = useRef<MiPopoverElement | null>(null);
  const setRef = (node: MiPopoverElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open !== undefined) el.open = open;
    el.placement = placement;
    el.offset = offset;
    el.width = width;
    el.title = title;
    el.closable = closable;
    el.closeOnOutsideClick = closeOnOutsideClick;
    el.closeOnEscape = closeOnEscape;
    el.disabled = disabled;
  }, [open, placement, offset, width, title, closable, closeOnOutsideClick, closeOnEscape, disabled]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onOpenChange) return;
    const h = (e: Event) => {
      const ce = e as CustomEvent<{ open: boolean }>;
      onOpenChange(ce.detail.open, ce);
    };
    el.addEventListener('mi-open-change', h);
    return () => el.removeEventListener('mi-open-change', h);
  }, [onOpenChange]);

  return React.createElement('mi-popover', { ...rest, ref: setRef, class: className, style }, children);
});

export interface MiDropdownMenuProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onSelect'> {
  items: MiMenuItem[];
  open?: boolean;
  placement?: MiFloatingPlacement;
  offset?: number;
  disabled?: boolean;
  closeOnSelect?: boolean;
  label?: string;
  onSelect?: (detail: MiMenuSelectDetail, event: CustomEvent<MiMenuSelectDetail>) => void;
  onOpenChange?: (open: boolean, event: CustomEvent<{ open: boolean }>) => void;
  children?: React.ReactNode;
}

export const MiDropdownMenu = /* @__PURE__ */ React.forwardRef<MiDropdownMenuElement, MiDropdownMenuProps>(
  function MiDropdownMenu(
    {
      items,
      open,
      placement = 'bottom-start',
      offset = 6,
      disabled = false,
      closeOnSelect = true,
      label = 'Actions menu',
      onSelect,
      onOpenChange,
      className,
      style,
      children,
      ...rest
    },
    forwardedRef
  ) {
    defineMiDropdownMenu();
    const ref = useRef<MiDropdownMenuElement | null>(null);
    const setRef = (node: MiDropdownMenuElement | null) => {
      ref.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    };

    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      el.items = items;
      if (open !== undefined) el.open = open;
      el.placement = placement;
      el.offset = offset;
      el.disabled = disabled;
      el.closeOnSelect = closeOnSelect;
      el.label = label;
    }, [items, open, placement, offset, disabled, closeOnSelect, label]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !onSelect) return;
      const h = (e: Event) => {
        const ce = e as CustomEvent<MiMenuSelectDetail>;
        onSelect(ce.detail, ce);
      };
      el.addEventListener('mi-select', h);
      return () => el.removeEventListener('mi-select', h);
    }, [onSelect]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !onOpenChange) return;
      const h = (e: Event) => {
        const ce = e as CustomEvent<{ open: boolean }>;
        onOpenChange(ce.detail.open, ce);
      };
      el.addEventListener('mi-open-change', h);
      return () => el.removeEventListener('mi-open-change', h);
    }, [onOpenChange]);

    return React.createElement('mi-dropdown-menu', { ...rest, ref: setRef, class: className, style }, children);
  }
);

export interface MiContextMenuProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onSelect'> {
  items: MiMenuItem[];
  open?: boolean;
  disabled?: boolean;
  label?: string;
  onSelect?: (detail: MiMenuSelectDetail, event: CustomEvent<MiMenuSelectDetail>) => void;
  onOpenChange?: (open: boolean, event: CustomEvent<{ open: boolean }>) => void;
  children?: React.ReactNode;
}

export const MiContextMenu = /* @__PURE__ */ React.forwardRef<MiContextMenuElement, MiContextMenuProps>(
  function MiContextMenu(
    { items, open, disabled = false, label = 'Context menu', onSelect, onOpenChange, className, style, children, ...rest },
    forwardedRef
  ) {
    defineMiContextMenu();
    const ref = useRef<MiContextMenuElement | null>(null);
    const setRef = (node: MiContextMenuElement | null) => {
      ref.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    };

    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      el.items = items;
      if (open !== undefined) el.open = open;
      el.disabled = disabled;
      el.label = label;
    }, [items, open, disabled, label]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !onSelect) return;
      const h = (e: Event) => {
        const ce = e as CustomEvent<MiMenuSelectDetail>;
        onSelect(ce.detail, ce);
      };
      el.addEventListener('mi-select', h);
      return () => el.removeEventListener('mi-select', h);
    }, [onSelect]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !onOpenChange) return;
      const h = (e: Event) => {
        const ce = e as CustomEvent<{ open: boolean }>;
        onOpenChange(ce.detail.open, ce);
      };
      el.addEventListener('mi-open-change', h);
      return () => el.removeEventListener('mi-open-change', h);
    }, [onOpenChange]);

    return React.createElement('mi-context-menu', { ...rest, ref: setRef, class: className, style }, children);
  }
);
