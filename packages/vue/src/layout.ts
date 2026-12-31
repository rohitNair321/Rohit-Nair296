import { defineComponent, h, type PropType } from 'vue';
import {
  defineMiAccordion,
  defineMiAlert,
  defineMiBadge,
  defineMiCard,
  defineMiDialog,
  defineMiSkeleton,
  defineMiSpinner,
  defineMiTable,
  defineMiTabs,
  defineMiTooltip,
  type MiAccordionItem,
  type MiAccordionVariant,
  type MiAlertConfirmVariant,
  type MiAlertVariant,
  type MiBadgeAppearance,
  type MiBadgeSize,
  type MiBadgeVariant,
  type MiCardPadding,
  type MiCardVariant,
  type MiDialogPlacement,
  type MiDialogSize,
  type MiSkeletonPreset,
  type MiSkeletonShape,
  type MiSpinnerSize,
  type MiSpinnerType,
  type MiSpinnerVariant,
  type MiTabItem,
  type MiTableColumn,
  type MiTableGroupMeta,
  type MiTableQueryDetail,
  type MiTableRowAction,
  type MiTableRowActionDetail,
  type MiTableRowClickDetail,
  type MiTableSelectionDetail,
  type MiTabsVariant,
  type MiTooltipPlacement,
} from '@mimas-ui/elements';


export const MiCard = /* @__PURE__ */ defineComponent({
  name: 'MiCard',
  props: {
    variant: { type: String as PropType<MiCardVariant>, default: 'default' },
    padding: { type: String as PropType<MiCardPadding>, default: 'md' },
  },
  setup(props, { slots, attrs }) {
    defineMiCard();
    return () =>
      h(
        'mi-card',
        { ...attrs, variant: props.variant, padding: props.padding },
        [
          slots.header ? h('div', { slot: 'header' }, slots.header()) : null,
          slots.default?.(),
          slots.footer ? h('div', { slot: 'footer' }, slots.footer()) : null,
        ]
      );
  },
});

export const MiBadge = /* @__PURE__ */ defineComponent({
  name: 'MiBadge',
  props: {
    variant: { type: String as PropType<MiBadgeVariant>, default: 'primary' },
    appearance: { type: String as PropType<MiBadgeAppearance>, default: 'soft' },
    size: { type: String as PropType<MiBadgeSize>, default: 'md' },
    dot: { type: Boolean, default: false },
    pulse: { type: Boolean, default: false },
    dismissible: { type: Boolean, default: false },
  },
  emits: ['dismiss'],
  setup(props, { slots, emit, attrs }) {
    defineMiBadge();
    return () =>
      h(
        'mi-badge',
        {
          ...attrs,
          variant: props.variant,
          appearance: props.appearance,
          size: props.size,
          dot: props.dot || undefined,
          pulse: props.pulse || undefined,
          dismissible: props.dismissible || undefined,
          'onMi-dismiss': (e: Event) => emit('dismiss', e),
        },
        slots.default?.()
      );
  },
});

export const MiAccordion = /* @__PURE__ */ defineComponent({
  name: 'MiAccordion',
  props: {
    items: { type: Array as PropType<MiAccordionItem[]>, default: () => [] },
    multiple: { type: Boolean, default: false },
    variant: { type: String as PropType<MiAccordionVariant>, default: 'bordered' },
  },
  emits: ['change'],
  setup(props, { emit, attrs }) {
    defineMiAccordion();
    return () =>
      h('mi-accordion', {
        ...attrs,
        '.items': props.items,
        multiple: props.multiple || undefined,
        variant: props.variant,
        'onMi-change': (e: Event) => emit('change', (e as CustomEvent).detail),
      });
  },
});

export const MiTabs = /* @__PURE__ */ defineComponent({
  name: 'MiTabs',
  props: {
    modelValue: { type: String, default: '' },
    tabs: { type: Array as PropType<MiTabItem[]>, default: () => [] },
    variant: { type: String as PropType<MiTabsVariant>, default: 'pill' },
    barOnly: { type: Boolean, default: false },
  },
  emits: ['update:modelValue', 'change'],
  setup(props, { slots, emit, attrs }) {
    defineMiTabs();
    return () =>
      h(
        'mi-tabs',
        {
          ...attrs,
          value: props.modelValue,
          '.tabs': props.tabs,
          variant: props.variant,
          '.barOnly': props.barOnly,
          'onMi-change': (e: Event) => {
            const detail = (e as CustomEvent<{ value: string; tab: MiTabItem }>).detail;
            emit('update:modelValue', detail?.value ?? '');
            emit('change', detail);
          },
        },
        slots.default?.()
      );
  },
});

export const MiTooltip = /* @__PURE__ */ defineComponent({
  name: 'MiTooltip',
  props: {
    content: { type: String, default: '' },
    placement: { type: String as PropType<MiTooltipPlacement>, default: 'top' },
    delay: { type: Number, default: 120 },
    disabled: { type: Boolean, default: false },
    disableOnTouch: { type: Boolean, default: true },
  },
  setup(props, { slots, attrs }) {
    defineMiTooltip();
    return () =>
      h(
        'mi-tooltip',
        {
          ...attrs,
          content: props.content,
          placement: props.placement,
          '.delay': props.delay,
          '.disabled': props.disabled,
          '.disableOnTouch': props.disableOnTouch,
        },
        slots.default?.()
      );
  },
});

export const MiSpinner = /* @__PURE__ */ defineComponent({
  name: 'MiSpinner',
  props: {
    size: { type: String as PropType<MiSpinnerSize>, default: 'md' },
    variant: { type: String as PropType<MiSpinnerVariant>, default: 'primary' },
    type: { type: String as PropType<MiSpinnerType>, default: 'ring' },
    label: { type: String, default: 'Loading' },
  },
  setup(props, { attrs }) {
    defineMiSpinner();
    return () =>
      h('mi-spinner', {
        ...attrs,
        size: props.size,
        variant: props.variant,
        type: props.type,
        label: props.label,
      });
  },
});

export const MiSkeleton = /* @__PURE__ */ defineComponent({
  name: 'MiSkeleton',
  props: {
    shape: { type: String as PropType<MiSkeletonShape>, default: 'rect' },
    preset: { type: String as PropType<MiSkeletonPreset>, default: 'custom' },
    rows: { type: Number, default: 3 },
    width: { type: String, default: '100%' },
    height: { type: String, default: '16px' },
    animated: { type: Boolean, default: true },
  },
  setup(props, { attrs }) {
    defineMiSkeleton();
    return () =>
      h('mi-skeleton', {
        ...attrs,
        shape: props.shape,
        preset: props.preset,
        rows: props.rows,
        width: props.width,
        height: props.height,
        animated: props.animated,
      });
  },
});

export const MiDialog = /* @__PURE__ */ defineComponent({
  name: 'MiDialog',
  props: {
    modelValue: { type: Boolean, default: false },
    title: { type: String, default: '' },
    size: { type: String as PropType<MiDialogSize>, default: 'md' },
    placement: { type: String as PropType<MiDialogPlacement>, default: 'center' },
    closeOnBackdrop: { type: Boolean, default: true },
    closeOnEscape: { type: Boolean, default: true },
  },
  emits: ['update:modelValue', 'close'],
  setup(props, { slots, emit, attrs }) {
    defineMiDialog();
    return () =>
      h(
        'mi-dialog',
        {
          ...attrs,
          open: props.modelValue || undefined,
          title: props.title,
          size: props.size,
          placement: props.placement,
          'close-on-backdrop': props.closeOnBackdrop,
          'close-on-escape': props.closeOnEscape,
          'onMi-close': (e: Event) => {
            emit('update:modelValue', false);
            emit('close', (e as CustomEvent).detail);
          },
        },
        [
          slots.default?.(),
          slots.footer ? h('div', { slot: 'footer' }, slots.footer()) : null,
        ]
      );
  },
});

export const MiAlert = /* @__PURE__ */ defineComponent({
  name: 'MiAlert',
  props: {
    modelValue: { type: Boolean, default: false },
    variant: { type: String as PropType<MiAlertVariant>, default: 'info' },
    confirmVariant: { type: String as PropType<MiAlertConfirmVariant>, default: 'auto' },
    title: { type: String, default: '' },
    message: { type: String, default: '' },
    confirmText: { type: String, default: 'OK' },
    cancelText: { type: String, default: 'Cancel' },
    showCancel: { type: Boolean, default: false },
    closeOnBackdrop: { type: Boolean, default: true },
    sound: { type: Boolean, default: false },
  },
  emits: ['update:modelValue', 'confirm', 'cancel'],
  setup(props, { emit, attrs }) {
    defineMiAlert();
    return () =>
      h('mi-alert', {
        ...attrs,
        open: props.modelValue || undefined,
        variant: props.variant,
        'confirm-variant': props.confirmVariant,
        title: props.title,
        message: props.message,
        'confirm-text': props.confirmText,
        'cancel-text': props.cancelText,
        '.showCancel': props.showCancel,
        '.closeOnBackdrop': props.closeOnBackdrop,
        sound: props.sound || undefined,
        'onMi-confirm': () => {
          emit('update:modelValue', false);
          emit('confirm');
        },
        'onMi-cancel': () => {
          emit('update:modelValue', false);
          emit('cancel');
        },
      });
  },
});

export const MiTable = /* @__PURE__ */ defineComponent({
  name: 'MiTable',
  props: {
    columns: { type: Array as PropType<MiTableColumn[]>, default: () => [] },
    rows: { type: Array as PropType<Record<string, unknown>[]>, default: () => [] },
    rowKey: { type: String, default: 'id' },
    mode: { type: String as PropType<'client' | 'server'>, default: 'client' },
    searchable: { type: Boolean, default: true },
    searchPlaceholder: { type: String, default: 'Search records...' },
    search: { type: String, default: '' },
    sortBy: { type: String, default: '' },
    sortDir: { type: String as PropType<'asc' | 'desc'>, default: 'asc' },
    paginated: { type: Boolean, default: true },
    page: { type: Number, default: 1 },
    pageSize: { type: Number, default: 6 },
    total: { type: Number, default: 0 },
    selectable: { type: Boolean, default: false },
    selectedKeys: { type: Array as PropType<string[]>, default: undefined },
    striped: { type: Boolean, default: false },
    compact: { type: Boolean, default: false },
    loading: { type: Boolean, default: false },
    emptyText: { type: String, default: 'No matching records found.' },
    responsive: { type: String as PropType<'stack' | 'scroll'>, default: 'stack' },
    stickyHeader: { type: Boolean, default: false },
    maxHeight: { type: String, default: '' },
    childrenKey: { type: String, default: '' },
    defaultExpandAll: { type: Boolean, default: false },
    columnToggle: { type: Boolean, default: false },
    exportable: { type: Boolean, default: false },
    exportFilename: { type: String, default: 'mimas-table-export.csv' },
    groupBy: { type: String, default: '' },
    groupMeta: { type: Object as PropType<Record<string, MiTableGroupMeta>>, default: undefined },
    showSummary: { type: Boolean, default: false },
    summaryValues: { type: Object as PropType<Record<string, string | number>>, default: undefined },
    rowActions: { type: Array as PropType<MiTableRowAction[]>, default: () => [] },
  },
  emits: ['query-change', 'selection-change', 'row-click', 'expand-change', 'export', 'row-action'],
  setup(props, { slots, emit, attrs }) {
    defineMiTable();
    return () =>
      h(
        'mi-table',
        {
          ...attrs,
          '.columns': props.columns,
          '.rows': props.rows,
          ...(props.selectedKeys !== undefined ? { '.selectedKeys': props.selectedKeys } : {}),
          rowKey: props.rowKey,
          mode: props.mode,
          '.searchable': props.searchable,
          searchPlaceholder: props.searchPlaceholder,
          search: props.search,
          sortBy: props.sortBy,
          sortDir: props.sortDir,
          '.paginated': props.paginated,
          '.page': props.page,
          '.pageSize': props.pageSize,
          '.total': props.total,
          '.selectable': props.selectable,
          '.striped': props.striped,
          '.compact': props.compact,
          '.loading': props.loading,
          emptyText: props.emptyText,
          responsive: props.responsive,
          '.stickyHeader': props.stickyHeader,
          maxHeight: props.maxHeight,
          childrenKey: props.childrenKey,
          '.defaultExpandAll': props.defaultExpandAll,
          '.columnToggle': props.columnToggle,
          '.exportable': props.exportable,
          exportFilename: props.exportFilename,
          '.groupBy': props.groupBy,
          ...(props.groupMeta !== undefined ? { '.groupMeta': props.groupMeta } : {}),
          '.showSummary': props.showSummary,
          ...(props.summaryValues !== undefined ? { '.summaryValues': props.summaryValues } : {}),
          '.rowActions': props.rowActions,
          'onMi-query-change': (e: Event) =>
            emit('query-change', (e as CustomEvent<MiTableQueryDetail>).detail),
          'onMi-selection-change': (e: Event) =>
            emit('selection-change', (e as CustomEvent<MiTableSelectionDetail>).detail),
          'onMi-row-click': (e: Event) =>
            emit('row-click', (e as CustomEvent<MiTableRowClickDetail>).detail),
          'onMi-expand-change': (e: Event) =>
            emit('expand-change', (e as CustomEvent<{ expandedKeys: string[] }>).detail),
          'onMi-export': (e: Event) =>
            emit('export', (e as CustomEvent<{ csv: string; rowCount: number }>).detail),
          'onMi-row-action': (e: Event) =>
            emit('row-action', (e as CustomEvent<MiTableRowActionDetail>).detail),
        },
        slots.default?.()
      );
  },
});
