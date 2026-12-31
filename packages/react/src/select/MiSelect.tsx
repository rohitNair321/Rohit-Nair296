import React, { useEffect, useRef } from 'react';
import {
  defineMiSelect,
  type MiSelectElement,
  type MiSelectOption,
  type MiSelectSize,
  type MiSelectValuesChangeDetail,
} from '@mimas-ui/elements';


export interface MiSelectProps
  extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange'> {
  options: MiSelectOption[];
  value?: string;
  multiple?: boolean;
  values?: string[];
  maxTagCount?: number;
  selectAll?: boolean;
  label?: string;
  placeholder?: string;
  hint?: string;
  error?: string;
  size?: MiSelectSize;
  emptyText?: string;
  searchable?: boolean;
  creatable?: boolean;
  loading?: boolean;
  createLabel?: string;
  loadingText?: string;
  clearable?: boolean;
  disabled?: boolean;
  sound?: boolean;
  onChange?: (
    value: string,
    option: MiSelectOption | undefined,
    event: CustomEvent<{ value: string; option?: MiSelectOption }>
  ) => void;
  onValuesChange?: (
    values: string[],
    options: MiSelectOption[],
    event: CustomEvent<MiSelectValuesChangeDetail>
  ) => void;
  onSearch?: (query: string, event: CustomEvent<{ query: string }>) => void;
  onCreate?: (
    detail: { value: string; label: string; option: MiSelectOption },
    event: CustomEvent<{ value: string; label: string; option: MiSelectOption }>
  ) => void;
}

export const MiSelect = /* @__PURE__ */ React.forwardRef<MiSelectElement, MiSelectProps>(function MiSelect(
  {
    options,
    value = '',
    multiple = false,
    values,
    maxTagCount = 3,
    selectAll = false,
    label = '',
    placeholder = 'Select an option...',
    hint = '',
    error = '',
    size = 'md',
    emptyText = 'No matching options',
    searchable = false,
    creatable = false,
    loading = false,
    createLabel = 'Create',
    loadingText = 'Loading options...',
    clearable = false,
    disabled = false,
    sound = false,
    onChange,
    onValuesChange,
    onSearch,
    onCreate,
    className,
    style,
    ...rest
  },
  forwardedRef
) {
  defineMiSelect();
  const ref = useRef<MiSelectElement | null>(null);
  const setRef = (node: MiSelectElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    if (!ref.current) return;
    ref.current.options = options;
    ref.current.value = value;
    ref.current.multiple = multiple;
    if (values !== undefined) ref.current.values = values;
    ref.current.maxTagCount = maxTagCount;
    ref.current.selectAll = selectAll;
  }, [options, value, multiple, values, maxTagCount, selectAll]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onChange) return;
    const handler = (e: Event) => {
      const ce = e as CustomEvent<{ value: string; option?: MiSelectOption }>;
      onChange(ce.detail.value, ce.detail.option, ce);
    };
    el.addEventListener('mi-change', handler);
    return () => el.removeEventListener('mi-change', handler);
  }, [onChange]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onValuesChange) return;
    const handler = (e: Event) => {
      const ce = e as CustomEvent<MiSelectValuesChangeDetail>;
      onValuesChange(ce.detail.values, ce.detail.options, ce);
    };
    el.addEventListener('mi-values-change', handler);
    return () => el.removeEventListener('mi-values-change', handler);
  }, [onValuesChange]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onSearch) return;
    const handler = (e: Event) => {
      const ce = e as CustomEvent<{ query: string }>;
      onSearch(ce.detail.query, ce);
    };
    el.addEventListener('mi-search', handler);
    return () => el.removeEventListener('mi-search', handler);
  }, [onSearch]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onCreate) return;
    const handler = (e: Event) => {
      const ce = e as CustomEvent<{ value: string; label: string; option: MiSelectOption }>;
      onCreate(ce.detail, ce);
    };
    el.addEventListener('mi-create', handler);
    return () => el.removeEventListener('mi-create', handler);
  }, [onCreate]);

  return React.createElement('mi-select', {
    ...rest,
    ref: setRef,
    class: className,
    style,
    label,
    placeholder,
    hint,
    error,
    size,
    'empty-text': emptyText,
    'create-label': createLabel,
    'loading-text': loadingText,
    searchable: searchable || undefined,
    creatable: creatable || undefined,
    loading: loading || undefined,
    clearable: clearable || undefined,
    disabled: disabled || undefined,
    sound: sound || undefined,
  });
});
