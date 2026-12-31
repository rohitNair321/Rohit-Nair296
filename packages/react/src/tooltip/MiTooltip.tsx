import React, { useEffect, useRef } from 'react';
import {
  defineMiTooltip,
  type MiTooltipElement,
  type MiTooltipPlacement,
} from '@mimas-ui/elements';


export interface MiTooltipProps extends React.HTMLAttributes<HTMLElement> {
  content: string;
  placement?: MiTooltipPlacement;
  delay?: number;
  disabled?: boolean;
  disableOnTouch?: boolean;
  children?: React.ReactNode;
}

export const MiTooltip = /* @__PURE__ */ React.forwardRef<MiTooltipElement, MiTooltipProps>(function MiTooltip(
  {
    content,
    placement = 'top',
    delay = 120,
    disabled = false,
    disableOnTouch = true,
    className,
    style,
    children,
    ...rest
  },
  forwardedRef
) {
  defineMiTooltip();
  const ref = useRef<MiTooltipElement | null>(null);
  const setRef = (node: MiTooltipElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.content = content;
    el.placement = placement;
    el.delay = delay;
    el.disabled = disabled;
    el.disableOnTouch = disableOnTouch;
  }, [content, placement, delay, disabled, disableOnTouch]);

  return React.createElement(
    'mi-tooltip',
    {
      ...rest,
      ref: setRef,
      class: className,
      style,
    },
    children
  );
});
