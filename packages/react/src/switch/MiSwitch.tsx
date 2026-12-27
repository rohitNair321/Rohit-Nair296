import React, { useEffect, useRef } from 'react';
import {
  defineMiSwitch,
  type MiSwitchElement,
  type MiSwitchLabelPosition,
  type MiSwitchSize,
} from '@mimas-ui/elements';


export interface MiSwitchProps
  extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange'> {
  checked?: boolean;
  label?: string;
  description?: string;
  size?: MiSwitchSize;
  labelPosition?: MiSwitchLabelPosition;
  disabled?: boolean;
  sound?: boolean;
  onChange?: (checked: boolean, event: CustomEvent<{ checked: boolean }>) => void;
  children?: React.ReactNode;
}

export const MiSwitch = /* @__PURE__ */ React.forwardRef<MiSwitchElement, MiSwitchProps>(function MiSwitch(
  {
    checked = false,
    label = '',
    description = '',
    size = 'md',
    labelPosition = 'right',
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
  defineMiSwitch();
  const ref = useRef<MiSwitchElement | null>(null);
  const setRef = (node: MiSwitchElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    if (ref.current) ref.current.checked = checked;
  }, [checked]);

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
    'mi-switch',
    {
      ...rest,
      ref: setRef,
      class: className,
      style,
      label,
      description,
      size,
      'label-position': labelPosition,
      disabled: disabled || undefined,
      sound: sound || undefined,
    },
    children
  );
});
