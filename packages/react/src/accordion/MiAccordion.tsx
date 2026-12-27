import React, { useEffect, useRef } from 'react';
import {
  defineMiAccordion,
  type MiAccordionElement,
  type MiAccordionItem,
  type MiAccordionVariant,
} from '@mimas-ui/elements';


export interface MiAccordionProps
  extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange'> {
  items: MiAccordionItem[];
  value?: string[];
  multiple?: boolean;
  variant?: MiAccordionVariant;
  sound?: boolean;
  onChange?: (
    openIds: string[],
    event: CustomEvent<{ openIds: string[]; toggledId: string; isOpen: boolean }>
  ) => void;
  children?: React.ReactNode;
}

export const MiAccordion = /* @__PURE__ */ React.forwardRef<MiAccordionElement, MiAccordionProps>(
  function MiAccordion(
    {
      items,
      value = [],
      multiple = false,
      variant = 'bordered',
      sound = false,
      onChange,
      className,
      style,
      children,
      ...rest
    },
    forwardedRef
  ) {
  defineMiAccordion();
    const ref = useRef<MiAccordionElement | null>(null);
    const setRef = (node: MiAccordionElement | null) => {
      ref.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    };

    useEffect(() => {
      if (!ref.current) return;
      ref.current.items = items;
      ref.current.value = value;
    }, [items, value]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !onChange) return;
      const handler = (e: Event) => {
        const ce = e as CustomEvent<{ openIds: string[]; toggledId: string; isOpen: boolean }>;
        onChange(ce.detail.openIds, ce);
      };
      el.addEventListener('mi-change', handler);
      return () => el.removeEventListener('mi-change', handler);
    }, [onChange]);

    return React.createElement(
      'mi-accordion',
      {
        ...rest,
        ref: setRef,
        class: className,
        style,
        variant,
        multiple: multiple || undefined,
        sound: sound || undefined,
      },
      children
    );
  }
);
