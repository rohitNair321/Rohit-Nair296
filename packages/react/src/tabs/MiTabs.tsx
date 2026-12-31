import React, { useEffect, useRef } from 'react';
import {
  defineMiTabs,
  type MiTabItem,
  type MiTabsElement,
  type MiTabsVariant,
} from '@mimas-ui/elements';


export interface MiTabsProps
  extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange'> {
  tabs: MiTabItem[];
  value?: string;
  variant?: MiTabsVariant;
  sound?: boolean;
  barOnly?: boolean;
  onChange?: (value: string, tab: MiTabItem, event: CustomEvent<{ value: string; tab: MiTabItem }>) => void;
  children?: React.ReactNode;
}

export const MiTabs = /* @__PURE__ */ React.forwardRef<MiTabsElement, MiTabsProps>(function MiTabs(
  { tabs, value = '', variant = 'pill', sound = false, barOnly = false, onChange, className, style, children, ...rest },
  forwardedRef
) {
  defineMiTabs();
  const ref = useRef<MiTabsElement | null>(null);
  const setRef = (node: MiTabsElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    if (!ref.current) return;
    ref.current.tabs = tabs;
    if (value) ref.current.value = value;
  }, [tabs, value]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onChange) return;
    const handler = (e: Event) => {
      const ce = e as CustomEvent<{ value: string; tab: MiTabItem }>;
      onChange(ce.detail.value, ce.detail.tab, ce);
    };
    el.addEventListener('mi-change', handler);
    return () => el.removeEventListener('mi-change', handler);
  }, [onChange]);

  return React.createElement(
    'mi-tabs',
    {
      ...rest,
      ref: setRef,
      class: className,
      style,
      variant,
      sound: sound || undefined,
      'bar-only': barOnly || undefined,
    },
    children
  );
});
