import React, { useEffect, useRef } from 'react';
import {
  defineMiBarBlocksChart,
  defineMiGlowAreaChart,
  defineMiRadarChart,
  defineMiRadialScoreChart,
  type MiBarBlockDatum,
  type MiBarBlocksChart as MiBarBlocksChartEl,
  type MiGlowAreaChart as MiGlowAreaChartEl,
  type MiGlowAreaSeries,
  type MiRadarChart as MiRadarChartEl,
  type MiRadarIndicator,
  type MiRadarSeries,
  type MiRadialScoreChart as MiRadialScoreChartEl,
  type MiRadialVariant,
} from '@mimas-ui/charts';


export interface MiBarBlocksChartProps extends React.HTMLAttributes<HTMLElement> {
  chartTitle?: string;
  subtitle?: string;
  height?: string;
  data: MiBarBlockDatum[];
  blockHeight?: number;
  blockGap?: number;
  blockRadius?: number;
  unit?: string;
  color?: string;
  showValues?: boolean;
  glow?: boolean;
  animated?: boolean;
  onPointClick?: (detail: { name?: string; value?: unknown; dataIndex?: number }) => void;
}

export const MiBarBlocksChart = /* @__PURE__ */ React.forwardRef<MiBarBlocksChartEl, MiBarBlocksChartProps>(
  function MiBarBlocksChart(
    {
      chartTitle = '',
      subtitle = '',
      height = '280px',
      data,
      blockHeight = 7,
      blockGap = 3,
      blockRadius = 3,
      unit = '',
      color = '',
      showValues = true,
      glow = true,
      animated = true,
      onPointClick,
      className,
      style,
      ...rest
    },
    forwardedRef
  ) {
  defineMiBarBlocksChart();
    const ref = useRef<MiBarBlocksChartEl | null>(null);
    const setRef = (node: MiBarBlocksChartEl | null) => {
      ref.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    };

    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      el.chartTitle = chartTitle;
      el.subtitle = subtitle;
      el.height = height;
      el.data = data;
      el.blockHeight = blockHeight;
      el.blockGap = blockGap;
      el.blockRadius = blockRadius;
      el.unit = unit;
      el.color = color;
      el.showValues = showValues;
      el.glow = glow;
      el.animated = animated;
    }, [chartTitle, subtitle, height, data, blockHeight, blockGap, blockRadius, unit, color, showValues, glow, animated]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !onPointClick) return;
      const h = (e: Event) => onPointClick((e as CustomEvent).detail);
      el.addEventListener('mi-point-click', h);
      return () => el.removeEventListener('mi-point-click', h);
    }, [onPointClick]);

    return React.createElement('mi-bar-blocks-chart', { ...rest, ref: setRef, class: className, style });
  }
);

export interface MiGlowAreaChartProps extends React.HTMLAttributes<HTMLElement> {
  chartTitle?: string;
  subtitle?: string;
  height?: string;
  labels: string[];
  series: MiGlowAreaSeries[];
  smooth?: boolean;
  stacked?: boolean;
  showArea?: boolean;
  showLegend?: boolean;
  unit?: string;
  animated?: boolean;
}

export const MiGlowAreaChart = /* @__PURE__ */ React.forwardRef<MiGlowAreaChartEl, MiGlowAreaChartProps>(
  function MiGlowAreaChart(
    {
      chartTitle = '',
      subtitle = '',
      height = '280px',
      labels,
      series,
      smooth = true,
      stacked = false,
      showArea = true,
      showLegend = true,
      unit = '',
      animated = true,
      className,
      style,
      ...rest
    },
    forwardedRef
  ) {
  defineMiGlowAreaChart();
    const ref = useRef<MiGlowAreaChartEl | null>(null);
    const setRef = (node: MiGlowAreaChartEl | null) => {
      ref.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    };

    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      el.chartTitle = chartTitle;
      el.subtitle = subtitle;
      el.height = height;
      el.labels = labels;
      el.series = series;
      el.smooth = smooth;
      el.stacked = stacked;
      el.showArea = showArea;
      el.showLegend = showLegend;
      el.unit = unit;
      el.animated = animated;
    }, [chartTitle, subtitle, height, labels, series, smooth, stacked, showArea, showLegend, unit, animated]);

    return React.createElement('mi-glow-area-chart', { ...rest, ref: setRef, class: className, style });
  }
);

export interface MiRadialScoreChartProps extends React.HTMLAttributes<HTMLElement> {
  chartTitle?: string;
  subtitle?: string;
  height?: string;
  value: number;
  max?: number;
  label?: string;
  unit?: string;
  variant?: MiRadialVariant;
  animated?: boolean;
}

export const MiRadialScoreChart = /* @__PURE__ */ React.forwardRef<MiRadialScoreChartEl, MiRadialScoreChartProps>(
  function MiRadialScoreChart(
    {
      chartTitle = '',
      subtitle = '',
      height = '240px',
      value,
      max = 100,
      label = 'Score',
      unit = '%',
      variant = 'primary',
      animated = true,
      className,
      style,
      ...rest
    },
    forwardedRef
  ) {
  defineMiRadialScoreChart();
    const ref = useRef<MiRadialScoreChartEl | null>(null);
    const setRef = (node: MiRadialScoreChartEl | null) => {
      ref.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    };

    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      el.chartTitle = chartTitle;
      el.subtitle = subtitle;
      el.height = height;
      el.value = value;
      el.max = max;
      el.label = label;
      el.unit = unit;
      el.variant = variant;
      el.animated = animated;
    }, [chartTitle, subtitle, height, value, max, label, unit, variant, animated]);

    return React.createElement('mi-radial-score-chart', { ...rest, ref: setRef, class: className, style });
  }
);

export interface MiRadarChartProps extends React.HTMLAttributes<HTMLElement> {
  chartTitle?: string;
  subtitle?: string;
  height?: string;
  indicators: MiRadarIndicator[];
  series: MiRadarSeries[];
  showLegend?: boolean;
  animated?: boolean;
}

export const MiRadarChart = /* @__PURE__ */ React.forwardRef<MiRadarChartEl, MiRadarChartProps>(function MiRadarChart(
  {
    chartTitle = '',
    subtitle = '',
    height = '300px',
    indicators,
    series,
    showLegend = true,
    animated = true,
    className,
    style,
    ...rest
  },
  forwardedRef
) {
  defineMiRadarChart();
  const ref = useRef<MiRadarChartEl | null>(null);
  const setRef = (node: MiRadarChartEl | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.chartTitle = chartTitle;
    el.subtitle = subtitle;
    el.height = height;
    el.indicators = indicators;
    el.series = series;
    el.showLegend = showLegend;
    el.animated = animated;
  }, [chartTitle, subtitle, height, indicators, series, showLegend, animated]);

  return React.createElement('mi-radar-chart', { ...rest, ref: setRef, class: className, style });
});
