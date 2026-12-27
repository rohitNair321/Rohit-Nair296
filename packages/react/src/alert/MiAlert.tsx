import React, { useEffect, useRef } from 'react';
import {
  defineMiAlert,
  type MiAlertConfirmVariant,
  type MiAlertElement,
  type MiAlertVariant,
} from '@mimas-ui/elements';


export interface MiAlertProps extends React.HTMLAttributes<HTMLElement> {
  open?: boolean;
  variant?: MiAlertVariant;
  confirmVariant?: MiAlertConfirmVariant;
  title?: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  showCancel?: boolean;
  sound?: boolean;
  closeOnBackdrop?: boolean;
  onConfirm?: () => void;
  onCancel?: () => void;
  children?: React.ReactNode;
}

export const MiAlert = /* @__PURE__ */ React.forwardRef<MiAlertElement, MiAlertProps>(function MiAlert(
  {
    open = false,
    variant = 'info',
    confirmVariant = 'auto',
    title = '',
    message = '',
    confirmText = 'OK',
    cancelText = 'Cancel',
    showCancel = false,
    sound = true,
    closeOnBackdrop = true,
    onConfirm,
    onCancel,
    className,
    style,
    children,
    ...rest
  },
  forwardedRef
) {
  defineMiAlert();
  const ref = useRef<MiAlertElement | null>(null);
  const setRef = (node: MiAlertElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    if (!ref.current) return;
    ref.current.open = open;
    ref.current.showCancel = showCancel;
    ref.current.sound = sound;
    ref.current.closeOnBackdrop = closeOnBackdrop;
  }, [open, showCancel, sound, closeOnBackdrop]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handleConfirm = () => onConfirm?.();
    const handleCancel = () => onCancel?.();
    el.addEventListener('mi-confirm', handleConfirm);
    el.addEventListener('mi-cancel', handleCancel);
    return () => {
      el.removeEventListener('mi-confirm', handleConfirm);
      el.removeEventListener('mi-cancel', handleCancel);
    };
  }, [onConfirm, onCancel]);

  return React.createElement(
    'mi-alert',
    {
      ...rest,
      ref: setRef,
      class: className,
      style,
      variant,
      'confirm-variant': confirmVariant,
      title,
      message,
      'confirm-text': confirmText,
      'cancel-text': cancelText,
    },
    children
  );
});
