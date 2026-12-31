import { defineComponent, h, type PropType } from 'vue';
import {
  defineMiAvatar,
  defineMiBannerAlert,
  defineMiDrawer,
  defineMiHoverCard,
  defineMiIcon,
  defineMiPagination,
  type MiAvatarShape,
  type MiAvatarSize,
  type MiAvatarStatus,
  type MiBannerAlertAppearance,
  type MiBannerAlertVariant,
  type MiDrawerSide,
  type MiDrawerSize,
  type MiHoverCardPlacement,
  type MiIconName,
  type MiPaginationChangeDetail,
  type MiPaginationInfoFormat,
  type MiPaginationInfoPosition,
  type MiPaginationItemStatus,
  type MiPaginationShape,
  type MiPaginationSize,
} from '@mimas-ui/elements';


export const MiDrawer = /* @__PURE__ */ defineComponent({
  name: 'MiDrawer',
  props: {
    modelValue: { type: Boolean, default: false },
    side: { type: String as PropType<MiDrawerSide>, default: 'right' },
    size: { type: String as PropType<MiDrawerSize>, default: 'md' },
    title: { type: String, default: '' },
    description: { type: String, default: '' },
    closable: { type: Boolean, default: true },
    closeOnBackdrop: { type: Boolean, default: true },
    closeOnEscape: { type: Boolean, default: true },
  },
  emits: ['update:modelValue', 'close'],
  setup(props, { slots, emit, attrs }) {
    defineMiDrawer();
    return () =>
      h(
        'mi-drawer',
        {
          ...attrs,
          open: props.modelValue || undefined,
          side: props.side,
          size: props.size,
          title: props.title,
          description: props.description,
          closable: props.closable,
          'close-on-backdrop': props.closeOnBackdrop,
          'close-on-escape': props.closeOnEscape,
          'onMi-close': (e: Event) => {
            emit('update:modelValue', false);
            emit('close', (e as CustomEvent).detail);
          },
        },
        [slots.default?.(), slots.footer ? h('div', { slot: 'footer' }, slots.footer()) : null]
      );
  },
});

export const MiHoverCard = /* @__PURE__ */ defineComponent({
  name: 'MiHoverCard',
  props: {
    placement: { type: String as PropType<MiHoverCardPlacement>, default: 'bottom' },
    openDelay: { type: Number, default: 160 },
    closeDelay: { type: Number, default: 200 },
    width: { type: String, default: '290px' },
    openOnFocus: { type: Boolean, default: true },
    disableOnTouch: { type: Boolean, default: true },
  },
  emits: ['open-change'],
  setup(props, { slots, emit, attrs }) {
    defineMiHoverCard();
    return () =>
      h(
        'mi-hover-card',
        {
          ...attrs,
          placement: props.placement,
          '.openDelay': props.openDelay,
          '.closeDelay': props.closeDelay,
          width: props.width,
          '.openOnFocus': props.openOnFocus,
          '.disableOnTouch': props.disableOnTouch,
          'onMi-open-change': (e: Event) => {
            const ce = e as CustomEvent<{ open: boolean }>;
            emit('open-change', Boolean(ce.detail?.open), ce);
          },
        },
        [slots.default?.(), slots.content ? h('div', { slot: 'content' }, slots.content()) : null]
      );
  },
});

export const MiBannerAlert = /* @__PURE__ */ defineComponent({
  name: 'MiBannerAlert',
  props: {
    variant: { type: String as PropType<MiBannerAlertVariant>, default: 'info' },
    appearance: { type: String as PropType<MiBannerAlertAppearance>, default: 'soft' },
    title: { type: String, default: '' },
    message: { type: String, default: '' },
    dismissible: { type: Boolean, default: false },
  },
  emits: ['dismiss'],
  setup(props, { slots, emit, attrs }) {
    defineMiBannerAlert();
    return () =>
      h(
        'mi-banner-alert',
        {
          ...attrs,
          variant: props.variant,
          appearance: props.appearance,
          title: props.title,
          message: props.message,
          dismissible: props.dismissible || undefined,
          'onMi-dismiss': (e: Event) => emit('dismiss', e),
        },
        [slots.default?.(), slots.action ? h('div', { slot: 'action' }, slots.action()) : null]
      );
  },
});

export const MiPagination = /* @__PURE__ */ defineComponent({
  name: 'MiPagination',
  props: {
    modelValue: { type: Number, default: 1 },
    total: { type: Number, required: true },
    pageSize: { type: Number, default: 10 },
    siblings: { type: Number, default: 1 },
    showEdges: { type: Boolean, default: true },
    showArrows: { type: Boolean, default: true },
    showInfo: { type: Boolean, default: true },
    infoFormat: { type: String as PropType<MiPaginationInfoFormat>, default: 'range' },
    infoPosition: { type: String as PropType<MiPaginationInfoPosition>, default: 'start' },
    showPageSize: { type: Boolean, default: false },
    pageSizeOptions: { type: Array as PropType<number[]>, default: () => [10, 20, 50, 100] },
    compact: { type: Boolean, default: false },
    scrollable: { type: Boolean, default: false },
    size: { type: String as PropType<MiPaginationSize>, default: 'md' },
    shape: { type: String as PropType<MiPaginationShape>, default: 'rounded' },
    itemStatuses: { type: Object as PropType<Record<number, MiPaginationItemStatus>>, default: () => ({}) },
  },
  emits: ['update:modelValue', 'page-change'],
  setup(props, { emit, attrs }) {
    defineMiPagination();
    return () =>
      h('mi-pagination', {
        ...attrs,
        '.page': props.modelValue,
        '.total': props.total,
        '.pageSize': props.pageSize,
        '.siblings': props.siblings,
        '.showEdges': props.showEdges,
        '.showArrows': props.showArrows,
        '.showInfo': props.showInfo,
        'info-format': props.infoFormat,
        'info-position': props.infoPosition,
        '.showPageSize': props.showPageSize,
        '.pageSizeOptions': props.pageSizeOptions,
        '.compact': props.compact,
        '.scrollable': props.scrollable,
        size: props.size,
        shape: props.shape,
        '.itemStatuses': props.itemStatuses,
        'onMi-page-change': (e: Event) => {
          const detail = (e as CustomEvent<MiPaginationChangeDetail>).detail;
          emit('update:modelValue', detail.page);
          emit('page-change', detail);
        },
      });
  },
});

export const MiIcon = /* @__PURE__ */ defineComponent({
  name: 'MiIcon',
  props: {
    name: { type: String as PropType<MiIconName>, required: true },
    size: { type: Number, default: 18 },
    strokeWidth: { type: Number, default: 1.85 },
    label: { type: String, default: '' },
  },
  setup(props, { attrs }) {
    defineMiIcon();
    return () =>
      h('mi-icon', {
        ...attrs,
        name: props.name,
        size: props.size,
        'stroke-width': props.strokeWidth,
        label: props.label,
      });
  },
});

export const MiAvatar = /* @__PURE__ */ defineComponent({
  name: 'MiAvatar',
  props: {
    src: { type: String, default: '' },
    name: { type: String, default: '' },
    alt: { type: String, default: '' },
    size: { type: String as PropType<MiAvatarSize>, default: 'md' },
    shape: { type: String as PropType<MiAvatarShape>, default: 'circle' },
    status: { type: String as PropType<MiAvatarStatus>, default: 'none' },
  },
  setup(props, { attrs }) {
    defineMiAvatar();
    return () =>
      h('mi-avatar', {
        ...attrs,
        src: props.src,
        name: props.name,
        alt: props.alt,
        size: props.size,
        shape: props.shape,
        status: props.status,
      });
  },
});
