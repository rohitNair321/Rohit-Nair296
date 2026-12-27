import React, { useEffect, useRef } from 'react';
import {
  defineMiCalendar,
  defineMiDatePicker,
  type MiCalendarChangeDetail,
  type MiCalendarElement,
  type MiCalendarMode,
  type MiCalendarRangeChangeDetail,
  type MiDatePickerChangeDetail,
  type MiDatePickerElement,
  type MiDatePreset,
  type MiFloatingPlacement,
} from '@mimas-ui/elements';

export interface MiCalendarProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange'> {
  mode?: MiCalendarMode;
  value?: string;
  rangeStart?: string;
  rangeEnd?: string;
  months?: 1 | 2;
  min?: string;
  max?: string;
  disabledDates?: string[];
  weekStartsOn?: 0 | 1;
  locale?: string;
  borderless?: boolean;
  onChange?: (value: string, event: CustomEvent<MiCalendarChangeDetail>) => void;
  onRangeChange?: (detail: MiCalendarRangeChangeDetail, event: CustomEvent<MiCalendarRangeChangeDetail>) => void;
}

export const MiCalendar = /* @__PURE__ */ React.forwardRef<MiCalendarElement, MiCalendarProps>(function MiCalendar(
  {
    mode = 'single',
    value,
    rangeStart,
    rangeEnd,
    months = 1,
    min = '',
    max = '',
    disabledDates,
    weekStartsOn = 0,
    locale = 'en-US',
    borderless = false,
    onChange,
    onRangeChange,
    className,
    style,
    ...rest
  },
  forwardedRef
) {
  defineMiCalendar();
  const ref = useRef<MiCalendarElement | null>(null);
  const setRef = (node: MiCalendarElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.mode = mode;
    if (value !== undefined) el.value = value;
    if (rangeStart !== undefined) el.rangeStart = rangeStart;
    if (rangeEnd !== undefined) el.rangeEnd = rangeEnd;
    el.months = months;
    el.min = min;
    el.max = max;
    if (disabledDates !== undefined) el.disabledDates = disabledDates;
    el.weekStartsOn = weekStartsOn;
    el.locale = locale;
    el.borderless = borderless;
  }, [mode, value, rangeStart, rangeEnd, months, min, max, disabledDates, weekStartsOn, locale, borderless]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onChange) return;
    const h = (e: Event) => {
      const ce = e as CustomEvent<MiCalendarChangeDetail>;
      onChange(ce.detail.value, ce);
    };
    el.addEventListener('mi-change', h);
    return () => el.removeEventListener('mi-change', h);
  }, [onChange]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onRangeChange) return;
    const h = (e: Event) => {
      const ce = e as CustomEvent<MiCalendarRangeChangeDetail>;
      onRangeChange(ce.detail, ce);
    };
    el.addEventListener('mi-range-change', h);
    return () => el.removeEventListener('mi-range-change', h);
  }, [onRangeChange]);

  return React.createElement('mi-calendar', { ...rest, ref: setRef, class: className, style });
});

export interface MiDatePickerProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange'> {
  mode?: MiCalendarMode;
  value?: string;
  rangeStart?: string;
  rangeEnd?: string;
  months?: 1 | 2;
  label?: string;
  placeholder?: string;
  hint?: string;
  error?: string;
  min?: string;
  max?: string;
  disabledDates?: string[];
  presets?: MiDatePreset[];
  showPresets?: boolean;
  clearable?: boolean;
  disabled?: boolean;
  required?: boolean;
  open?: boolean;
  placement?: MiFloatingPlacement;
  closeOnSelect?: boolean;
  weekStartsOn?: 0 | 1;
  locale?: string;
  onChange?: (detail: MiDatePickerChangeDetail, event: CustomEvent<MiDatePickerChangeDetail>) => void;
  onOpenChange?: (open: boolean, event: CustomEvent<{ open: boolean }>) => void;
  onClear?: (event: Event) => void;
}

export const MiDatePicker = /* @__PURE__ */ React.forwardRef<MiDatePickerElement, MiDatePickerProps>(
  function MiDatePicker(
    {
      mode = 'single',
      value,
      rangeStart,
      rangeEnd,
      months = 1,
      label = '',
      placeholder = 'Select date',
      hint = '',
      error = '',
      min = '',
      max = '',
      disabledDates,
      presets,
      showPresets = false,
      clearable = false,
      disabled = false,
      required = false,
      open,
      placement = 'bottom-start',
      closeOnSelect = true,
      weekStartsOn = 0,
      locale = 'en-US',
      onChange,
      onOpenChange,
      onClear,
      className,
      style,
      ...rest
    },
    forwardedRef
  ) {
    defineMiDatePicker();
    const ref = useRef<MiDatePickerElement | null>(null);
    const setRef = (node: MiDatePickerElement | null) => {
      ref.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    };

    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      el.mode = mode;
      if (value !== undefined) el.value = value;
      if (rangeStart !== undefined) el.rangeStart = rangeStart;
      if (rangeEnd !== undefined) el.rangeEnd = rangeEnd;
      el.months = months;
      el.label = label;
      el.placeholder = placeholder;
      el.hint = hint;
      el.error = error;
      el.min = min;
      el.max = max;
      if (disabledDates !== undefined) el.disabledDates = disabledDates;
      if (presets !== undefined) el.presets = presets;
      el.showPresets = showPresets;
      el.clearable = clearable;
      el.disabled = disabled;
      el.required = required;
      if (open !== undefined) el.open = open;
      el.placement = placement;
      el.closeOnSelect = closeOnSelect;
      el.weekStartsOn = weekStartsOn;
      el.locale = locale;
    }, [
      mode,
      value,
      rangeStart,
      rangeEnd,
      months,
      label,
      placeholder,
      hint,
      error,
      min,
      max,
      disabledDates,
      presets,
      showPresets,
      clearable,
      disabled,
      required,
      open,
      placement,
      closeOnSelect,
      weekStartsOn,
      locale,
    ]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !onChange) return;
      const h = (e: Event) => {
        const ce = e as CustomEvent<MiDatePickerChangeDetail>;
        onChange(ce.detail, ce);
      };
      el.addEventListener('mi-change', h);
      return () => el.removeEventListener('mi-change', h);
    }, [onChange]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !onOpenChange) return;
      const h = (e: Event) => {
        const ce = e as CustomEvent<{ open: boolean }>;
        onOpenChange(ce.detail.open, ce);
      };
      el.addEventListener('mi-open-change', h);
      return () => el.removeEventListener('mi-open-change', h);
    }, [onOpenChange]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !onClear) return;
      el.addEventListener('mi-clear', onClear);
      return () => el.removeEventListener('mi-clear', onClear);
    }, [onClear]);

    return React.createElement('mi-date-picker', { ...rest, ref: setRef, class: className, style });
  }
);
