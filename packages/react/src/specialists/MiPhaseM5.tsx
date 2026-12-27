import React, { useEffect, useRef } from 'react';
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

export interface MiQrCodeProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onError'> {
  value: string;
  size?: number;
  ecLevel?: MiQrCodeEcLevel;
  variant?: MiQrCodeVariant;
  fgColor?: string;
  bgColor?: string;
  quietZone?: number;
  logoSrc?: string;
  logoSizeRatio?: number;
  label?: string;
  caption?: string;
  downloadable?: boolean;
  filename?: string;
  onDownload?: (detail: MiQrCodeDownloadDetail, event: CustomEvent<MiQrCodeDownloadDetail>) => void;
  onError?: (message: string) => void;
}

export const MiQrCode = /* @__PURE__ */ React.forwardRef<MiQrCodeElement, MiQrCodeProps>(function MiQrCode(
  {
    value,
    size = 200,
    ecLevel = 'M',
    variant = 'rounded',
    fgColor = '#0F172A',
    bgColor = '#FFFFFF',
    quietZone = 4,
    logoSrc = '',
    logoSizeRatio = 0.22,
    label = 'QR code',
    caption = '',
    downloadable = false,
    filename = 'mimas-qr',
    onDownload,
    onError,
    className,
    style,
    children,
    ...rest
  },
  forwardedRef
) {
  defineMiQrCode();
  const ref = useRef<MiQrCodeElement | null>(null);
  const setRef = (node: MiQrCodeElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.value = value;
    el.size = size;
    el.ecLevel = ecLevel;
    el.variant = variant;
    el.fgColor = fgColor;
    el.bgColor = bgColor;
    el.quietZone = quietZone;
    el.logoSrc = logoSrc;
    el.logoSizeRatio = logoSizeRatio;
    el.label = label;
    el.caption = caption;
    el.downloadable = downloadable;
    el.filename = filename;
  }, [value, size, ecLevel, variant, fgColor, bgColor, quietZone, logoSrc, logoSizeRatio, label, caption, downloadable, filename]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onDownload) return;
    const h = (e: Event) => {
      const ce = e as CustomEvent<MiQrCodeDownloadDetail>;
      onDownload(ce.detail, ce);
    };
    el.addEventListener('mi-download', h);
    return () => el.removeEventListener('mi-download', h);
  }, [onDownload]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onError) return;
    const h = (e: Event) => onError((e as CustomEvent<{ message: string }>).detail.message);
    el.addEventListener('mi-error', h);
    return () => el.removeEventListener('mi-error', h);
  }, [onError]);

  return React.createElement('mi-qr-code', { ...rest, ref: setRef, class: className, style }, children);
});

export interface MiSignaturePadProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange'> {
  value?: string;
  label?: string;
  placeholder?: string;
  height?: number;
  penColor?: string;
  penWidth?: number;
  penColors?: string[];
  showSwatches?: boolean;
  showBaseline?: boolean;
  allowTypeMode?: boolean;
  showActions?: boolean;
  approveLabel?: string;
  disabled?: boolean;
  readOnly?: boolean;
  onChange?: (detail: MiSignatureChangeDetail, event: CustomEvent<MiSignatureChangeDetail>) => void;
  onApprove?: (detail: MiSignatureApproveDetail, event: CustomEvent<MiSignatureApproveDetail>) => void;
  onClear?: () => void;
}

export const MiSignaturePad = /* @__PURE__ */ React.forwardRef<MiSignaturePadElement, MiSignaturePadProps>(
  function MiSignaturePad(
    {
      value,
      label = 'Signature',
      placeholder = 'Sign above the line',
      height = 180,
      penColor = '#0F172A',
      penWidth = 2.5,
      penColors,
      showSwatches = true,
      showBaseline = true,
      allowTypeMode = true,
      showActions = true,
      approveLabel = 'Approve',
      disabled = false,
      readOnly = false,
      onChange,
      onApprove,
      onClear,
      className,
      style,
      ...rest
    },
    forwardedRef
  ) {
    defineMiSignaturePad();
    const ref = useRef<MiSignaturePadElement | null>(null);
    const setRef = (node: MiSignaturePadElement | null) => {
      ref.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    };

    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      if (value !== undefined) el.value = value;
      el.label = label;
      el.placeholder = placeholder;
      el.height = height;
      el.penColor = penColor;
      el.penWidth = penWidth;
      if (penColors) el.penColors = penColors;
      el.showSwatches = showSwatches;
      el.showBaseline = showBaseline;
      el.allowTypeMode = allowTypeMode;
      el.showActions = showActions;
      el.approveLabel = approveLabel;
      el.disabled = disabled;
      el.readonly = readOnly;
    }, [
      value,
      label,
      placeholder,
      height,
      penColor,
      penWidth,
      penColors,
      showSwatches,
      showBaseline,
      allowTypeMode,
      showActions,
      approveLabel,
      disabled,
      readOnly,
    ]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !onChange) return;
      const h = (e: Event) => {
        const ce = e as CustomEvent<MiSignatureChangeDetail>;
        onChange(ce.detail, ce);
      };
      el.addEventListener('mi-change', h);
      return () => el.removeEventListener('mi-change', h);
    }, [onChange]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !onApprove) return;
      const h = (e: Event) => {
        const ce = e as CustomEvent<MiSignatureApproveDetail>;
        onApprove(ce.detail, ce);
      };
      el.addEventListener('mi-approve', h);
      return () => el.removeEventListener('mi-approve', h);
    }, [onApprove]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !onClear) return;
      const h = () => onClear();
      el.addEventListener('mi-clear', h);
      return () => el.removeEventListener('mi-clear', h);
    }, [onClear]);

    return React.createElement('mi-signature-pad', { ...rest, ref: setRef, class: className, style });
  }
);

export interface MiKanbanProps extends React.HTMLAttributes<HTMLElement> {
  columns: MiKanbanColumn[];
  cards: MiKanbanCard[];
  mobileView?: MiKanbanMobileView;
  showAddCard?: boolean;
  readOnly?: boolean;
  boardLabel?: string;
  onCardMove?: (detail: MiKanbanMoveDetail, event: CustomEvent<MiKanbanMoveDetail>) => void;
  onCardClick?: (detail: MiKanbanCardClickDetail, event: CustomEvent<MiKanbanCardClickDetail>) => void;
  onAddClick?: (detail: MiKanbanAddClickDetail, event: CustomEvent<MiKanbanAddClickDetail>) => void;
}

export const MiKanban = /* @__PURE__ */ React.forwardRef<MiKanbanElement, MiKanbanProps>(function MiKanban(
  {
    columns,
    cards,
    mobileView = 'tabs',
    showAddCard = true,
    readOnly = false,
    boardLabel = 'Kanban board',
    onCardMove,
    onCardClick,
    onAddClick,
    className,
    style,
    ...rest
  },
  forwardedRef
) {
  defineMiKanban();
  const ref = useRef<MiKanbanElement | null>(null);
  const setRef = (node: MiKanbanElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.columns = columns;
    el.cards = cards;
    el.mobileView = mobileView;
    el.showAddCard = showAddCard;
    el.readonly = readOnly;
    el.boardLabel = boardLabel;
  }, [columns, cards, mobileView, showAddCard, readOnly, boardLabel]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onCardMove) return;
    const h = (e: Event) => {
      const ce = e as CustomEvent<MiKanbanMoveDetail>;
      onCardMove(ce.detail, ce);
    };
    el.addEventListener('mi-card-move', h);
    return () => el.removeEventListener('mi-card-move', h);
  }, [onCardMove]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onCardClick) return;
    const h = (e: Event) => {
      const ce = e as CustomEvent<MiKanbanCardClickDetail>;
      onCardClick(ce.detail, ce);
    };
    el.addEventListener('mi-card-click', h);
    return () => el.removeEventListener('mi-card-click', h);
  }, [onCardClick]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onAddClick) return;
    const h = (e: Event) => {
      const ce = e as CustomEvent<MiKanbanAddClickDetail>;
      onAddClick(ce.detail, ce);
    };
    el.addEventListener('mi-add-click', h);
    return () => el.removeEventListener('mi-add-click', h);
  }, [onAddClick]);

  return React.createElement('mi-kanban', { ...rest, ref: setRef, class: className, style });
});
