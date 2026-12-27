import { Comment, defineComponent, h, ref, type PropType } from 'vue';
import {
  defineMiKanban,
  defineMiQrCode,
  defineMiSignaturePad,
  type MiKanbanAddClickDetail,
  type MiKanbanCard,
  type MiKanbanCardClickDetail,
  type MiKanbanColumn,
  type MiKanbanElement,
  type MiKanbanMobileView,
  type MiKanbanMoveDetail,
  type MiQrCodeDownloadDetail,
  type MiQrCodeEcLevel,
  type MiQrCodeElement,
  type MiQrCodeVariant,
  type MiSignatureApproveDetail,
  type MiSignatureChangeDetail,
  type MiSignaturePadElement,
} from '@mimas-ui/elements';

export const MiQrCode = /* @__PURE__ */ defineComponent({
  name: 'MiQrCode',
  props: {
    value: { type: String, required: true },
    size: { type: Number, default: 200 },
    ecLevel: { type: String as PropType<MiQrCodeEcLevel>, default: 'M' },
    variant: { type: String as PropType<MiQrCodeVariant>, default: 'rounded' },
    fgColor: { type: String, default: '#0F172A' },
    bgColor: { type: String, default: '#FFFFFF' },
    quietZone: { type: Number, default: 4 },
    logoSrc: { type: String, default: '' },
    logoSizeRatio: { type: Number, default: 0.22 },
    label: { type: String, default: 'QR code' },
    caption: { type: String, default: '' },
    downloadable: { type: Boolean, default: false },
    filename: { type: String, default: 'mimas-qr' },
  },
  emits: ['download', 'error'],
  setup(props, { emit, slots, attrs, expose }) {
    defineMiQrCode();
    const elRef = ref<MiQrCodeElement | null>(null);
    expose({
      toSvgString: () => elRef.value?.toSvgString() ?? '',
      toDataUrl: (scale = 2) => elRef.value?.toDataUrl(scale) ?? Promise.resolve(''),
      download: (format: 'png' | 'svg' = 'png', filename?: string) =>
        elRef.value?.download(format, filename) ?? Promise.resolve(),
    });
    return () => {
      const logoNodes = slots.logo?.().filter((vnode) => vnode.type !== Comment) ?? [];
      return h(
        'mi-qr-code',
        {
          ...attrs,
          ref: elRef,
          '.value': props.value,
          '.size': props.size,
          '.ecLevel': props.ecLevel,
          '.variant': props.variant,
          '.fgColor': props.fgColor,
          '.bgColor': props.bgColor,
          '.quietZone': props.quietZone,
          '.logoSrc': props.logoSrc,
          '.logoSizeRatio': props.logoSizeRatio,
          '.label': props.label,
          '.caption': props.caption,
          '.downloadable': props.downloadable,
          '.filename': props.filename,
          'onMi-download': (e: Event) => emit('download', (e as CustomEvent<MiQrCodeDownloadDetail>).detail),
          'onMi-error': (e: Event) => emit('error', (e as CustomEvent<{ message: string }>).detail.message),
        },
        [
          slots.default?.(),
          logoNodes.length > 0 ? h('span', { slot: 'logo', style: 'display:contents' }, logoNodes) : null,
        ]
      );
    };
  },
});

export const MiSignaturePad = /* @__PURE__ */ defineComponent({
  name: 'MiSignaturePad',
  props: {
    modelValue: { type: String, default: undefined },
    label: { type: String, default: 'Signature' },
    placeholder: { type: String, default: 'Sign above the line' },
    height: { type: Number, default: 180 },
    penColor: { type: String, default: '#0F172A' },
    penWidth: { type: Number, default: 2.5 },
    penColors: { type: Array as PropType<string[]>, default: undefined },
    showSwatches: { type: Boolean, default: true },
    showBaseline: { type: Boolean, default: true },
    allowTypeMode: { type: Boolean, default: true },
    showActions: { type: Boolean, default: true },
    approveLabel: { type: String, default: 'Approve' },
    disabled: { type: Boolean, default: false },
    readonly: { type: Boolean, default: false },
  },
  emits: ['update:modelValue', 'change', 'approve', 'clear'],
  setup(props, { emit, attrs, expose }) {
    defineMiSignaturePad();
    const elRef = ref<MiSignaturePadElement | null>(null);
    expose({
      undo: () => elRef.value?.undo(),
      clear: () => elRef.value?.clear(),
      isEmpty: () => elRef.value?.isEmpty() ?? true,
      toDataUrl: (type: 'image/png' | 'image/jpeg' = 'image/png', backgroundColor?: string) =>
        elRef.value?.toDataUrl(type, backgroundColor) ?? '',
      toSvgString: () => elRef.value?.toSvgString() ?? '',
      getStrokes: () => elRef.value?.getStrokes() ?? [],
    });
    return () =>
      h('mi-signature-pad', {
        ...attrs,
        ref: elRef,
        ...(props.modelValue !== undefined ? { '.value': props.modelValue } : {}),
        '.label': props.label,
        '.placeholder': props.placeholder,
        '.height': props.height,
        '.penColor': props.penColor,
        '.penWidth': props.penWidth,
        ...(props.penColors ? { '.penColors': props.penColors } : {}),
        '.showSwatches': props.showSwatches,
        '.showBaseline': props.showBaseline,
        '.allowTypeMode': props.allowTypeMode,
        '.showActions': props.showActions,
        '.approveLabel': props.approveLabel,
        '.disabled': props.disabled,
        '.readonly': props.readonly,
        'onMi-change': (e: Event) => {
          const detail = (e as CustomEvent<MiSignatureChangeDetail>).detail;
          emit('update:modelValue', detail.dataUrl);
          emit('change', detail);
        },
        'onMi-approve': (e: Event) => {
          const detail = (e as CustomEvent<MiSignatureApproveDetail>).detail;
          emit('update:modelValue', detail.dataUrl);
          emit('approve', detail);
        },
        'onMi-clear': () => {
          emit('update:modelValue', '');
          emit('clear');
        },
      });
  },
});

export const MiKanban = /* @__PURE__ */ defineComponent({
  name: 'MiKanban',
  props: {
    columns: { type: Array as PropType<MiKanbanColumn[]>, default: () => [] },
    cards: { type: Array as PropType<MiKanbanCard[]>, default: () => [] },
    mobileView: { type: String as PropType<MiKanbanMobileView>, default: 'tabs' },
    showAddCard: { type: Boolean, default: true },
    readonly: { type: Boolean, default: false },
    boardLabel: { type: String, default: 'Kanban board' },
  },
  emits: ['update:cards', 'card-move', 'card-click', 'add-click'],
  setup(props, { emit, attrs, expose }) {
    defineMiKanban();
    const elRef = ref<MiKanbanElement | null>(null);
    expose({
      moveCard: (cardId: string, toColumnId: string, toIndex?: number) =>
        elRef.value?.moveCard(cardId, toColumnId, toIndex),
    });
    return () =>
      h('mi-kanban', {
        ...attrs,
        ref: elRef,
        '.columns': props.columns,
        '.cards': props.cards,
        '.mobileView': props.mobileView,
        '.showAddCard': props.showAddCard,
        '.readonly': props.readonly,
        '.boardLabel': props.boardLabel,
        'onMi-card-move': (e: Event) => {
          const detail = (e as CustomEvent<MiKanbanMoveDetail>).detail;
          emit('update:cards', detail.cards);
          emit('card-move', detail);
        },
        'onMi-card-click': (e: Event) => emit('card-click', (e as CustomEvent<MiKanbanCardClickDetail>).detail),
        'onMi-add-click': (e: Event) => emit('add-click', (e as CustomEvent<MiKanbanAddClickDetail>).detail),
      });
  },
});
