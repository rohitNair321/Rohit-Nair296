import React from 'react';
import {
  defineMiCard,
  type MiCardElement,
  type MiCardPadding,
  type MiCardVariant,
} from '@mimas-ui/elements';


export interface MiCardProps extends React.HTMLAttributes<HTMLElement> {
  variant?: MiCardVariant;
  padding?: MiCardPadding;
  children?: React.ReactNode;
}

export const MiCard = /* @__PURE__ */ React.forwardRef<MiCardElement, MiCardProps>(function MiCard(
  { variant = 'default', padding = 'md', className, style, children, ...rest },
  forwardedRef
) {
  defineMiCard();
  return React.createElement(
    'mi-card',
    { ...rest, ref: forwardedRef, class: className, style, variant, padding },
    children
  );
});
