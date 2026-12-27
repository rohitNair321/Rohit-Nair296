import React, { useEffect, useRef } from 'react';
import {
  defineMiSkeleton,
  type MiSkeletonElement,
  type MiSkeletonPreset,
  type MiSkeletonShape,
} from '@mimas-ui/elements';


export interface MiSkeletonProps extends React.HTMLAttributes<HTMLElement> {
  preset?: MiSkeletonPreset;
  shape?: MiSkeletonShape;
  width?: string;
  height?: string;
  lines?: number;
  rows?: number;
  animated?: boolean;
}

export const MiSkeleton = /* @__PURE__ */ React.forwardRef<MiSkeletonElement, MiSkeletonProps>(function MiSkeleton(
  { preset = 'custom', shape = 'text', width = '100%', height = '', lines = 1, rows = 3, animated = true, className, style, ...rest },
  forwardedRef
) {
  defineMiSkeleton();
  const ref = useRef<MiSkeletonElement | null>(null);
  const setRef = (node: MiSkeletonElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    if (ref.current) ref.current.animated = animated;
  }, [animated]);

  return React.createElement('mi-skeleton', {
    ...rest,
    ref: setRef,
    class: className,
    style,
    preset,
    shape,
    width,
    height,
    lines,
    rows,
  });
});
