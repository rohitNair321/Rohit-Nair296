import React, { useEffect, useRef } from 'react';
import {
  defineMiAvatar,
  defineMiBannerAlert,
  defineMiDrawer,
  defineMiHoverCard,
  defineMiIcon,
  defineMiPagination,
  type MiAvatarElement,
  type MiAvatarShape,
  type MiAvatarSize,
  type MiAvatarStatus,
  type MiBannerAlertAppearance,
  type MiBannerAlertElement,
  type MiBannerAlertVariant,
  type MiDrawerElement,
  type MiDrawerSide,
  type MiDrawerSize,
  type MiHoverCardElement,
  type MiHoverCardPlacement,
  type MiIconElement,
  type MiIconName,
  type MiPaginationChangeDetail,
  type MiPaginationElement,
  type MiPaginationSize,
} from '@mimas-ui/elements';


export interface MiDrawerProps extends React.HTMLAttributes<HTMLElement> {
  open?: boolean;
  side?: MiDrawerSide;
  size?: MiDrawerSize;
  title?: string;
  description?: string;
  closable?: boolean;
  closeOnBackdrop?: boolean;
  closeOnEscape?: boolean;
  onClose?: (reason: string, event: CustomEvent<{ reason: string }>) => void;
  children?: React.ReactNode;
}

export const MiDrawer = /* @__PURE__ */ React.forwardRef<MiDrawerElement, MiDrawerProps>(function MiDrawer(
  {
    open = false,
    side = 'right',
    size = 'md',
    title = '',
    description = '',
    closable = true,
    closeOnBackdrop = true,
    closeOnEscape = true,
    onClose,
    className,
    style,
    children,
    ...rest
  },
  forwardedRef
) {
  defineMiDrawer();
  const ref = useRef<MiDrawerElement | null>(null);
  const setRef = (node: MiDrawerElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.open = open;
    el.side = side;
    el.size = size;
    el.title = title;
    el.description = description;
    el.closable = closable;
    el.closeOnBackdrop = closeOnBackdrop;
    el.closeOnEscape = closeOnEscape;
  }, [open, side, size, title, description, closable, closeOnBackdrop, closeOnEscape]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onClose) return;
    const h = (e: Event) => {
      if (e.target !== el) return;
      const ce = e as CustomEvent<{ reason: string }>;
      onClose(ce.detail?.reason ?? 'close', ce);
    };
    el.addEventListener('mi-close', h);
    return () => el.removeEventListener('mi-close', h);
  }, [onClose]);

  return React.createElement('mi-drawer', { ...rest, ref: setRef, class: className, style }, children);
});

export interface MiHoverCardProps extends React.HTMLAttributes<HTMLElement> {
  placement?: MiHoverCardPlacement;
  openDelay?: number;
  closeDelay?: number;
  width?: string;
  children?: React.ReactNode;
}

export const MiHoverCard = /* @__PURE__ */ React.forwardRef<MiHoverCardElement, MiHoverCardProps>(function MiHoverCard(
  { placement = 'bottom', openDelay = 160, closeDelay = 200, width = '290px', className, style, children, ...rest },
  forwardedRef
) {
  defineMiHoverCard();
  return React.createElement(
    'mi-hover-card',
    { ...rest, ref: forwardedRef, class: className, style, placement, 'open-delay': openDelay, 'close-delay': closeDelay, width },
    children
  );
});

export interface MiBannerAlertProps extends React.HTMLAttributes<HTMLElement> {
  variant?: MiBannerAlertVariant;
  appearance?: MiBannerAlertAppearance;
  title?: string;
  message?: string;
  dismissible?: boolean;
  onDismiss?: (event: CustomEvent) => void;
  children?: React.ReactNode;
}

export const MiBannerAlert = /* @__PURE__ */ React.forwardRef<MiBannerAlertElement, MiBannerAlertProps>(function MiBannerAlert(
  { variant = 'info', appearance = 'soft', title = '', message = '', dismissible = false, onDismiss, className, style, children, ...rest },
  forwardedRef
) {
  defineMiBannerAlert();
  const ref = useRef<MiBannerAlertElement | null>(null);
  const setRef = (node: MiBannerAlertElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    const el = ref.current;
    if (!el || !onDismiss) return;
    const h = (e: Event) => onDismiss(e as CustomEvent);
    el.addEventListener('mi-dismiss', h);
    return () => el.removeEventListener('mi-dismiss', h);
  }, [onDismiss]);

  return React.createElement(
    'mi-banner-alert',
    { ...rest, ref: setRef, class: className, style, variant, appearance, title, message, dismissible: dismissible || undefined },
    children
  );
});

export interface MiPaginationProps extends React.HTMLAttributes<HTMLElement> {
  page?: number;
  total: number;
  pageSize?: number;
  siblings?: number;
  showEdges?: boolean;
  showInfo?: boolean;
  showPageSize?: boolean;
  pageSizeOptions?: number[];
  compact?: boolean;
  size?: MiPaginationSize;
  onPageChange?: (detail: MiPaginationChangeDetail, event: CustomEvent<MiPaginationChangeDetail>) => void;
}

export const MiPagination = /* @__PURE__ */ React.forwardRef<MiPaginationElement, MiPaginationProps>(function MiPagination(
  {
    page = 1,
    total,
    pageSize = 10,
    siblings = 1,
    showEdges = true,
    showInfo = true,
    showPageSize = false,
    pageSizeOptions = [10, 20, 50, 100],
    compact = false,
    size = 'md',
    onPageChange,
    className,
    style,
    ...rest
  },
  forwardedRef
) {
  defineMiPagination();
  const ref = useRef<MiPaginationElement | null>(null);
  const setRef = (node: MiPaginationElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.page = page;
    el.total = total;
    el.pageSize = pageSize;
    el.siblings = siblings;
    el.showEdges = showEdges;
    el.showInfo = showInfo;
    el.showPageSize = showPageSize;
    el.pageSizeOptions = pageSizeOptions;
    el.compact = compact;
    el.size = size;
  }, [page, total, pageSize, siblings, showEdges, showInfo, showPageSize, pageSizeOptions, compact, size]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onPageChange) return;
    const h = (e: Event) => {
      const ce = e as CustomEvent<MiPaginationChangeDetail>;
      onPageChange(ce.detail, ce);
    };
    el.addEventListener('mi-page-change', h);
    return () => el.removeEventListener('mi-page-change', h);
  }, [onPageChange]);

  return React.createElement('mi-pagination', { ...rest, ref: setRef, class: className, style });
});

export interface MiIconProps extends React.HTMLAttributes<HTMLElement> {
  name: MiIconName;
  size?: number;
  strokeWidth?: number;
  label?: string;
}

export const MiIcon = /* @__PURE__ */ React.forwardRef<MiIconElement, MiIconProps>(function MiIcon(
  { name, size = 18, strokeWidth = 1.85, label = '', className, style, ...rest },
  forwardedRef
) {
  defineMiIcon();
  return React.createElement('mi-icon', {
    ...rest,
    ref: forwardedRef,
    class: className,
    style,
    name,
    size,
    'stroke-width': strokeWidth,
    label,
  });
});

export interface MiAvatarProps extends React.HTMLAttributes<HTMLElement> {
  src?: string;
  name?: string;
  alt?: string;
  size?: MiAvatarSize;
  shape?: MiAvatarShape;
  status?: MiAvatarStatus;
}

export const MiAvatar = /* @__PURE__ */ React.forwardRef<MiAvatarElement, MiAvatarProps>(function MiAvatar(
  { src = '', name = '', alt = '', size = 'md', shape = 'circle', status = 'none', className, style, ...rest },
  forwardedRef
) {
  defineMiAvatar();
  return React.createElement('mi-avatar', {
    ...rest,
    ref: forwardedRef,
    class: className,
    style,
    src,
    name,
    alt,
    size,
    shape,
    status,
  });
});
