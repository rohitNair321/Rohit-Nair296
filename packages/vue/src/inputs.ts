import { defineComponent, h, type PropType } from 'vue';
import {
  defineMiButtonGroup,
  defineMiFileUpload,
  defineMiOtpInput,
  defineMiPasswordInput,
  defineMiSlider,
  defineMiTagInput,
  type MiButtonGroupOrientation,
  type MiPasswordStrength,
  type MiUploadedFileItem,
} from '@mimas-ui/elements';


export const MiOtpInput = /* @__PURE__ */ defineComponent({
  name: 'MiOtpInput',
  props: {
    modelValue: { type: String, default: '' },
    length: { type: Number, default: 6 },
    label: { type: String, default: '' },
    hint: { type: String, default: '' },
    error: { type: String, default: '' },
    masked: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    alphanumeric: { type: Boolean, default: false },
  },
  emits: ['update:modelValue', 'complete'],
  setup(props, { emit, attrs }) {
    defineMiOtpInput();
    return () =>
      h('mi-otp-input', {
        ...attrs,
        value: props.modelValue,
        length: props.length,
        label: props.label,
        hint: props.hint,
        error: props.error,
        masked: props.masked || undefined,
        disabled: props.disabled || undefined,
        alphanumeric: props.alphanumeric || undefined,
        'onMi-input': (e: Event) => emit('update:modelValue', (e as CustomEvent<{ value: string }>).detail.value),
        'onMi-complete': (e: Event) => emit('complete', (e as CustomEvent<{ value: string }>).detail.value),
      });
  },
});

export const MiPasswordInput = /* @__PURE__ */ defineComponent({
  name: 'MiPasswordInput',
  props: {
    modelValue: { type: String, default: '' },
    label: { type: String, default: 'Password' },
    placeholder: { type: String, default: 'Enter strong password' },
    error: { type: String, default: '' },
    minLength: { type: Number, default: 8 },
    showMeter: { type: Boolean, default: true },
    showRules: { type: Boolean, default: true },
    generatable: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
  },
  emits: ['update:modelValue', 'strength'],
  setup(props, { emit, attrs }) {
    defineMiPasswordInput();
    return () =>
      h('mi-password-input', {
        ...attrs,
        value: props.modelValue,
        label: props.label,
        placeholder: props.placeholder,
        error: props.error,
        'min-length': props.minLength,
        'show-meter': props.showMeter,
        'show-rules': props.showRules,
        generatable: props.generatable || undefined,
        disabled: props.disabled || undefined,
        'onMi-input': (e: Event) => {
          const d = (e as CustomEvent<{ value: string; strength: MiPasswordStrength }>).detail;
          emit('update:modelValue', d.value);
          emit('strength', d.strength);
        },
      });
  },
});

export const MiSlider = /* @__PURE__ */ defineComponent({
  name: 'MiSlider',
  props: {
    modelValue: { type: Number, default: 50 },
    min: { type: Number, default: 0 },
    max: { type: Number, default: 100 },
    step: { type: Number, default: 1 },
    label: { type: String, default: '' },
    unit: { type: String, default: '' },
    showValue: { type: Boolean, default: true },
    showBounds: { type: Boolean, default: true },
    disabled: { type: Boolean, default: false },
  },
  emits: ['update:modelValue'],
  setup(props, { emit, attrs }) {
    defineMiSlider();
    return () =>
      h('mi-slider', {
        ...attrs,
        value: props.modelValue,
        min: props.min,
        max: props.max,
        step: props.step,
        label: props.label,
        unit: props.unit,
        'show-value': props.showValue,
        'show-bounds': props.showBounds,
        disabled: props.disabled || undefined,
        'onMi-input': (e: Event) => emit('update:modelValue', (e as CustomEvent<{ value: number }>).detail.value),
      });
  },
});

export const MiFileUpload = /* @__PURE__ */ defineComponent({
  name: 'MiFileUpload',
  props: {
    label: { type: String, default: '' },
    accept: { type: String, default: '' },
    multiple: { type: Boolean, default: false },
    maxSizeMb: { type: Number, default: 10 },
    hint: { type: String, default: 'Drag & drop files here, or click to browse' },
    disabled: { type: Boolean, default: false },
  },
  emits: ['files-change'],
  setup(props, { emit, attrs }) {
    defineMiFileUpload();
    return () =>
      h('mi-file-upload', {
        ...attrs,
        label: props.label,
        accept: props.accept,
        multiple: props.multiple || undefined,
        'max-size-mb': props.maxSizeMb,
        hint: props.hint,
        disabled: props.disabled || undefined,
        'onMi-files-change': (e: Event) =>
          emit('files-change', (e as CustomEvent<{ files: File[]; items: MiUploadedFileItem[] }>).detail),
      });
  },
});

export const MiTagInput = /* @__PURE__ */ defineComponent({
  name: 'MiTagInput',
  props: {
    modelValue: { type: Array as PropType<string[]>, default: () => [] },
    suggestions: { type: Array as PropType<string[]>, default: () => [] },
    label: { type: String, default: '' },
    placeholder: { type: String, default: 'Type and press Enter...' },
    hint: { type: String, default: '' },
    maxTags: { type: Number, default: 20 },
    disabled: { type: Boolean, default: false },
  },
  emits: ['update:modelValue'],
  setup(props, { emit, attrs }) {
    defineMiTagInput();
    return () =>
      h('mi-tag-input', {
        ...attrs,
        '.value': props.modelValue,
        '.suggestions': props.suggestions,
        label: props.label,
        placeholder: props.placeholder,
        hint: props.hint,
        'max-tags': props.maxTags,
        disabled: props.disabled || undefined,
        'onMi-change': (e: Event) => emit('update:modelValue', (e as CustomEvent<{ value: string[] }>).detail.value),
      });
  },
});

export const MiButtonGroup = /* @__PURE__ */ defineComponent({
  name: 'MiButtonGroup',
  props: {
    orientation: { type: String as PropType<MiButtonGroupOrientation>, default: 'horizontal' },
    attached: { type: Boolean, default: true },
    label: { type: String, default: 'Button group' },
  },
  setup(props, { slots, attrs }) {
    defineMiButtonGroup();
    return () =>
      h(
        'mi-button-group',
        { ...attrs, orientation: props.orientation, attached: props.attached, label: props.label },
        slots.default?.()
      );
  },
});
