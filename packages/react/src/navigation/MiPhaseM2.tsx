import React, { useEffect, useRef } from 'react';
import {
  defineMiBreadcrumb,
  defineMiCommandPalette,
  defineMiNavMenu,
  defineMiProgress,
  defineMiStepper,
  type MiBreadcrumbClickDetail,
  type MiBreadcrumbElement,
  type MiBreadcrumbItem,
  type MiCommandItem,
  type MiCommandPaletteElement,
  type MiCommandSelectDetail,
  type MiNavMenuElement,
  type MiNavSection,
  type MiNavSelectDetail,
  type MiProgressElement,
  type MiProgressSize,
  type MiProgressTone,
  type MiProgressVariant,
  type MiStepClickDetail,
  type MiStepItem,
  type MiStepperElement,
  type MiStepperOrientation,
} from '@mimas-ui/elements';

export interface MiBreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  items: MiBreadcrumbItem[];
  separator?: string;
  maxItems?: number;
  label?: string;
  onNavigate?: (detail: MiBreadcrumbClickDetail, event: CustomEvent<MiBreadcrumbClickDetail>) => void;
}

export const MiBreadcrumb = /* @__PURE__ */ React.forwardRef<MiBreadcrumbElement, MiBreadcrumbProps>(
  function MiBreadcrumb(
    { items, separator = '/', maxItems = 0, label = 'Breadcrumb', onNavigate, className, style, ...rest },
    forwardedRef
  ) {
    defineMiBreadcrumb();
    const ref = useRef<MiBreadcrumbElement | null>(null);
    const setRef = (node: MiBreadcrumbElement | null) => {
      ref.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    };

    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      el.items = items;
      el.separator = separator;
      el.maxItems = maxItems;
      el.label = label;
    }, [items, separator, maxItems, label]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !onNavigate) return;
      const h = (e: Event) => {
        const ce = e as CustomEvent<MiBreadcrumbClickDetail>;
        onNavigate(ce.detail, ce);
      };
      el.addEventListener('mi-navigate', h);
      return () => el.removeEventListener('mi-navigate', h);
    }, [onNavigate]);

    return React.createElement('mi-breadcrumb', { ...rest, ref: setRef, class: className, style });
  }
);

export interface MiStepperProps extends React.HTMLAttributes<HTMLElement> {
  steps: MiStepItem[];
  active?: number;
  orientation?: MiStepperOrientation;
  clickable?: boolean;
  onStepClick?: (detail: MiStepClickDetail, event: CustomEvent<MiStepClickDetail>) => void;
}

export const MiStepper = /* @__PURE__ */ React.forwardRef<MiStepperElement, MiStepperProps>(function MiStepper(
  { steps, active, orientation = 'horizontal', clickable = false, onStepClick, className, style, ...rest },
  forwardedRef
) {
  defineMiStepper();
  const ref = useRef<MiStepperElement | null>(null);
  const setRef = (node: MiStepperElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.steps = steps;
    if (active !== undefined) el.active = active;
    el.orientation = orientation;
    el.clickable = clickable;
  }, [steps, active, orientation, clickable]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onStepClick) return;
    const h = (e: Event) => {
      const ce = e as CustomEvent<MiStepClickDetail>;
      onStepClick(ce.detail, ce);
    };
    el.addEventListener('mi-step-click', h);
    return () => el.removeEventListener('mi-step-click', h);
  }, [onStepClick]);

  return React.createElement('mi-stepper', { ...rest, ref: setRef, class: className, style });
});

export interface MiProgressProps extends React.HTMLAttributes<HTMLElement> {
  value?: number;
  max?: number;
  buffer?: number;
  variant?: MiProgressVariant;
  tone?: MiProgressTone;
  size?: MiProgressSize;
  label?: string;
  showValue?: boolean;
  indeterminate?: boolean;
  striped?: boolean;
  flush?: boolean;
  ringSize?: number;
}

export const MiProgress = /* @__PURE__ */ React.forwardRef<MiProgressElement, MiProgressProps>(function MiProgress(
  {
    value = 0,
    max = 100,
    buffer = 0,
    variant = 'linear',
    tone = 'primary',
    size = 'md',
    label = '',
    showValue = false,
    indeterminate = false,
    striped = false,
    flush = false,
    ringSize = 0,
    className,
    style,
    ...rest
  },
  forwardedRef
) {
  defineMiProgress();
  const ref = useRef<MiProgressElement | null>(null);
  const setRef = (node: MiProgressElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.value = value;
    el.max = max;
    el.buffer = buffer;
    el.variant = variant;
    el.tone = tone;
    el.size = size;
    el.label = label;
    el.showValue = showValue;
    el.indeterminate = indeterminate;
    el.striped = striped;
    el.flush = flush;
    el.ringSize = ringSize;
  }, [value, max, buffer, variant, tone, size, label, showValue, indeterminate, striped, flush, ringSize]);

  return React.createElement('mi-progress', { ...rest, ref: setRef, class: className, style });
});

export interface MiCommandPaletteProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onSelect'> {
  open?: boolean;
  items: MiCommandItem[];
  placeholder?: string;
  rootLabel?: string;
  emptyText?: string;
  shortcut?: string;
  onSelect?: (detail: MiCommandSelectDetail, event: CustomEvent<MiCommandSelectDetail>) => void;
  onOpenChange?: (open: boolean, event: CustomEvent<{ open: boolean }>) => void;
}

export const MiCommandPalette = /* @__PURE__ */ React.forwardRef<MiCommandPaletteElement, MiCommandPaletteProps>(
  function MiCommandPalette(
    {
      open,
      items,
      placeholder = 'Type a command or search...',
      rootLabel = 'Home',
      emptyText = 'No matching commands found.',
      shortcut = 'k',
      onSelect,
      onOpenChange,
      className,
      style,
      ...rest
    },
    forwardedRef
  ) {
    defineMiCommandPalette();
    const ref = useRef<MiCommandPaletteElement | null>(null);
    const setRef = (node: MiCommandPaletteElement | null) => {
      ref.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    };

    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      if (open !== undefined) el.open = open;
      el.items = items;
      el.placeholder = placeholder;
      el.rootLabel = rootLabel;
      el.emptyText = emptyText;
      el.shortcut = shortcut;
    }, [open, items, placeholder, rootLabel, emptyText, shortcut]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !onSelect) return;
      const h = (e: Event) => {
        const ce = e as CustomEvent<MiCommandSelectDetail>;
        onSelect(ce.detail, ce);
      };
      el.addEventListener('mi-select', h);
      return () => el.removeEventListener('mi-select', h);
    }, [onSelect]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !onOpenChange) return;
      const h = (e: Event) => {
        const ce = e as CustomEvent<{ open: boolean }>;
        onOpenChange(ce.detail.open, ce);
      };
      el.addEventListener('mi-open-change', h);
      return () => el.removeEventListener('mi-open-change', h);
    }, [onOpenChange]);

    return React.createElement('mi-command-palette', { ...rest, ref: setRef, class: className, style });
  }
);

export interface MiNavMenuProps extends React.HTMLAttributes<HTMLElement> {
  sections: MiNavSection[];
  label?: string;
  onNavigate?: (detail: MiNavSelectDetail, event: CustomEvent<MiNavSelectDetail>) => void;
  children?: React.ReactNode;
}

export const MiNavMenu = /* @__PURE__ */ React.forwardRef<MiNavMenuElement, MiNavMenuProps>(function MiNavMenu(
  { sections, label = 'Main navigation', onNavigate, className, style, children, ...rest },
  forwardedRef
) {
  defineMiNavMenu();
  const ref = useRef<MiNavMenuElement | null>(null);
  const setRef = (node: MiNavMenuElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.sections = sections;
    el.label = label;
  }, [sections, label]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onNavigate) return;
    const h = (e: Event) => {
      const ce = e as CustomEvent<MiNavSelectDetail>;
      onNavigate(ce.detail, ce);
    };
    el.addEventListener('mi-navigate', h);
    return () => el.removeEventListener('mi-navigate', h);
  }, [onNavigate]);

  return React.createElement('mi-nav-menu', { ...rest, ref: setRef, class: className, style }, children);
});
