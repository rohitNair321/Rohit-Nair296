import { defineComponent, h, type PropType } from 'vue';
import {
  defineMiCopyButton,
  defineMiDiffViewer,
  defineMiEmptyState,
  defineMiKbd,
  defineMiSplitPane,
  defineMiStatCard,
  defineMiTimeline,
  type MiCopyButtonSize,
  type MiCopyButtonVariant,
  type MiCopyDetail,
  type MiDiffMode,
  type MiEmptyStateIcon,
  type MiEmptyStateSize,
  type MiEmptyStateVariant,
  type MiKbdSize,
  type MiKbdVariant,
  type MiSplitOrientation,
  type MiSplitResizeDetail,
  type MiStatCardVariant,
  type MiStatTrend,
  type MiTimelineAlign,
  type MiTimelineItem,
  type MiTimelineItemClickDetail,
} from '@mimas-ui/elements';

export const MiKbd = /* @__PURE__ */ defineComponent({
  name: 'MiKbd',
  props: {
    keys: { type: Array as PropType<string[]>, default: () => [] },
    size: { type: String as PropType<MiKbdSize>, default: 'md' },
    variant: { type: String as PropType<MiKbdVariant>, default: 'default' },
    separator: { type: String, default: '' },
  },
  setup(props, { slots, attrs }) {
    defineMiKbd();
    return () =>
      h(
        'mi-kbd',
        {
          ...attrs,
          '.keys': props.keys,
          size: props.size,
          variant: props.variant,
          separator: props.separator,
        },
        slots.default?.()
      );
  },
});

export const MiCopyButton = /* @__PURE__ */ defineComponent({
  name: 'MiCopyButton',
  props: {
    value: { type: String, default: '' },
    label: { type: String, default: '' },
    copiedLabel: { type: String, default: 'Copied' },
    variant: { type: String as PropType<MiCopyButtonVariant>, default: 'outline' },
    size: { type: String as PropType<MiCopyButtonSize>, default: 'sm' },
    timeout: { type: Number, default: 1800 },
    sound: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
  },
  emits: ['copy'],
  setup(props, { emit, attrs }) {
    defineMiCopyButton();
    return () =>
      h('mi-copy-button', {
        ...attrs,
        '.value': props.value,
        label: props.label,
        'copied-label': props.copiedLabel,
        variant: props.variant,
        size: props.size,
        '.timeout': props.timeout,
        '.sound': props.sound,
        '.disabled': props.disabled,
        'onMi-copy': (e: Event) => emit('copy', (e as CustomEvent<MiCopyDetail>).detail, e),
      });
  },
});

export const MiEmptyState = /* @__PURE__ */ defineComponent({
  name: 'MiEmptyState',
  props: {
    title: { type: String, default: 'Nothing here yet' },
    description: { type: String, default: '' },
    icon: { type: String as PropType<MiEmptyStateIcon>, default: 'inbox' },
    size: { type: String as PropType<MiEmptyStateSize>, default: 'md' },
    variant: { type: String as PropType<MiEmptyStateVariant>, default: 'dashed' },
  },
  setup(props, { slots, attrs }) {
    defineMiEmptyState();
    return () =>
      h(
        'mi-empty-state',
        {
          ...attrs,
          '.title': props.title,
          description: props.description,
          icon: props.icon,
          size: props.size,
          variant: props.variant,
        },
        [
          slots.icon ? h('span', { slot: 'icon', style: 'display:contents' }, slots.icon()) : null,
          slots.default?.(),
          slots.actions ? h('span', { slot: 'actions', style: 'display:contents' }, slots.actions()) : null,
        ]
      );
  },
});

export const MiStatCard = /* @__PURE__ */ defineComponent({
  name: 'MiStatCard',
  props: {
    label: { type: String, default: '' },
    value: { type: String, default: '' },
    delta: { type: String, default: '' },
    trend: { type: String as PropType<MiStatTrend>, default: 'neutral' },
    comparison: { type: String, default: '' },
    variant: { type: String as PropType<MiStatCardVariant>, default: 'default' },
    loading: { type: Boolean, default: false },
  },
  setup(props, { slots, attrs }) {
    defineMiStatCard();
    return () =>
      h(
        'mi-stat-card',
        {
          ...attrs,
          label: props.label,
          value: props.value,
          delta: props.delta,
          trend: props.trend,
          comparison: props.comparison,
          variant: props.variant,
          '.loading': props.loading,
        },
        [
          slots.icon ? h('span', { slot: 'icon' }, slots.icon()) : null,
          slots.chart ? h('div', { slot: 'chart' }, slots.chart()) : null,
          slots.footer ? h('div', { slot: 'footer' }, slots.footer()) : null,
        ]
      );
  },
});

export const MiTimeline = /* @__PURE__ */ defineComponent({
  name: 'MiTimeline',
  props: {
    items: { type: Array as PropType<MiTimelineItem[]>, default: () => [] },
    align: { type: String as PropType<MiTimelineAlign>, default: 'left' },
    compact: { type: Boolean, default: false },
    clickable: { type: Boolean, default: false },
  },
  emits: ['item-click'],
  setup(props, { slots, emit, attrs }) {
    defineMiTimeline();
    return () =>
      h(
        'mi-timeline',
        {
          ...attrs,
          '.items': props.items,
          align: props.align,
          '.compact': props.compact,
          '.clickable': props.clickable,
          'onMi-item-click': (e: Event) => emit('item-click', (e as CustomEvent<MiTimelineItemClickDetail>).detail, e),
        },
        slots.default?.()
      );
  },
});

export const MiSplitPane = /* @__PURE__ */ defineComponent({
  name: 'MiSplitPane',
  props: {
    orientation: { type: String as PropType<MiSplitOrientation>, default: 'horizontal' },
    modelValue: { type: Number, default: undefined },
    min: { type: Number, default: 15 },
    max: { type: Number, default: 85 },
    height: { type: String, default: '420px' },
    stackOnMobile: { type: Boolean, default: true },
    disabled: { type: Boolean, default: false },
    label: { type: String, default: 'Resize panels' },
  },
  emits: ['update:modelValue', 'resize'],
  setup(props, { slots, emit, attrs }) {
    defineMiSplitPane();
    return () =>
      h(
        'mi-split-pane',
        {
          ...attrs,
          orientation: props.orientation,
          ...(props.modelValue !== undefined ? { '.position': props.modelValue } : {}),
          '.min': props.min,
          '.max': props.max,
          height: props.height,
          '.stackOnMobile': props.stackOnMobile,
          '.disabled': props.disabled,
          label: props.label,
          'onMi-resize': (e: Event) => {
            const ce = e as CustomEvent<MiSplitResizeDetail>;
            emit('update:modelValue', ce.detail.position);
            emit('resize', ce.detail.position, ce);
          },
        },
        [
          slots.start ? h('div', { slot: 'start' }, slots.start()) : null,
          slots.end ? h('div', { slot: 'end' }, slots.end()) : null,
          slots.default?.(),
        ]
      );
  },
});

export const MiDiffViewer = /* @__PURE__ */ defineComponent({
  name: 'MiDiffViewer',
  props: {
    original: { type: String, default: '' },
    modified: { type: String, default: '' },
    filename: { type: String, default: '' },
    originalLabel: { type: String, default: 'Original' },
    modifiedLabel: { type: String, default: 'Modified' },
    mode: { type: String as PropType<MiDiffMode>, default: 'split' },
    showLineNumbers: { type: Boolean, default: true },
    showStats: { type: Boolean, default: true },
    copyable: { type: Boolean, default: true },
    maxHeight: { type: String, default: '420px' },
  },
  emits: ['mode-change'],
  setup(props, { emit, attrs }) {
    defineMiDiffViewer();
    return () =>
      h('mi-diff-viewer', {
        ...attrs,
        '.original': props.original,
        '.modified': props.modified,
        filename: props.filename,
        'original-label': props.originalLabel,
        'modified-label': props.modifiedLabel,
        mode: props.mode,
        '.showLineNumbers': props.showLineNumbers,
        '.showStats': props.showStats,
        '.copyable': props.copyable,
        'max-height': props.maxHeight,
        'onMi-mode-change': (e: Event) => emit('mode-change', (e as CustomEvent<{ mode: MiDiffMode }>).detail.mode, e),
      });
  },
});
