import React, { useEffect, useRef } from 'react';
import {
  defineMiCheckbox,
  type MiCheckboxElement,
  type MiCheckboxSize,
} from '@mimas-ui/elements';


export interface MiCheckboxProps
  extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange'> {
  checked?: boolean;
  indeterminate?: boolean;
  label?: string;
  description?: string;
  size?: MiCheckboxSize;
  disabled?: boolean;
  sound?: boolean;
  onChange?: (checked: boolean, event: CustomEvent<{ checked: boolean }>) => void;
  children?: React.ReactNode;
}

export const MiCheckbox = /* @__PURE__ */ React.forwardRef<MiCheckboxElement, MiCheckboxProps>(function MiCheckbox(
  {
    checked = false,
    indeterminate = false,
    label = '',
    description = '',
    size = 'md',
    disabled = false,
    sound = false,
    onChange,
    className,
    style,
    children,
    ...rest
  },
  forwardedRef
) {
  defineMiCheckbox();
  const ref = useRef<MiCheckboxElement | null>(null);
  const setRef = (node: MiCheckboxElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    if (!ref.current) return;
    ref.current.checked = checked;
    ref.current.indeterminate = indeterminate;
  }, [checked, indeterminate]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onChange) return;
    const handler = (e: Event) => {
      const ce = e as CustomEvent<{ checked: boolean }>;
      onChange(ce.detail.checked, ce);
    };
    el.addEventListener('mi-change', handler);
    return () => el.removeEventListener('mi-change', handler);
  }, [onChange]);

  return React.createElement(
    'mi-checkbox',
    {
      ...rest,
      ref: setRef,
      class: className,
      style,
      label,
      description,
      size,
      disabled: disabled || undefined,
      sound: sound || undefined,
    },
    children
  );
});
