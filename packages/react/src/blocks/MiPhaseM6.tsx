import React, { useEffect, useRef } from 'react';
import {
  defineMiCopyButton,
  defineMiDiffViewer,
  defineMiEmptyState,
  defineMiKbd,
  defineMiSplitPane,
  defineMiStatCard,
  defineMiTimeline,
  type MiCopyButtonElement,
  type MiCopyButtonSize,
  type MiCopyButtonVariant,
  type MiCopyDetail,
  type MiDiffMode,
  type MiDiffViewerElement,
  type MiEmptyStateElement,
  type MiEmptyStateIcon,
  type MiEmptyStateSize,
  type MiEmptyStateVariant,
  type MiKbdElement,
  type MiKbdSize,
  type MiKbdVariant,
  type MiSplitOrientation,
  type MiSplitPaneElement,
  type MiSplitResizeDetail,
  type MiStatCardElement,
  type MiStatCardVariant,
  type MiStatTrend,
  type MiTimelineAlign,
  type MiTimelineElement,
  type MiTimelineItem,
  type MiTimelineItemClickDetail,
} from '@mimas-ui/elements';

const EMPTY_KEYS: string[] = [];

export interface MiKbdProps extends React.HTMLAttributes<HTMLElement> {
  keys?: string[];
  size?: MiKbdSize;
  variant?: MiKbdVariant;
  separator?: string;
  children?: React.ReactNode;
}

export const MiKbd = /* @__PURE__ */ React.forwardRef<MiKbdElement, MiKbdProps>(function MiKbd(
  { keys = EMPTY_KEYS, size = 'md', variant = 'default', separator = '', className, style, children, ...rest },
  forwardedRef
) {
  defineMiKbd();
  const ref = useRef<MiKbdElement | null>(null);
  const setRef = (node: MiKbdElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.keys = keys;
    el.size = size;
    el.variant = variant;
    el.separator = separator;
  }, [keys, size, variant, separator]);

  return React.createElement('mi-kbd', { ...rest, ref: setRef, class: className, style }, children);
});

export interface MiCopyButtonProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onCopy'> {
  value: string;
  label?: string;
  copiedLabel?: string;
  variant?: MiCopyButtonVariant;
  size?: MiCopyButtonSize;
  timeout?: number;
  sound?: boolean;
  disabled?: boolean;
  onCopy?: (detail: MiCopyDetail, event: CustomEvent<MiCopyDetail>) => void;
}

export const MiCopyButton = /* @__PURE__ */ React.forwardRef<MiCopyButtonElement, MiCopyButtonProps>(
  function MiCopyButton(
    {
      value,
      label = '',
      copiedLabel = 'Copied',
      variant = 'outline',
      size = 'sm',
      timeout = 1800,
      sound = false,
      disabled = false,
      onCopy,
      className,
      style,
      ...rest
    },
    forwardedRef
  ) {
    defineMiCopyButton();
    const ref = useRef<MiCopyButtonElement | null>(null);
    const setRef = (node: MiCopyButtonElement | null) => {
      ref.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    };
    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      el.value = value;
      el.label = label;
      el.copiedLabel = copiedLabel;
      el.variant = variant;
      el.size = size;
      el.timeout = timeout;
      el.sound = sound;
      el.disabled = disabled;
    }, [value, label, copiedLabel, variant, size, timeout, sound, disabled]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !onCopy) return;
      const h = (e: Event) => {
        const ce = e as CustomEvent<MiCopyDetail>;
        onCopy(ce.detail, ce);
      };
      el.addEventListener('mi-copy', h);
      return () => el.removeEventListener('mi-copy', h);
    }, [onCopy]);

    return React.createElement('mi-copy-button', { ...rest, ref: setRef, class: className, style });
  }
);

export interface MiEmptyStateProps extends React.HTMLAttributes<HTMLElement> {
  title?: string;
  description?: string;
  icon?: MiEmptyStateIcon;
  size?: MiEmptyStateSize;
  variant?: MiEmptyStateVariant;
  children?: React.ReactNode;
}

export const MiEmptyState = /* @__PURE__ */ React.forwardRef<MiEmptyStateElement, MiEmptyStateProps>(
  function MiEmptyState(
    { title = 'Nothing here yet', description = '', icon = 'inbox', size = 'md', variant = 'dashed', className, style, children, ...rest },
    forwardedRef
  ) {
    defineMiEmptyState();
    const ref = useRef<MiEmptyStateElement | null>(null);
    const setRef = (node: MiEmptyStateElement | null) => {
      ref.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    };
    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      el.title = title;
      el.description = description;
      el.icon = icon;
      el.size = size;
      el.variant = variant;
    }, [title, description, icon, size, variant]);

    return React.createElement('mi-empty-state', { ...rest, ref: setRef, class: className, style }, children);
  }
);

export interface MiStatCardProps extends React.HTMLAttributes<HTMLElement> {
  label?: string;
  value?: string;
  delta?: string;
  trend?: MiStatTrend;
  comparison?: string;
  variant?: MiStatCardVariant;
  loading?: boolean;
  children?: React.ReactNode;
}

export const MiStatCard = /* @__PURE__ */ React.forwardRef<MiStatCardElement, MiStatCardProps>(function MiStatCard(
  {
    label = '',
    value = '',
    delta = '',
    trend = 'neutral',
    comparison = '',
    variant = 'default',
    loading = false,
    className,
    style,
    children,
    ...rest
  },
  forwardedRef
) {
  defineMiStatCard();
  const ref = useRef<MiStatCardElement | null>(null);
  const setRef = (node: MiStatCardElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.label = label;
    el.value = value;
    el.delta = delta;
    el.trend = trend;
    el.comparison = comparison;
    el.variant = variant;
    el.loading = loading;
  }, [label, value, delta, trend, comparison, variant, loading]);

  return React.createElement('mi-stat-card', { ...rest, ref: setRef, class: className, style }, children);
});

export interface MiTimelineProps extends React.HTMLAttributes<HTMLElement> {
  items: MiTimelineItem[];
  align?: MiTimelineAlign;
  compact?: boolean;
  clickable?: boolean;
  onItemClick?: (detail: MiTimelineItemClickDetail, event: CustomEvent<MiTimelineItemClickDetail>) => void;
  children?: React.ReactNode;
}

export const MiTimeline = /* @__PURE__ */ React.forwardRef<MiTimelineElement, MiTimelineProps>(function MiTimeline(
  { items, align = 'left', compact = false, clickable = false, onItemClick, className, style, children, ...rest },
  forwardedRef
) {
  defineMiTimeline();
  const ref = useRef<MiTimelineElement | null>(null);
  const setRef = (node: MiTimelineElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.items = items;
    el.align = align;
    el.compact = compact;
    el.clickable = clickable;
  }, [items, align, compact, clickable]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onItemClick) return;
    const h = (e: Event) => {
      const ce = e as CustomEvent<MiTimelineItemClickDetail>;
      onItemClick(ce.detail, ce);
    };
    el.addEventListener('mi-item-click', h);
    return () => el.removeEventListener('mi-item-click', h);
  }, [onItemClick]);

  return React.createElement('mi-timeline', { ...rest, ref: setRef, class: className, style }, children);
});

export interface MiSplitPaneProps extends React.HTMLAttributes<HTMLElement> {
  orientation?: MiSplitOrientation;
  position?: number;
  min?: number;
  max?: number;
  height?: string;
  stackOnMobile?: boolean;
  disabled?: boolean;
  label?: string;
  onResize?: (position: number, event: CustomEvent<MiSplitResizeDetail>) => void;
  children?: React.ReactNode;
}

export const MiSplitPane = /* @__PURE__ */ React.forwardRef<MiSplitPaneElement, MiSplitPaneProps>(function MiSplitPane(
  {
    orientation = 'horizontal',
    position,
    min = 15,
    max = 85,
    height = '420px',
    stackOnMobile = true,
    disabled = false,
    label = 'Resize panels',
    onResize,
    className,
    style,
    children,
    ...rest
  },
  forwardedRef
) {
  defineMiSplitPane();
  const ref = useRef<MiSplitPaneElement | null>(null);
  const setRef = (node: MiSplitPaneElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.orientation = orientation;
    el.min = min;
    el.max = max;
    el.height = height;
    el.stackOnMobile = stackOnMobile;
    el.disabled = disabled;
    el.label = label;
  }, [orientation, min, max, height, stackOnMobile, disabled, label]);

  useEffect(() => {
    const el = ref.current;
    if (!el || position === undefined) return;
    el.position = position;
  }, [position]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onResize) return;
    const h = (e: Event) => {
      const ce = e as CustomEvent<MiSplitResizeDetail>;
      onResize(ce.detail.position, ce);
    };
    el.addEventListener('mi-resize', h);
    return () => el.removeEventListener('mi-resize', h);
  }, [onResize]);

  return React.createElement('mi-split-pane', { ...rest, ref: setRef, class: className, style }, children);
});

export interface MiDiffViewerProps extends React.HTMLAttributes<HTMLElement> {
  original: string;
  modified: string;
  filename?: string;
  originalLabel?: string;
  modifiedLabel?: string;
  mode?: MiDiffMode;
  showLineNumbers?: boolean;
  showStats?: boolean;
  copyable?: boolean;
  maxHeight?: string;
  onModeChange?: (mode: MiDiffMode, event: CustomEvent<{ mode: MiDiffMode }>) => void;
}

export const MiDiffViewer = /* @__PURE__ */ React.forwardRef<MiDiffViewerElement, MiDiffViewerProps>(
  function MiDiffViewer(
    {
      original,
      modified,
      filename = '',
      originalLabel = 'Original',
      modifiedLabel = 'Modified',
      mode = 'split',
      showLineNumbers = true,
      showStats = true,
      copyable = true,
      maxHeight = '420px',
      onModeChange,
      className,
      style,
      ...rest
    },
    forwardedRef
  ) {
    defineMiDiffViewer();
    const ref = useRef<MiDiffViewerElement | null>(null);
    const setRef = (node: MiDiffViewerElement | null) => {
      ref.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    };
    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      el.original = original;
      el.modified = modified;
      el.filename = filename;
      el.originalLabel = originalLabel;
      el.modifiedLabel = modifiedLabel;
      el.mode = mode;
      el.showLineNumbers = showLineNumbers;
      el.showStats = showStats;
      el.copyable = copyable;
      el.maxHeight = maxHeight;
    }, [original, modified, filename, originalLabel, modifiedLabel, mode, showLineNumbers, showStats, copyable, maxHeight]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !onModeChange) return;
      const h = (e: Event) => {
        const ce = e as CustomEvent<{ mode: MiDiffMode }>;
        onModeChange(ce.detail.mode, ce);
      };
      el.addEventListener('mi-mode-change', h);
      return () => el.removeEventListener('mi-mode-change', h);
    }, [onModeChange]);

    return React.createElement('mi-diff-viewer', { ...rest, ref: setRef, class: className, style });
  }
);
