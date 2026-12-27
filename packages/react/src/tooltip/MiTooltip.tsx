import React from 'react';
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
  children?: React.ReactNode;
}

export const MiTooltip = /* @__PURE__ */ React.forwardRef<MiTooltipElement, MiTooltipProps>(function MiTooltip(
  { content, placement = 'top', delay = 120, disabled = false, className, style, children, ...rest },
  forwardedRef
) {
  defineMiTooltip();
  return React.createElement(
    'mi-tooltip',
    {
      ...rest,
      ref: forwardedRef,
      class: className,
      style,
      content,
      placement,
      delay,
      disabled: disabled || undefined,
    },
    children
  );
});
