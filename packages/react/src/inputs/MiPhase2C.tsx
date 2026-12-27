import React, { useEffect, useRef } from 'react';
import {
  defineMiButtonGroup,
  defineMiFileUpload,
  defineMiOtpInput,
  defineMiPasswordInput,
  defineMiSlider,
  defineMiTagInput,
  type MiButtonGroupElement,
  type MiButtonGroupOrientation,
  type MiFileUploadElement,
  type MiOtpInputElement,
  type MiPasswordInputElement,
  type MiPasswordStrength,
  type MiSliderElement,
  type MiTagInputElement,
  type MiUploadedFileItem,
} from '@mimas-ui/elements';


export interface MiOtpInputProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange'> {
  length?: number;
  value?: string;
  label?: string;
  hint?: string;
  error?: string;
  masked?: boolean;
  disabled?: boolean;
  alphanumeric?: boolean;
  onChange?: (value: string) => void;
  onComplete?: (value: string) => void;
}

export const MiOtpInput = /* @__PURE__ */ React.forwardRef<MiOtpInputElement, MiOtpInputProps>(function MiOtpInput(
  { length = 6, value = '', label = '', hint = '', error = '', masked = false, disabled = false, alphanumeric = false, onChange, onComplete, className, style, ...rest },
  forwardedRef
) {
  defineMiOtpInput();
  const ref = useRef<MiOtpInputElement | null>(null);
  const setRef = (node: MiOtpInputElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.length = length;
    el.value = value;
    el.label = label;
    el.hint = hint;
    el.error = error;
    el.masked = masked;
    el.disabled = disabled;
    el.alphanumeric = alphanumeric;
  }, [length, value, label, hint, error, masked, disabled, alphanumeric]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onChange) return;
    const h = (e: Event) => onChange((e as CustomEvent<{ value: string }>).detail.value);
    el.addEventListener('mi-input', h);
    return () => el.removeEventListener('mi-input', h);
  }, [onChange]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onComplete) return;
    const h = (e: Event) => onComplete((e as CustomEvent<{ value: string }>).detail.value);
    el.addEventListener('mi-complete', h);
    return () => el.removeEventListener('mi-complete', h);
  }, [onComplete]);

  return React.createElement('mi-otp-input', { ...rest, ref: setRef, class: className, style });
});

export interface MiPasswordInputProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange'> {
  value?: string;
  label?: string;
  placeholder?: string;
  error?: string;
  minLength?: number;
  showMeter?: boolean;
  showRules?: boolean;
  generatable?: boolean;
  disabled?: boolean;
  onChange?: (value: string, strength: MiPasswordStrength) => void;
}

export const MiPasswordInput = /* @__PURE__ */ React.forwardRef<MiPasswordInputElement, MiPasswordInputProps>(
  function MiPasswordInput(
    { value = '', label = 'Password', placeholder = 'Enter strong password', error = '', minLength = 8, showMeter = true, showRules = true, generatable = false, disabled = false, onChange, className, style, ...rest },
    forwardedRef
  ) {
  defineMiPasswordInput();
    const ref = useRef<MiPasswordInputElement | null>(null);
    const setRef = (node: MiPasswordInputElement | null) => {
      ref.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    };

    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      el.value = value;
      el.label = label;
      el.placeholder = placeholder;
      el.error = error;
      el.minLength = minLength;
      el.showMeter = showMeter;
      el.showRules = showRules;
      el.generatable = generatable;
      el.disabled = disabled;
    }, [value, label, placeholder, error, minLength, showMeter, showRules, generatable, disabled]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !onChange) return;
      const h = (e: Event) => {
        const d = (e as CustomEvent<{ value: string; strength: MiPasswordStrength }>).detail;
        onChange(d.value, d.strength);
      };
      el.addEventListener('mi-input', h);
      return () => el.removeEventListener('mi-input', h);
    }, [onChange]);

    return React.createElement('mi-password-input', { ...rest, ref: setRef, class: className, style });
  }
);

export interface MiSliderProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange'> {
  value?: number;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  unit?: string;
  showValue?: boolean;
  showBounds?: boolean;
  disabled?: boolean;
  onChange?: (value: number) => void;
}

export const MiSlider = /* @__PURE__ */ React.forwardRef<MiSliderElement, MiSliderProps>(function MiSlider(
  { value = 50, min = 0, max = 100, step = 1, label = '', unit = '', showValue = true, showBounds = true, disabled = false, onChange, className, style, ...rest },
  forwardedRef
) {
  defineMiSlider();
  const ref = useRef<MiSliderElement | null>(null);
  const setRef = (node: MiSliderElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.value = value;
    el.min = min;
    el.max = max;
    el.step = step;
    el.label = label;
    el.unit = unit;
    el.showValue = showValue;
    el.showBounds = showBounds;
    el.disabled = disabled;
  }, [value, min, max, step, label, unit, showValue, showBounds, disabled]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onChange) return;
    const h = (e: Event) => onChange((e as CustomEvent<{ value: number }>).detail.value);
    el.addEventListener('mi-input', h);
    return () => el.removeEventListener('mi-input', h);
  }, [onChange]);

  return React.createElement('mi-slider', { ...rest, ref: setRef, class: className, style });
});

export interface MiFileUploadProps extends React.HTMLAttributes<HTMLElement> {
  label?: string;
  accept?: string;
  multiple?: boolean;
  maxSizeMb?: number;
  hint?: string;
  disabled?: boolean;
  onFilesChange?: (files: File[], items: MiUploadedFileItem[]) => void;
}

export const MiFileUpload = /* @__PURE__ */ React.forwardRef<MiFileUploadElement, MiFileUploadProps>(function MiFileUpload(
  { label = '', accept = '', multiple = false, maxSizeMb = 10, hint = 'Drag & drop files here, or click to browse', disabled = false, onFilesChange, className, style, ...rest },
  forwardedRef
) {
  defineMiFileUpload();
  const ref = useRef<MiFileUploadElement | null>(null);
  const setRef = (node: MiFileUploadElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.label = label;
    el.accept = accept;
    el.multiple = multiple;
    el.maxSizeMb = maxSizeMb;
    el.hint = hint;
    el.disabled = disabled;
  }, [label, accept, multiple, maxSizeMb, hint, disabled]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onFilesChange) return;
    const h = (e: Event) => {
      const d = (e as CustomEvent<{ files: File[]; items: MiUploadedFileItem[] }>).detail;
      onFilesChange(d.files, d.items);
    };
    el.addEventListener('mi-files-change', h);
    return () => el.removeEventListener('mi-files-change', h);
  }, [onFilesChange]);

  return React.createElement('mi-file-upload', { ...rest, ref: setRef, class: className, style });
});

export interface MiTagInputProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange'> {
  value?: string[];
  suggestions?: string[];
  label?: string;
  placeholder?: string;
  hint?: string;
  maxTags?: number;
  disabled?: boolean;
  onChange?: (tags: string[]) => void;
}

export const MiTagInput = /* @__PURE__ */ React.forwardRef<MiTagInputElement, MiTagInputProps>(function MiTagInput(
  { value = [], suggestions = [], label = '', placeholder = 'Type and press Enter...', hint = '', maxTags = 20, disabled = false, onChange, className, style, ...rest },
  forwardedRef
) {
  defineMiTagInput();
  const ref = useRef<MiTagInputElement | null>(null);
  const setRef = (node: MiTagInputElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.value = value;
    el.suggestions = suggestions;
    el.label = label;
    el.placeholder = placeholder;
    el.hint = hint;
    el.maxTags = maxTags;
    el.disabled = disabled;
  }, [value, suggestions, label, placeholder, hint, maxTags, disabled]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onChange) return;
    const h = (e: Event) => onChange((e as CustomEvent<{ value: string[] }>).detail.value);
    el.addEventListener('mi-change', h);
    return () => el.removeEventListener('mi-change', h);
  }, [onChange]);

  return React.createElement('mi-tag-input', { ...rest, ref: setRef, class: className, style });
});

export interface MiButtonGroupProps extends React.HTMLAttributes<HTMLElement> {
  orientation?: MiButtonGroupOrientation;
  attached?: boolean;
  label?: string;
  children?: React.ReactNode;
}

export const MiButtonGroup = /* @__PURE__ */ React.forwardRef<MiButtonGroupElement, MiButtonGroupProps>(function MiButtonGroup(
  { orientation = 'horizontal', attached = true, label = 'Button group', className, style, children, ...rest },
  forwardedRef
) {
  defineMiButtonGroup();
  const ref = useRef<MiButtonGroupElement | null>(null);
  const setRef = (node: MiButtonGroupElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.orientation = orientation;
    el.attached = attached;
    el.label = label;
  }, [orientation, attached, label]);

  return React.createElement(
    'mi-button-group',
    { ...rest, ref: setRef, class: className, style },
    children
  );
});
