import React, { useEffect, useRef } from 'react';
import {
  defineMiRadioGroup,
  type MiRadioGroupElement,
  type MiRadioOption,
  type MiRadioOrientation,
  type MiRadioVariant,
} from '@mimas-ui/elements';


export interface MiRadioGroupProps
  extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange'> {
  options: MiRadioOption[];
  value?: string;
  label?: string;
  hint?: string;
  error?: string;
  orientation?: MiRadioOrientation;
  variant?: MiRadioVariant;
  disabled?: boolean;
  sound?: boolean;
  onChange?: (
    value: string,
    option: MiRadioOption,
    event: CustomEvent<{ value: string; option: MiRadioOption }>
  ) => void;
}

export const MiRadioGroup = /* @__PURE__ */ React.forwardRef<MiRadioGroupElement, MiRadioGroupProps>(
  function MiRadioGroup(
    {
      options,
      value = '',
      label = '',
      hint = '',
      error = '',
      orientation = 'vertical',
      variant = 'default',
      disabled = false,
      sound = false,
      onChange,
      className,
      style,
      ...rest
    },
    forwardedRef
  ) {
  defineMiRadioGroup();
    const ref = useRef<MiRadioGroupElement | null>(null);
    const setRef = (node: MiRadioGroupElement | null) => {
      ref.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    };

    useEffect(() => {
      if (!ref.current) return;
      ref.current.options = options;
      ref.current.value = value;
    }, [options, value]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !onChange) return;
      const handler = (e: Event) => {
        const ce = e as CustomEvent<{ value: string; option: MiRadioOption }>;
        onChange(ce.detail.value, ce.detail.option, ce);
      };
      el.addEventListener('mi-change', handler);
      return () => el.removeEventListener('mi-change', handler);
    }, [onChange]);

    return React.createElement('mi-radio-group', {
      ...rest,
      ref: setRef,
      class: className,
      style,
      label,
      hint,
      error,
      orientation,
      variant,
      disabled: disabled || undefined,
      sound: sound || undefined,
    });
  }
);
