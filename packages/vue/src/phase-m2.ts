import { defineComponent, h, type PropType } from 'vue';
import {
  defineMiBreadcrumb,
  defineMiCommandPalette,
  defineMiNavMenu,
  defineMiProgress,
  defineMiStepper,
  type MiBreadcrumbClickDetail,
  type MiBreadcrumbItem,
  type MiCommandItem,
  type MiCommandSelectDetail,
  type MiNavSection,
  type MiNavSelectDetail,
  type MiProgressSize,
  type MiProgressTone,
  type MiProgressVariant,
  type MiStepClickDetail,
  type MiStepItem,
  type MiStepperOrientation,
} from '@mimas-ui/elements';

export const MiBreadcrumb = /* @__PURE__ */ defineComponent({
  name: 'MiBreadcrumb',
  props: {
    items: { type: Array as PropType<MiBreadcrumbItem[]>, default: () => [] },
    separator: { type: String, default: '/' },
    maxItems: { type: Number, default: 0 },
    label: { type: String, default: 'Breadcrumb' },
  },
  emits: ['navigate'],
  setup(props, { emit, attrs }) {
    defineMiBreadcrumb();
    return () =>
      h('mi-breadcrumb', {
        ...attrs,
        '.items': props.items,
        separator: props.separator,
        '.maxItems': props.maxItems,
        label: props.label,
        'onMi-navigate': (e: Event) => {
          const ce = e as CustomEvent<MiBreadcrumbClickDetail>;
          emit('navigate', ce.detail, ce);
        },
      });
  },
});

export const MiStepper = /* @__PURE__ */ defineComponent({
  name: 'MiStepper',
  props: {
    steps: { type: Array as PropType<MiStepItem[]>, default: () => [] },
    active: { type: Number, default: undefined },
    orientation: { type: String as PropType<MiStepperOrientation>, default: 'horizontal' },
    clickable: { type: Boolean, default: false },
  },
  emits: ['step-click', 'update:active'],
  setup(props, { emit, attrs }) {
    defineMiStepper();
    return () =>
      h('mi-stepper', {
        ...attrs,
        '.steps': props.steps,
        ...(props.active !== undefined ? { '.active': props.active } : {}),
        orientation: props.orientation,
        '.clickable': props.clickable,
        'onMi-step-click': (e: Event) => {
          const ce = e as CustomEvent<MiStepClickDetail>;
          emit('update:active', ce.detail.index);
          emit('step-click', ce.detail, ce);
        },
      });
  },
});

export const MiProgress = /* @__PURE__ */ defineComponent({
  name: 'MiProgress',
  props: {
    value: { type: Number, default: 0 },
    max: { type: Number, default: 100 },
    buffer: { type: Number, default: 0 },
    variant: { type: String as PropType<MiProgressVariant>, default: 'linear' },
    tone: { type: String as PropType<MiProgressTone>, default: 'primary' },
    size: { type: String as PropType<MiProgressSize>, default: 'md' },
    label: { type: String, default: '' },
    showValue: { type: Boolean, default: false },
    indeterminate: { type: Boolean, default: false },
    striped: { type: Boolean, default: false },
    flush: { type: Boolean, default: false },
    ringSize: { type: Number, default: 0 },
  },
  setup(props, { attrs }) {
    defineMiProgress();
    return () =>
      h('mi-progress', {
        ...attrs,
        '.value': props.value,
        '.max': props.max,
        '.buffer': props.buffer,
        variant: props.variant,
        tone: props.tone,
        size: props.size,
        label: props.label,
        '.showValue': props.showValue,
        '.indeterminate': props.indeterminate,
        '.striped': props.striped,
        '.flush': props.flush,
        '.ringSize': props.ringSize,
      });
  },
});

export const MiCommandPalette = /* @__PURE__ */ defineComponent({
  name: 'MiCommandPalette',
  props: {
    modelValue: { type: Boolean, default: undefined },
    items: { type: Array as PropType<MiCommandItem[]>, default: () => [] },
    placeholder: { type: String, default: 'Type a command or search...' },
    rootLabel: { type: String, default: 'Home' },
    emptyText: { type: String, default: 'No matching commands found.' },
    shortcut: { type: String, default: 'k' },
  },
  emits: ['update:modelValue', 'select'],
  setup(props, { emit, attrs }) {
    defineMiCommandPalette();
    return () =>
      h('mi-command-palette', {
        ...attrs,
        ...(props.modelValue !== undefined ? { '.open': props.modelValue } : {}),
        '.items': props.items,
        placeholder: props.placeholder,
        '.rootLabel': props.rootLabel,
        '.emptyText': props.emptyText,
        shortcut: props.shortcut,
        'onMi-open-change': (e: Event) => emit('update:modelValue', (e as CustomEvent<{ open: boolean }>).detail.open),
        'onMi-select': (e: Event) => emit('select', (e as CustomEvent<MiCommandSelectDetail>).detail),
      });
  },
});

export const MiNavMenu = /* @__PURE__ */ defineComponent({
  name: 'MiNavMenu',
  props: {
    sections: { type: Array as PropType<MiNavSection[]>, default: () => [] },
    label: { type: String, default: 'Main navigation' },
  },
  emits: ['navigate'],
  setup(props, { slots, emit, attrs }) {
    defineMiNavMenu();
    return () =>
      h(
        'mi-nav-menu',
        {
          ...attrs,
          '.sections': props.sections,
          label: props.label,
          'onMi-navigate': (e: Event) => {
            const ce = e as CustomEvent<MiNavSelectDetail>;
            emit('navigate', ce.detail, ce);
          },
        },
        [
          slots.brand ? h('span', { slot: 'brand', style: 'display:contents;' }, slots.brand()) : null,
          slots.actions ? h('span', { slot: 'actions', style: 'display:contents;' }, slots.actions()) : null,
          slots.default?.(),
        ]
      );
  },
});
