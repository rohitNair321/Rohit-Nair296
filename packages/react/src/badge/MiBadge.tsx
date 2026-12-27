import React, { useEffect, useRef } from 'react';
import {
  defineMiBadge,
  type MiBadgeAppearance,
  type MiBadgeElement,
  type MiBadgeSize,
  type MiBadgeVariant,
} from '@mimas-ui/elements';


export interface MiBadgeProps extends React.HTMLAttributes<HTMLElement> {
  variant?: MiBadgeVariant;
  appearance?: MiBadgeAppearance;
  size?: MiBadgeSize;
  pill?: boolean;
  dot?: boolean;
  pulse?: boolean;
  dismissible?: boolean;
  onDismiss?: (event: Event) => void;
  children?: React.ReactNode;
}

export const MiBadge = /* @__PURE__ */ React.forwardRef<MiBadgeElement, MiBadgeProps>(function MiBadge(
  {
    variant = 'primary',
    appearance = 'soft',
    size = 'md',
    pill = true,
    dot = false,
    pulse = false,
    dismissible = false,
    onDismiss,
    className,
    style,
    children,
    ...rest
  },
  forwardedRef
) {
  defineMiBadge();
  const ref = useRef<MiBadgeElement | null>(null);
  const setRef = (node: MiBadgeElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    if (ref.current) ref.current.pill = pill;
  }, [pill]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onDismiss) return;
    el.addEventListener('mi-dismiss', onDismiss);
    return () => el.removeEventListener('mi-dismiss', onDismiss);
  }, [onDismiss]);

  return React.createElement(
    'mi-badge',
    {
      ...rest,
      ref: setRef,
      class: className,
      style,
      variant,
      appearance,
      size,
      dot: dot || undefined,
      pulse: pulse || undefined,
      dismissible: dismissible || undefined,
    },
    children
  );
});
