import { defineComponent, h, ref, type PropType } from 'vue';
import {
  defineMiIndicator,
  defineMiSidebar,
  defineMiTimer,
  type MiIndicatorPosition,
  type MiIndicatorSize,
  type MiIndicatorVariant,
  type MiSidebarElement,
  type MiSidebarSection,
  type MiSidebarSelectDetail,
  type MiTimerElement,
  type MiTimerMode,
  type MiTimerSize,
  type MiTimerStateChangeDetail,
  type MiTimerTickDetail,
  type MiTimerTone,
  type MiTimerVariant,
} from '@mimas-ui/elements';

export const MiTimer = /* @__PURE__ */ defineComponent({
  name: 'MiTimer',
  props: {
    mode: { type: String as PropType<MiTimerMode>, default: 'countdown' },
    variant: { type: String as PropType<MiTimerVariant>, default: 'pill' },
    size: { type: String as PropType<MiTimerSize>, default: 'md' },
    tone: { type: String as PropType<MiTimerTone>, default: 'primary' },
    duration: { type: Number, default: 3600 },
    autoStart: { type: Boolean, default: false },
    label: { type: String, default: '' },
    showLabel: { type: Boolean, default: true },
    showRing: { type: Boolean, default: true },
    showControls: { type: Boolean, default: true },
    showReset: { type: Boolean, default: false },
    showHours: { type: Boolean, default: false },
    warningThreshold: { type: Number, default: 300 },
    dangerThreshold: { type: Number, default: 60 },
    sound: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
  },
  emits: ['tick', 'complete', 'state-change'],
  setup(props, { emit, attrs, expose }) {
    defineMiTimer();
    const elRef = ref<MiTimerElement | null>(null);
    expose({
      start: () => elRef.value?.start(),
      pause: () => elRef.value?.pause(),
      toggle: () => elRef.value?.toggle(),
      reset: (newDuration?: number) => elRef.value?.reset(newDuration),
    });

    return () =>
      h('mi-timer', {
        ...attrs,
        ref: elRef,
        mode: props.mode,
        variant: props.variant,
        size: props.size,
        tone: props.tone,
        '.duration': props.duration,
        '.autoStart': props.autoStart,
        label: props.label,
        '.showLabel': props.showLabel,
        '.showRing': props.showRing,
        '.showControls': props.showControls,
        '.showReset': props.showReset,
        '.showHours': props.showHours,
        '.warningThreshold': props.warningThreshold,
        '.dangerThreshold': props.dangerThreshold,
        '.sound': props.sound,
        '.disabled': props.disabled,
        'onMi-tick': (e: Event) => emit('tick', (e as CustomEvent<MiTimerTickDetail>).detail, e),
        'onMi-complete': (e: Event) =>
          emit('complete', (e as CustomEvent<{ duration: number; elapsed: number }>).detail, e),
        'onMi-state-change': (e: Event) =>
          emit('state-change', (e as CustomEvent<MiTimerStateChangeDetail>).detail, e),
      });
  },
});

export const MiIndicator = /* @__PURE__ */ defineComponent({
  name: 'MiIndicator',
  props: {
    count: { type: Number, default: undefined },
    max: { type: Number, default: 99 },
    label: { type: String, default: '' },
    dot: { type: Boolean, default: false },
    showZero: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    variant: { type: String as PropType<MiIndicatorVariant>, default: 'danger' },
    position: { type: String as PropType<MiIndicatorPosition>, default: 'top-right' },
    size: { type: String as PropType<MiIndicatorSize>, default: 'md' },
    offset: { type: Number, default: 2 },
    pulse: { type: Boolean, default: false },
    bordered: { type: Boolean, default: true },
    statusLabel: { type: String, default: '' },
  },
  setup(props, { slots, attrs }) {
    defineMiIndicator();
    return () =>
      h(
        'mi-indicator',
        {
          ...attrs,
          '.count': props.count,
          '.max': props.max,
          label: props.label,
          '.dot': props.dot,
          '.showZero': props.showZero,
          '.disabled': props.disabled,
          variant: props.variant,
          position: props.position,
          size: props.size,
          '.offset': props.offset,
          '.pulse': props.pulse,
          '.bordered': props.bordered,
          'status-label': props.statusLabel,
        },
        slots.default?.()
      );
  },
});

export const MiSidebar = /* @__PURE__ */ defineComponent({
  name: 'MiSidebar',
  props: {
    sections: { type: Array as PropType<MiSidebarSection[]>, default: () => [] },
    activeId: { type: String, default: undefined },
    collapsed: { type: Boolean, default: undefined },
    mobileOpen: { type: Boolean, default: undefined },
    drawerOnly: { type: Boolean, default: false },
    brandName: { type: String, default: '' },
    brandSubtitle: { type: String, default: '' },
    width: { type: String, default: '256px' },
    collapsedWidth: { type: String, default: '72px' },
    height: { type: String, default: '100%' },
    collapsible: { type: Boolean, default: true },
    bordered: { type: Boolean, default: true },
    label: { type: String, default: 'Sidebar navigation' },
  },
  emits: [
    'select',
    'update:activeId',
    'update:collapsed',
    'collapse-change',
    'update:mobileOpen',
    'mobile-open-change',
  ],
  setup(props, { slots, emit, attrs, expose }) {
    defineMiSidebar();
    const elRef = ref<MiSidebarElement | null>(null);
    expose({
      toggleCollapsed: () => elRef.value?.toggleCollapsed(),
      closeMobile: () => elRef.value?.closeMobile(),
    });

    return () =>
      h(
        'mi-sidebar',
        {
          ...attrs,
          ref: elRef,
          '.sections': props.sections,
          ...(props.activeId !== undefined ? { '.activeId': props.activeId } : {}),
          ...(props.collapsed !== undefined ? { '.collapsed': props.collapsed } : {}),
          ...(props.mobileOpen !== undefined ? { '.mobileOpen': props.mobileOpen } : {}),
          '.drawerOnly': props.drawerOnly,
          'brand-name': props.brandName,
          'brand-subtitle': props.brandSubtitle,
          width: props.width,
          'collapsed-width': props.collapsedWidth,
          height: props.height,
          '.collapsible': props.collapsible,
          '.bordered': props.bordered,
          label: props.label,
          'onMi-select': (e: Event) => {
            const ce = e as CustomEvent<MiSidebarSelectDetail>;
            emit('update:activeId', ce.detail.id);
            emit('select', ce.detail, ce);
          },
          'onMi-collapse-change': (e: Event) => {
            const ce = e as CustomEvent<{ collapsed: boolean }>;
            emit('update:collapsed', ce.detail.collapsed);
            emit('collapse-change', ce.detail.collapsed, ce);
          },
          'onMi-mobile-open-change': (e: Event) => {
            const ce = e as CustomEvent<{ open: boolean }>;
            emit('update:mobileOpen', ce.detail.open);
            emit('mobile-open-change', ce.detail.open, ce);
          },
        },
        [
          slots['brand-icon'] ? h('span', { slot: 'brand-icon', style: 'display:contents' }, slots['brand-icon']()) : null,
          slots['header-actions']
            ? h('span', { slot: 'header-actions', style: 'display:contents' }, slots['header-actions']())
            : null,
          slots.footer ? h('div', { slot: 'footer', style: 'display:contents' }, slots.footer()) : null,
          slots.default?.(),
        ]
      );
  },
});
