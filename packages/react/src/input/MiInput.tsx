import React, { useEffect, useRef } from 'react';
import {
  defineMiInput,
  type MiInputElement,
  type MiInputSize,
  type MiInputType,
} from '@mimas-ui/elements';


export interface MiInputProps
  extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange' | 'onInput' | 'onBlur'> {
  value?: string;
  type?: MiInputType;
  label?: string;
  placeholder?: string;
  hint?: string;
  error?: string;
  size?: MiInputSize;
  name?: string;
  autocomplete?: string;
  disabled?: boolean;
  readonly?: boolean;
  required?: boolean;
  clearable?: boolean;
  onInput?: (value: string, event: CustomEvent<{ value: string }>) => void;
  onChange?: (value: string, event: CustomEvent<{ value: string }>) => void;
  onClear?: (event: Event) => void;
  onBlur?: (event: Event) => void;
}

export const MiInput = /* @__PURE__ */ React.forwardRef<MiInputElement, MiInputProps>(function MiInput(
  {
    value = '',
    type = 'text',
    label = '',
    placeholder = '',
    hint = '',
    error = '',
    size = 'md',
    name = '',
    autocomplete = 'off',
    disabled = false,
    readonly = false,
    required = false,
    clearable = false,
    onInput,
    onChange,
    onClear,
    onBlur,
    className,
    style,
    children,
    ...rest
  },
  forwardedRef
) {
  defineMiInput();
  const ref = useRef<MiInputElement | null>(null);
  const setRef = (node: MiInputElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.value = value;
  }, [value]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handleInput = (e: Event) => {
      const ce = e as CustomEvent<{ value: string }>;
      onInput?.(ce.detail.value, ce);
      if (!onInput && onChange) onChange(ce.detail.value, ce);
    };
    const handleChange = (e: Event) => {
      const ce = e as CustomEvent<{ value: string }>;
      onChange?.(ce.detail.value, ce);
    };
    const handleClear = (e: Event) => onClear?.(e);
    const handleBlur = (e: Event) => onBlur?.(e);

    el.addEventListener('mi-input', handleInput);
    el.addEventListener('mi-change', handleChange);
    el.addEventListener('mi-clear', handleClear);
    el.addEventListener('mi-blur', handleBlur);
    return () => {
      el.removeEventListener('mi-input', handleInput);
      el.removeEventListener('mi-change', handleChange);
      el.removeEventListener('mi-clear', handleClear);
      el.removeEventListener('mi-blur', handleBlur);
    };
  }, [onInput, onChange, onClear, onBlur]);

  return React.createElement(
    'mi-input',
    {
      ...rest,
      ref: setRef,
      class: className,
      style,
      type,
      label,
      placeholder,
      hint,
      error,
      size,
      name,
      autocomplete,
      disabled: disabled || undefined,
      readonly: readonly || undefined,
      required: required || undefined,
      clearable: clearable || undefined,
    },
    children
  );
});
