import { defineComponent, h, type PropType } from 'vue';
import {
  defineMiContextMenu,
  defineMiDropdownMenu,
  defineMiPopover,
  type MiFloatingPlacement,
  type MiMenuItem,
  type MiMenuSelectDetail,
  type MiPopoverPlacement,
} from '@mimas-ui/elements';

export const MiPopover = /* @__PURE__ */ defineComponent({
  name: 'MiPopover',
  props: {
    modelValue: { type: Boolean, default: undefined },
    placement: { type: String as PropType<MiPopoverPlacement>, default: 'bottom-start' },
    offset: { type: Number, default: 8 },
    width: { type: String, default: '' },
    title: { type: String, default: '' },
    closable: { type: Boolean, default: false },
    closeOnOutsideClick: { type: Boolean, default: true },
    closeOnEscape: { type: Boolean, default: true },
    disabled: { type: Boolean, default: false },
  },
  emits: ['update:modelValue', 'open', 'close'],
  setup(props, { slots, emit, attrs }) {
    defineMiPopover();
    return () =>
      h(
        'mi-popover',
        {
          ...attrs,
          ...(props.modelValue !== undefined ? { '.open': props.modelValue } : {}),
          placement: props.placement,
          offset: props.offset,
          width: props.width,
          title: props.title,
          '.closable': props.closable,
          '.closeOnOutsideClick': props.closeOnOutsideClick,
          '.closeOnEscape': props.closeOnEscape,
          disabled: props.disabled || undefined,
          'onMi-open-change': (e: Event) => emit('update:modelValue', (e as CustomEvent<{ open: boolean }>).detail.open),
          'onMi-open': () => emit('open'),
          'onMi-close': () => emit('close'),
        },
        [
          slots.trigger ? h('span', { slot: 'trigger', style: 'display:contents;' }, slots.trigger()) : null,
          slots.header ? h('div', { slot: 'header' }, slots.header()) : null,
          slots.default?.(),
          slots.footer ? h('div', { slot: 'footer' }, slots.footer()) : null,
        ]
      );
  },
});

export const MiDropdownMenu = /* @__PURE__ */ defineComponent({
  name: 'MiDropdownMenu',
  props: {
    items: { type: Array as PropType<MiMenuItem[]>, default: () => [] },
    modelValue: { type: Boolean, default: undefined },
    placement: { type: String as PropType<MiFloatingPlacement>, default: 'bottom-start' },
    offset: { type: Number, default: 6 },
    disabled: { type: Boolean, default: false },
    closeOnSelect: { type: Boolean, default: true },
    label: { type: String, default: 'Actions menu' },
  },
  emits: ['select', 'update:modelValue'],
  setup(props, { slots, emit, attrs }) {
    defineMiDropdownMenu();
    return () =>
      h(
        'mi-dropdown-menu',
        {
          ...attrs,
          '.items': props.items,
          ...(props.modelValue !== undefined ? { '.open': props.modelValue } : {}),
          placement: props.placement,
          offset: props.offset,
          disabled: props.disabled || undefined,
          '.closeOnSelect': props.closeOnSelect,
          label: props.label,
          'onMi-select': (e: Event) => emit('select', (e as CustomEvent<MiMenuSelectDetail>).detail),
          'onMi-open-change': (e: Event) => emit('update:modelValue', (e as CustomEvent<{ open: boolean }>).detail.open),
        },
        slots.trigger ? [h('span', { slot: 'trigger', style: 'display:contents;' }, slots.trigger())] : slots.default?.()
      );
  },
});

export const MiContextMenu = /* @__PURE__ */ defineComponent({
  name: 'MiContextMenu',
  props: {
    items: { type: Array as PropType<MiMenuItem[]>, default: () => [] },
    modelValue: { type: Boolean, default: undefined },
    disabled: { type: Boolean, default: false },
    label: { type: String, default: 'Context menu' },
  },
  emits: ['select', 'update:modelValue'],
  setup(props, { slots, emit, attrs }) {
    defineMiContextMenu();
    return () =>
      h(
        'mi-context-menu',
        {
          ...attrs,
          '.items': props.items,
          ...(props.modelValue !== undefined ? { '.open': props.modelValue } : {}),
          disabled: props.disabled || undefined,
          label: props.label,
          'onMi-select': (e: Event) => emit('select', (e as CustomEvent<MiMenuSelectDetail>).detail),
          'onMi-open-change': (e: Event) => emit('update:modelValue', (e as CustomEvent<{ open: boolean }>).detail.open),
        },
        slots.default?.()
      );
  },
});
