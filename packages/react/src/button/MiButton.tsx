import React, { useEffect, useRef } from 'react';
import {
  defineMiButton,
  type MiButtonElement,
  type MiButtonSize,
  type MiButtonType,
  type MiButtonVariant,
} from '@mimas-ui/elements';


export interface MiButtonProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onClick'> {
  variant?: MiButtonVariant;
  size?: MiButtonSize;
  type?: MiButtonType;
  disabled?: boolean;
  loading?: boolean;
  pill?: boolean;
  iconOnly?: boolean;
  fullWidth?: boolean;
  sound?: boolean;
  onClick?: (event: CustomEvent<{ originalEvent: MouseEvent }>) => void;
  children?: React.ReactNode;
}

/**
 * Thin React 18/19 wrapper around `<mi-button>`.
 * Zero duplicated styles or interaction logic — delegates directly to @mimas-ui/elements.
 */
export const MiButton = /* @__PURE__ */ React.forwardRef<MiButtonElement, MiButtonProps>(function MiButton(
  {
    variant = 'primary',
    size = 'md',
    type = 'button',
    disabled = false,
    loading = false,
    pill = false,
    iconOnly = false,
    fullWidth = false,
    sound = false,
    onClick,
    className,
    style,
    children,
    ...rest
  },
  forwardedRef
) {
  defineMiButton();
  const internalRef = useRef<MiButtonElement | null>(null);

  const setRef = (node: MiButtonElement | null) => {
    internalRef.current = node;
    if (typeof forwardedRef === 'function') {
      forwardedRef(node);
    } else if (forwardedRef) {
      forwardedRef.current = node;
    }
  };

  useEffect(() => {
    const el = internalRef.current;
    if (!el || !onClick) return;
    const handler = (event: Event) => {
      onClick(event as CustomEvent<{ originalEvent: MouseEvent }>);
    };
    el.addEventListener('mi-click', handler);
    return () => el.removeEventListener('mi-click', handler);
  }, [onClick]);

  return React.createElement(
    'mi-button',
    {
      ...rest,
      ref: setRef,
      class: className,
      style,
      variant,
      size,
      type,
      disabled: disabled || undefined,
      loading: loading || undefined,
      pill: pill || undefined,
      'icon-only': iconOnly || undefined,
      'full-width': fullWidth || undefined,
      sound: sound || undefined,
    },
    children
  );
});
