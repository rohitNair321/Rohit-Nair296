import React, { useEffect, useRef } from 'react';
import {
  defineMiTextarea,
  type MiTextareaElement,
  type MiTextareaResize,
} from '@mimas-ui/elements';


export interface MiTextareaProps
  extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange' | 'onInput' | 'onBlur'> {
  value?: string;
  label?: string;
  placeholder?: string;
  hint?: string;
  error?: string;
  name?: string;
  rows?: number;
  maxLength?: number;
  autoResize?: boolean;
  resize?: MiTextareaResize;
  disabled?: boolean;
  readonly?: boolean;
  required?: boolean;
  onInput?: (value: string, event: CustomEvent<{ value: string }>) => void;
  onChange?: (value: string, event: CustomEvent<{ value: string }>) => void;
  onBlur?: (event: Event) => void;
}

export const MiTextarea = /* @__PURE__ */ React.forwardRef<MiTextareaElement, MiTextareaProps>(function MiTextarea(
  {
    value = '',
    label = '',
    placeholder = '',
    hint = '',
    error = '',
    name = '',
    rows = 3,
    maxLength,
    autoResize = false,
    resize = 'vertical',
    disabled = false,
    readonly = false,
    required = false,
    onInput,
    onChange,
    onBlur,
    className,
    style,
    ...rest
  },
  forwardedRef
) {
  defineMiTextarea();
  const ref = useRef<MiTextareaElement | null>(null);
  const setRef = (node: MiTextareaElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    if (ref.current) ref.current.value = value;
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
    const handleBlur = (e: Event) => onBlur?.(e);

    el.addEventListener('mi-input', handleInput);
    el.addEventListener('mi-change', handleChange);
    el.addEventListener('mi-blur', handleBlur);
    return () => {
      el.removeEventListener('mi-input', handleInput);
      el.removeEventListener('mi-change', handleChange);
      el.removeEventListener('mi-blur', handleBlur);
    };
  }, [onInput, onChange, onBlur]);

  return React.createElement('mi-textarea', {
    ...rest,
    ref: setRef,
    class: className,
    style,
    label,
    placeholder,
    hint,
    error,
    name,
    rows,
    'max-length': maxLength,
    'auto-resize': autoResize || undefined,
    resize,
    disabled: disabled || undefined,
    readonly: readonly || undefined,
    required: required || undefined,
  });
});
