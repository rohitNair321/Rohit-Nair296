import React from 'react';
import {
  defineMiSpinner,
  type MiSpinnerElement,
  type MiSpinnerSize,
  type MiSpinnerType,
  type MiSpinnerVariant,
} from '@mimas-ui/elements';


export interface MiSpinnerProps extends React.HTMLAttributes<HTMLElement> {
  type?: MiSpinnerType;
  size?: MiSpinnerSize;
  variant?: MiSpinnerVariant;
  label?: string;
}

export const MiSpinner = /* @__PURE__ */ React.forwardRef<MiSpinnerElement, MiSpinnerProps>(function MiSpinner(
  { type = 'ring', size = 'md', variant = 'primary', label = '', className, style, ...rest },
  forwardedRef
) {
  defineMiSpinner();
  return React.createElement('mi-spinner', {
    ...rest,
    ref: forwardedRef,
    class: className,
    style,
    type,
    size,
    variant,
    label,
  });
});
