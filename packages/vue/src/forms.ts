import { defineComponent, h, type PropType } from 'vue';
import {
  defineMiButton,
  defineMiCheckbox,
  defineMiInput,
  defineMiRadioGroup,
  defineMiSelect,
  defineMiSwitch,
  defineMiTextarea,
  type MiButtonSize,
  type MiButtonType,
  type MiButtonVariant,
  type MiCheckboxSize,
  type MiInputSize,
  type MiInputType,
  type MiRadioOption,
  type MiRadioOrientation,
  type MiRadioVariant,
  type MiSelectOption,
  type MiSelectSize,
  type MiSwitchLabelPosition,
  type MiSwitchSize,
  type MiTextareaResize,
} from '@mimas-ui/elements';


export const MiButton = /* @__PURE__ */ defineComponent({
  name: 'MiButton',
  props: {
    variant: { type: String as PropType<MiButtonVariant>, default: 'primary' },
    size: { type: String as PropType<MiButtonSize>, default: 'md' },
    type: { type: String as PropType<MiButtonType>, default: 'button' },
    disabled: { type: Boolean, default: false },
    loading: { type: Boolean, default: false },
    pill: { type: Boolean, default: false },
    iconOnly: { type: Boolean, default: false },
    fullWidth: { type: Boolean, default: false },
    sound: { type: Boolean, default: false },
  },
  emits: ['click'],
  setup(props, { slots, emit, attrs }) {
    defineMiButton();
    return () =>
      h(
        'mi-button',
        {
          ...attrs,
          variant: props.variant,
          size: props.size,
          type: props.type,
          disabled: props.disabled || undefined,
          loading: props.loading || undefined,
          pill: props.pill || undefined,
          'icon-only': props.iconOnly || undefined,
          'full-width': props.fullWidth || undefined,
          sound: props.sound || undefined,
          'onMi-click': (e: Event) => emit('click', e),
        },
        slots.default?.()
      );
  },
});

export const MiInput = /* @__PURE__ */ defineComponent({
  name: 'MiInput',
  props: {
    modelValue: { type: String, default: '' },
    type: { type: String as PropType<MiInputType>, default: 'text' },
    size: { type: String as PropType<MiInputSize>, default: 'md' },
    label: { type: String, default: '' },
    placeholder: { type: String, default: '' },
    hint: { type: String, default: '' },
    error: { type: String, default: '' },
    disabled: { type: Boolean, default: false },
    required: { type: Boolean, default: false },
    clearable: { type: Boolean, default: false },
  },
  emits: ['update:modelValue', 'clear'],
  setup(props, { slots, emit, attrs }) {
    defineMiInput();
    return () =>
      h(
        'mi-input',
        {
          ...attrs,
          value: props.modelValue,
          type: props.type,
          size: props.size,
          label: props.label,
          placeholder: props.placeholder,
          hint: props.hint,
          error: props.error,
          disabled: props.disabled || undefined,
          required: props.required || undefined,
          clearable: props.clearable || undefined,
          'onMi-input': (e: Event) => {
            const val = (e as CustomEvent<{ value: string }>).detail?.value ?? '';
            emit('update:modelValue', val);
          },
          'onMi-clear': () => {
            emit('update:modelValue', '');
            emit('clear');
          },
        },
        slots.default?.()
      );
  },
});

export const MiTextarea = /* @__PURE__ */ defineComponent({
  name: 'MiTextarea',
  props: {
    modelValue: { type: String, default: '' },
    label: { type: String, default: '' },
    placeholder: { type: String, default: '' },
    hint: { type: String, default: '' },
    error: { type: String, default: '' },
    rows: { type: Number, default: 4 },
    maxlength: { type: Number, default: undefined },
    resize: { type: String as PropType<MiTextareaResize>, default: 'vertical' },
    autoResize: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
  },
  emits: ['update:modelValue'],
  setup(props, { emit, attrs }) {
    defineMiTextarea();
    return () =>
      h('mi-textarea', {
        ...attrs,
        value: props.modelValue,
        label: props.label,
        placeholder: props.placeholder,
        hint: props.hint,
        error: props.error,
        rows: props.rows,
        maxlength: props.maxlength,
        resize: props.resize,
        'auto-resize': props.autoResize || undefined,
        disabled: props.disabled || undefined,
        'onMi-input': (e: Event) => {
          const val = (e as CustomEvent<{ value: string }>).detail?.value ?? '';
          emit('update:modelValue', val);
        },
      });
  },
});

export const MiCheckbox = /* @__PURE__ */ defineComponent({
  name: 'MiCheckbox',
  props: {
    modelValue: { type: Boolean, default: false },
    indeterminate: { type: Boolean, default: false },
    size: { type: String as PropType<MiCheckboxSize>, default: 'md' },
    disabled: { type: Boolean, default: false },
    hint: { type: String, default: '' },
    sound: { type: Boolean, default: false },
  },
  emits: ['update:modelValue'],
  setup(props, { slots, emit, attrs }) {
    defineMiCheckbox();
    return () =>
      h(
        'mi-checkbox',
        {
          ...attrs,
          checked: props.modelValue,
          indeterminate: props.indeterminate || undefined,
          size: props.size,
          disabled: props.disabled || undefined,
          hint: props.hint,
          sound: props.sound || undefined,
          'onMi-change': (e: Event) => {
            const checked = Boolean((e as CustomEvent<{ checked: boolean }>).detail?.checked);
            emit('update:modelValue', checked);
          },
        },
        slots.default?.()
      );
  },
});

export const MiSwitch = /* @__PURE__ */ defineComponent({
  name: 'MiSwitch',
  props: {
    modelValue: { type: Boolean, default: false },
    size: { type: String as PropType<MiSwitchSize>, default: 'md' },
    labelPosition: { type: String as PropType<MiSwitchLabelPosition>, default: 'right' },
    disabled: { type: Boolean, default: false },
    hint: { type: String, default: '' },
    sound: { type: Boolean, default: false },
  },
  emits: ['update:modelValue'],
  setup(props, { slots, emit, attrs }) {
    defineMiSwitch();
    return () =>
      h(
        'mi-switch',
        {
          ...attrs,
          checked: props.modelValue,
          size: props.size,
          'label-position': props.labelPosition,
          disabled: props.disabled || undefined,
          hint: props.hint,
          sound: props.sound || undefined,
          'onMi-change': (e: Event) => {
            const checked = Boolean((e as CustomEvent<{ checked: boolean }>).detail?.checked);
            emit('update:modelValue', checked);
          },
        },
        slots.default?.()
      );
  },
});

export const MiRadioGroup = /* @__PURE__ */ defineComponent({
  name: 'MiRadioGroup',
  props: {
    modelValue: { type: String, default: '' },
    options: { type: Array as PropType<MiRadioOption[]>, default: () => [] },
    label: { type: String, default: '' },
    orientation: { type: String as PropType<MiRadioOrientation>, default: 'vertical' },
    variant: { type: String as PropType<MiRadioVariant>, default: 'default' },
    disabled: { type: Boolean, default: false },
  },
  emits: ['update:modelValue'],
  setup(props, { emit, attrs }) {
    defineMiRadioGroup();
    return () =>
      h('mi-radio-group', {
        ...attrs,
        value: props.modelValue,
        '.options': props.options,
        label: props.label,
        orientation: props.orientation,
        variant: props.variant,
        disabled: props.disabled || undefined,
        'onMi-change': (e: Event) => {
          const val = (e as CustomEvent<{ value: string }>).detail?.value ?? '';
          emit('update:modelValue', val);
        },
      });
  },
});

export const MiSelect = /* @__PURE__ */ defineComponent({
  name: 'MiSelect',
  props: {
    modelValue: { type: String, default: '' },
    multiple: { type: Boolean, default: false },
    values: { type: Array as PropType<string[]>, default: () => [] },
    maxTagCount: { type: Number, default: 3 },
    selectAll: { type: Boolean, default: false },
    options: { type: Array as PropType<MiSelectOption[]>, default: () => [] },
    label: { type: String, default: '' },
    placeholder: { type: String, default: 'Select an option...' },
    hint: { type: String, default: '' },
    error: { type: String, default: '' },
    size: { type: String as PropType<MiSelectSize>, default: 'md' },
    searchable: { type: Boolean, default: false },
    creatable: { type: Boolean, default: false },
    loading: { type: Boolean, default: false },
    createLabel: { type: String, default: 'Create' },
    loadingText: { type: String, default: 'Loading options...' },
    emptyText: { type: String, default: 'No matching options' },
    clearable: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    sound: { type: Boolean, default: false },
  },
  emits: ['update:modelValue', 'update:values', 'search', 'create'],
  setup(props, { emit, attrs }) {
    defineMiSelect();
    return () =>
      h('mi-select', {
        ...attrs,
        value: props.modelValue,
        multiple: props.multiple || undefined,
        '.values': props.values,
        'max-tag-count': props.maxTagCount,
        'select-all': props.selectAll || undefined,
        '.options': props.options,
        label: props.label,
        placeholder: props.placeholder,
        hint: props.hint,
        error: props.error,
        size: props.size,
        searchable: props.searchable || undefined,
        creatable: props.creatable || undefined,
        loading: props.loading || undefined,
        'create-label': props.createLabel,
        'loading-text': props.loadingText,
        'empty-text': props.emptyText,
        clearable: props.clearable || undefined,
        disabled: props.disabled || undefined,
        sound: props.sound || undefined,
        'onMi-change': (e: Event) => {
          const val = (e as CustomEvent<{ value: string }>).detail?.value ?? '';
          emit('update:modelValue', val);
        },
        'onMi-values-change': (e: Event) => {
          const vals = (e as CustomEvent<{ values: string[] }>).detail?.values ?? [];
          emit('update:values', vals);
        },
        'onMi-search': (e: Event) => {
          emit('search', (e as CustomEvent<{ query: string }>).detail?.query ?? '', e);
        },
        'onMi-create': (e: Event) => {
          emit('create', (e as CustomEvent<{ value: string; label: string; option: MiSelectOption }>).detail, e);
        },
      });
  },
});
