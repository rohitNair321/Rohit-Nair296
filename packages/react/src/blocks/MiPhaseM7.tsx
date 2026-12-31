import React, { useEffect, useRef } from 'react';
import {
  defineMiIndicator,
  defineMiSidebar,
  defineMiTimer,
  type MiIndicatorElement,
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

const EMPTY_SECTIONS: MiSidebarSection[] = [];

export interface MiTimerProps extends React.HTMLAttributes<HTMLElement> {
  mode?: MiTimerMode;
  variant?: MiTimerVariant;
  size?: MiTimerSize;
  tone?: MiTimerTone;
  duration?: number;
  autoStart?: boolean;
  label?: string;
  showLabel?: boolean;
  showRing?: boolean;
  showControls?: boolean;
  showReset?: boolean;
  showHours?: boolean;
  warningThreshold?: number;
  dangerThreshold?: number;
  sound?: boolean;
  disabled?: boolean;
  onTick?: (detail: MiTimerTickDetail, event: CustomEvent<MiTimerTickDetail>) => void;
  onComplete?: (detail: { duration: number; elapsed: number }, event: CustomEvent<{ duration: number; elapsed: number }>) => void;
  onStateChange?: (detail: MiTimerStateChangeDetail, event: CustomEvent<MiTimerStateChangeDetail>) => void;
}

export const MiTimer = /* @__PURE__ */ React.forwardRef<MiTimerElement, MiTimerProps>(function MiTimer(
  {
    mode = 'countdown',
    variant = 'pill',
    size = 'md',
    tone = 'primary',
    duration = 3600,
    autoStart = false,
    label = '',
    showLabel = true,
    showRing = true,
    showControls = true,
    showReset = false,
    showHours = false,
    warningThreshold = 300,
    dangerThreshold = 60,
    sound = false,
    disabled = false,
    onTick,
    onComplete,
    onStateChange,
    className,
    style,
    ...rest
  },
  forwardedRef
) {
  defineMiTimer();
  const ref = useRef<MiTimerElement | null>(null);
  const setRef = (node: MiTimerElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.mode = mode;
    el.variant = variant;
    el.size = size;
    el.tone = tone;
    el.duration = duration;
    el.autoStart = autoStart;
    el.label = label;
    el.showLabel = showLabel;
    el.showRing = showRing;
    el.showControls = showControls;
    el.showReset = showReset;
    el.showHours = showHours;
    el.warningThreshold = warningThreshold;
    el.dangerThreshold = dangerThreshold;
    el.sound = sound;
    el.disabled = disabled;
  }, [
    mode,
    variant,
    size,
    tone,
    duration,
    autoStart,
    label,
    showLabel,
    showRing,
    showControls,
    showReset,
    showHours,
    warningThreshold,
    dangerThreshold,
    sound,
    disabled,
  ]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onTick) return;
    const h = (e: Event) => {
      const ce = e as CustomEvent<MiTimerTickDetail>;
      onTick(ce.detail, ce);
    };
    el.addEventListener('mi-tick', h);
    return () => el.removeEventListener('mi-tick', h);
  }, [onTick]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onComplete) return;
    const h = (e: Event) => {
      const ce = e as CustomEvent<{ duration: number; elapsed: number }>;
      onComplete(ce.detail, ce);
    };
    el.addEventListener('mi-complete', h);
    return () => el.removeEventListener('mi-complete', h);
  }, [onComplete]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onStateChange) return;
    const h = (e: Event) => {
      const ce = e as CustomEvent<MiTimerStateChangeDetail>;
      onStateChange(ce.detail, ce);
    };
    el.addEventListener('mi-state-change', h);
    return () => el.removeEventListener('mi-state-change', h);
  }, [onStateChange]);

  return React.createElement('mi-timer', { ...rest, ref: setRef, class: className, style });
});

export interface MiIndicatorProps extends React.HTMLAttributes<HTMLElement> {
  count?: number;
  max?: number;
  label?: string;
  dot?: boolean;
  showZero?: boolean;
  disabled?: boolean;
  variant?: MiIndicatorVariant;
  position?: MiIndicatorPosition;
  size?: MiIndicatorSize;
  offset?: number;
  pulse?: boolean;
  bordered?: boolean;
  statusLabel?: string;
  children?: React.ReactNode;
}

export const MiIndicator = /* @__PURE__ */ React.forwardRef<MiIndicatorElement, MiIndicatorProps>(
  function MiIndicator(
    {
      count,
      max = 99,
      label = '',
      dot = false,
      showZero = false,
      disabled = false,
      variant = 'danger',
      position = 'top-right',
      size = 'md',
      offset = 2,
      pulse = false,
      bordered = true,
      statusLabel = '',
      className,
      style,
      children,
      ...rest
    },
    forwardedRef
  ) {
    defineMiIndicator();
    const ref = useRef<MiIndicatorElement | null>(null);
    const setRef = (node: MiIndicatorElement | null) => {
      ref.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    };

    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      el.count = count;
      el.max = max;
      el.label = label;
      el.dot = dot;
      el.showZero = showZero;
      el.disabled = disabled;
      el.variant = variant;
      el.position = position;
      el.size = size;
      el.offset = offset;
      el.pulse = pulse;
      el.bordered = bordered;
      el.statusLabel = statusLabel;
    }, [count, max, label, dot, showZero, disabled, variant, position, size, offset, pulse, bordered, statusLabel]);

    return React.createElement('mi-indicator', { ...rest, ref: setRef, class: className, style }, children);
  }
);

export interface MiSidebarProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onSelect'> {
  sections?: MiSidebarSection[];
  activeId?: string;
  collapsed?: boolean;
  mobileOpen?: boolean;
  drawerOnly?: boolean;
  brandName?: string;
  brandSubtitle?: string;
  width?: string;
  collapsedWidth?: string;
  height?: string;
  collapsible?: boolean;
  bordered?: boolean;
  label?: string;
  onSelect?: (detail: MiSidebarSelectDetail, event: CustomEvent<MiSidebarSelectDetail>) => void;
  onCollapseChange?: (collapsed: boolean, event: CustomEvent<{ collapsed: boolean }>) => void;
  onMobileOpenChange?: (open: boolean, event: CustomEvent<{ open: boolean }>) => void;
  children?: React.ReactNode;
}

export const MiSidebar = /* @__PURE__ */ React.forwardRef<MiSidebarElement, MiSidebarProps>(function MiSidebar(
  {
    sections = EMPTY_SECTIONS,
    activeId,
    collapsed,
    mobileOpen,
    drawerOnly = false,
    brandName = '',
    brandSubtitle = '',
    width = '256px',
    collapsedWidth = '72px',
    height = '100%',
    collapsible = true,
    bordered = true,
    label = 'Sidebar navigation',
    onSelect,
    onCollapseChange,
    onMobileOpenChange,
    className,
    style,
    children,
    ...rest
  },
  forwardedRef
) {
  defineMiSidebar();
  const ref = useRef<MiSidebarElement | null>(null);
  const setRef = (node: MiSidebarElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.sections = sections;
    el.brandName = brandName;
    el.brandSubtitle = brandSubtitle;
    el.width = width;
    el.collapsedWidth = collapsedWidth;
    el.height = height;
    el.collapsible = collapsible;
    el.bordered = bordered;
    el.drawerOnly = drawerOnly;
    el.label = label;
  }, [sections, brandName, brandSubtitle, width, collapsedWidth, height, collapsible, bordered, drawerOnly, label]);

  useEffect(() => {
    const el = ref.current;
    if (!el || activeId === undefined) return;
    el.activeId = activeId;
  }, [activeId]);

  useEffect(() => {
    const el = ref.current;
    if (!el || collapsed === undefined) return;
    el.collapsed = collapsed;
  }, [collapsed]);

  useEffect(() => {
    const el = ref.current;
    if (!el || mobileOpen === undefined) return;
    el.mobileOpen = mobileOpen;
  }, [mobileOpen]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onSelect) return;
    const h = (e: Event) => {
      const ce = e as CustomEvent<MiSidebarSelectDetail>;
      onSelect(ce.detail, ce);
    };
    el.addEventListener('mi-select', h);
    return () => el.removeEventListener('mi-select', h);
  }, [onSelect]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onCollapseChange) return;
    const h = (e: Event) => {
      const ce = e as CustomEvent<{ collapsed: boolean }>;
      onCollapseChange(ce.detail.collapsed, ce);
    };
    el.addEventListener('mi-collapse-change', h);
    return () => el.removeEventListener('mi-collapse-change', h);
  }, [onCollapseChange]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onMobileOpenChange) return;
    const h = (e: Event) => {
      const ce = e as CustomEvent<{ open: boolean }>;
      onMobileOpenChange(ce.detail.open, ce);
    };
    el.addEventListener('mi-mobile-open-change', h);
    return () => el.removeEventListener('mi-mobile-open-change', h);
  }, [onMobileOpenChange]);

  return React.createElement('mi-sidebar', { ...rest, ref: setRef, class: className, style }, children);
});
