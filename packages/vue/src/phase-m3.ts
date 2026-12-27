import { defineComponent, h, type PropType } from 'vue';
import {
  defineMiCalendar,
  defineMiDatePicker,
  type MiCalendarChangeDetail,
  type MiCalendarMode,
  type MiCalendarRangeChangeDetail,
  type MiDatePickerChangeDetail,
  type MiDatePreset,
  type MiFloatingPlacement,
} from '@mimas-ui/elements';

export const MiCalendar = /* @__PURE__ */ defineComponent({
  name: 'MiCalendar',
  props: {
    mode: { type: String as PropType<MiCalendarMode>, default: 'single' },
    modelValue: { type: String, default: undefined },
    rangeStart: { type: String, default: undefined },
    rangeEnd: { type: String, default: undefined },
    months: { type: Number as PropType<1 | 2>, default: 1 },
    min: { type: String, default: '' },
    max: { type: String, default: '' },
    disabledDates: { type: Array as PropType<string[]>, default: () => [] },
    weekStartsOn: { type: Number as PropType<0 | 1>, default: 0 },
    locale: { type: String, default: 'en-US' },
    borderless: { type: Boolean, default: false },
  },
  emits: ['update:modelValue', 'update:rangeStart', 'update:rangeEnd', 'change', 'range-change'],
  setup(props, { emit, attrs }) {
    defineMiCalendar();
    return () =>
      h('mi-calendar', {
        ...attrs,
        mode: props.mode,
        ...(props.modelValue !== undefined ? { '.value': props.modelValue } : {}),
        ...(props.rangeStart !== undefined ? { '.rangeStart': props.rangeStart } : {}),
        ...(props.rangeEnd !== undefined ? { '.rangeEnd': props.rangeEnd } : {}),
        '.months': props.months,
        min: props.min,
        max: props.max,
        '.disabledDates': props.disabledDates,
        '.weekStartsOn': props.weekStartsOn,
        locale: props.locale,
        '.borderless': props.borderless,
        'onMi-change': (e: Event) => {
          const ce = e as CustomEvent<MiCalendarChangeDetail>;
          emit('update:modelValue', ce.detail.value);
          emit('change', ce.detail.value);
        },
        'onMi-range-change': (e: Event) => {
          const ce = e as CustomEvent<MiCalendarRangeChangeDetail>;
          emit('update:rangeStart', ce.detail.start);
          emit('update:rangeEnd', ce.detail.end);
          emit('range-change', ce.detail);
        },
      });
  },
});

export const MiDatePicker = /* @__PURE__ */ defineComponent({
  name: 'MiDatePicker',
  props: {
    mode: { type: String as PropType<MiCalendarMode>, default: 'single' },
    modelValue: { type: String, default: undefined },
    rangeStart: { type: String, default: undefined },
    rangeEnd: { type: String, default: undefined },
    months: { type: Number as PropType<1 | 2>, default: 1 },
    label: { type: String, default: '' },
    placeholder: { type: String, default: 'Select date' },
    hint: { type: String, default: '' },
    error: { type: String, default: '' },
    min: { type: String, default: '' },
    max: { type: String, default: '' },
    disabledDates: { type: Array as PropType<string[]>, default: () => [] },
    presets: { type: Array as PropType<MiDatePreset[]>, default: () => [] },
    showPresets: { type: Boolean, default: false },
    clearable: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    required: { type: Boolean, default: false },
    open: { type: Boolean, default: undefined },
    placement: { type: String as PropType<MiFloatingPlacement>, default: 'bottom-start' },
    closeOnSelect: { type: Boolean, default: true },
    weekStartsOn: { type: Number as PropType<0 | 1>, default: 0 },
    locale: { type: String, default: 'en-US' },
  },
  emits: ['update:modelValue', 'update:rangeStart', 'update:rangeEnd', 'update:open', 'change', 'clear'],
  setup(props, { emit, attrs }) {
    defineMiDatePicker();
    return () =>
      h('mi-date-picker', {
        ...attrs,
        mode: props.mode,
        ...(props.modelValue !== undefined ? { '.value': props.modelValue } : {}),
        ...(props.rangeStart !== undefined ? { '.rangeStart': props.rangeStart } : {}),
        ...(props.rangeEnd !== undefined ? { '.rangeEnd': props.rangeEnd } : {}),
        '.months': props.months,
        label: props.label,
        placeholder: props.placeholder,
        hint: props.hint,
        error: props.error,
        min: props.min,
        max: props.max,
        '.disabledDates': props.disabledDates,
        '.presets': props.presets,
        '.showPresets': props.showPresets,
        '.clearable': props.clearable,
        '.disabled': props.disabled,
        '.required': props.required,
        ...(props.open !== undefined ? { '.open': props.open } : {}),
        placement: props.placement,
        '.closeOnSelect': props.closeOnSelect,
        '.weekStartsOn': props.weekStartsOn,
        locale: props.locale,
        'onMi-change': (e: Event) => {
          const ce = e as CustomEvent<MiDatePickerChangeDetail>;
          emit('update:modelValue', ce.detail.value);
          emit('update:rangeStart', ce.detail.rangeStart);
          emit('update:rangeEnd', ce.detail.rangeEnd);
          emit('change', ce.detail);
        },
        'onMi-open-change': (e: Event) =>
          emit('update:open', (e as CustomEvent<{ open: boolean }>).detail.open),
        'onMi-clear': () => emit('clear'),
      });
  },
});
