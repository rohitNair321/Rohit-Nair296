import React, { useEffect, useRef } from 'react';
import {
  defineMiDialog,
  type MiDialogElement,
  type MiDialogPlacement,
  type MiDialogSize,
} from '@mimas-ui/elements';


export interface MiDialogProps extends React.HTMLAttributes<HTMLElement> {
  open?: boolean;
  title?: string;
  description?: string;
  size?: MiDialogSize;
  placement?: MiDialogPlacement;
  closable?: boolean;
  closeOnBackdrop?: boolean;
  closeOnEscape?: boolean;
  onClose?: (reason: string, event: CustomEvent<{ reason: string }>) => void;
  children?: React.ReactNode;
}

export const MiDialog = /* @__PURE__ */ React.forwardRef<MiDialogElement, MiDialogProps>(function MiDialog(
  {
    open = false,
    title = '',
    description = '',
    size = 'md',
    placement = 'center',
    closable = true,
    closeOnBackdrop = true,
    closeOnEscape = true,
    onClose,
    className,
    style,
    children,
    ...rest
  },
  forwardedRef
) {
  defineMiDialog();
  const ref = useRef<MiDialogElement | null>(null);
  const setRef = (node: MiDialogElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    if (!ref.current) return;
    ref.current.open = open;
    ref.current.closable = closable;
    ref.current.closeOnBackdrop = closeOnBackdrop;
    ref.current.closeOnEscape = closeOnEscape;
  }, [open, closable, closeOnBackdrop, closeOnEscape]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onClose) return;
    const handler = (e: Event) => {
      if (e.target !== el) return;
      const ce = e as CustomEvent<{ reason: string }>;
      onClose(ce.detail.reason, ce);
    };
    el.addEventListener('mi-close', handler);
    return () => el.removeEventListener('mi-close', handler);
  }, [onClose]);

  return React.createElement(
    'mi-dialog',
    { ...rest, ref: setRef, class: className, style, title, description, size, placement },
    children
  );
});
