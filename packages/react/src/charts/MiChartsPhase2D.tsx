import React, { useEffect, useRef } from 'react';
import {
  defineMiActivityRingsChart,
  defineMiBarChart,
  defineMiCandlestickChart,
  defineMiLineChart,
  defineMiPieChart,
  defineMiSparklineChart,
  type MiActivityRingItem,
  type MiActivityRingsChart as MiActivityRingsChartEl,
  type MiBarChart as MiBarChartEl,
  type MiBarSeries,
  type MiCandlestickChart as MiCandlestickChartEl,
  type MiCandlestickDatum,
  type MiLineChart as MiLineChartEl,
  type MiLineSeries,
  type MiPieChart as MiPieChartEl,
  type MiPieDatum,
  type MiPieVariant,
  type MiSparklineChart as MiSparklineChartEl,
  type MiSparklineVariant,
} from '@mimas-ui/charts';


export interface MiPieChartProps extends React.HTMLAttributes<HTMLElement> {
  chartTitle?: string;
  subtitle?: string;
  height?: string;
  data: MiPieDatum[];
  variant?: MiPieVariant;
  unit?: string;
  centerValue?: string;
  centerLabel?: string;
  showLegend?: boolean;
  animated?: boolean;
}

export const MiPieChart = /* @__PURE__ */ React.forwardRef<MiPieChartEl, MiPieChartProps>(function MiPieChart(
  { chartTitle = '', subtitle = '', height = '280px', data, variant = 'donut', unit = '', centerValue = '', centerLabel = '', showLegend = true, animated = true, className, style, ...rest },
  forwardedRef
) {
  defineMiPieChart();
  const ref = useRef<MiPieChartEl | null>(null);
  const setRef = (n: MiPieChartEl | null) => {
    ref.current = n;
    if (typeof forwardedRef === 'function') forwardedRef(n);
    else if (forwardedRef) forwardedRef.current = n;
  };
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.chartTitle = chartTitle;
    el.subtitle = subtitle;
    el.height = height;
    el.data = data;
    el.variant = variant;
    el.unit = unit;
    el.centerValue = centerValue;
    el.centerLabel = centerLabel;
    el.showLegend = showLegend;
    el.animated = animated;
  }, [chartTitle, subtitle, height, data, variant, unit, centerValue, centerLabel, showLegend, animated]);
  return React.createElement('mi-pie-chart', { ...rest, ref: setRef, class: className, style });
});

export interface MiCandlestickChartProps extends React.HTMLAttributes<HTMLElement> {
  chartTitle?: string;
  subtitle?: string;
  height?: string;
  data: MiCandlestickDatum[];
  showMa?: boolean;
  zoomable?: boolean;
  currency?: string;
  animated?: boolean;
}

export const MiCandlestickChart = /* @__PURE__ */ React.forwardRef<MiCandlestickChartEl, MiCandlestickChartProps>(
  function MiCandlestickChart(
    { chartTitle = '', subtitle = '', height = '310px', data, showMa = true, zoomable = true, currency = '$', animated = true, className, style, ...rest },
    forwardedRef
  ) {
  defineMiCandlestickChart();
    const ref = useRef<MiCandlestickChartEl | null>(null);
    const setRef = (n: MiCandlestickChartEl | null) => {
      ref.current = n;
      if (typeof forwardedRef === 'function') forwardedRef(n);
      else if (forwardedRef) forwardedRef.current = n;
    };
    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      el.chartTitle = chartTitle;
      el.subtitle = subtitle;
      el.height = height;
      el.data = data;
      el.showMa = showMa;
      el.zoomable = zoomable;
      el.currency = currency;
      el.animated = animated;
    }, [chartTitle, subtitle, height, data, showMa, zoomable, currency, animated]);
    return React.createElement('mi-candlestick-chart', { ...rest, ref: setRef, class: className, style });
  }
);

export interface MiLineChartProps extends React.HTMLAttributes<HTMLElement> {
  chartTitle?: string;
  subtitle?: string;
  height?: string;
  labels: string[];
  series: MiLineSeries[];
  smooth?: boolean;
  showPoints?: boolean;
  showLegend?: boolean;
  benchmark?: number;
  benchmarkLabel?: string;
  unit?: string;
  animated?: boolean;
}

export const MiLineChart = /* @__PURE__ */ React.forwardRef<MiLineChartEl, MiLineChartProps>(function MiLineChart(
  { chartTitle = '', subtitle = '', height = '280px', labels, series, smooth = false, showPoints = true, showLegend = true, benchmark, benchmarkLabel = 'Target', unit = '', animated = true, className, style, ...rest },
  forwardedRef
) {
  defineMiLineChart();
  const ref = useRef<MiLineChartEl | null>(null);
  const setRef = (n: MiLineChartEl | null) => {
    ref.current = n;
    if (typeof forwardedRef === 'function') forwardedRef(n);
    else if (forwardedRef) forwardedRef.current = n;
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
    el.showPoints = showPoints;
    el.showLegend = showLegend;
    el.benchmark = benchmark;
    el.benchmarkLabel = benchmarkLabel;
    el.unit = unit;
    el.animated = animated;
  }, [chartTitle, subtitle, height, labels, series, smooth, showPoints, showLegend, benchmark, benchmarkLabel, unit, animated]);
  return React.createElement('mi-line-chart', { ...rest, ref: setRef, class: className, style });
});

export interface MiBarChartProps extends React.HTMLAttributes<HTMLElement> {
  chartTitle?: string;
  subtitle?: string;
  height?: string;
  labels: string[];
  series: MiBarSeries[];
  stacked?: boolean;
  horizontal?: boolean;
  showLegend?: boolean;
  unit?: string;
  animated?: boolean;
}

export const MiBarChart = /* @__PURE__ */ React.forwardRef<MiBarChartEl, MiBarChartProps>(function MiBarChart(
  { chartTitle = '', subtitle = '', height = '280px', labels, series, stacked = false, horizontal = false, showLegend = true, unit = '', animated = true, className, style, ...rest },
  forwardedRef
) {
  defineMiBarChart();
  const ref = useRef<MiBarChartEl | null>(null);
  const setRef = (n: MiBarChartEl | null) => {
    ref.current = n;
    if (typeof forwardedRef === 'function') forwardedRef(n);
    else if (forwardedRef) forwardedRef.current = n;
  };
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.chartTitle = chartTitle;
    el.subtitle = subtitle;
    el.height = height;
    el.labels = labels;
    el.series = series;
    el.stacked = stacked;
    el.horizontal = horizontal;
    el.showLegend = showLegend;
    el.unit = unit;
    el.animated = animated;
  }, [chartTitle, subtitle, height, labels, series, stacked, horizontal, showLegend, unit, animated]);
  return React.createElement('mi-bar-chart', { ...rest, ref: setRef, class: className, style });
});

export interface MiActivityRingsChartProps extends React.HTMLAttributes<HTMLElement> {
  chartTitle?: string;
  subtitle?: string;
  height?: string;
  rings: MiActivityRingItem[];
  showLegend?: boolean;
  animated?: boolean;
}

export const MiActivityRingsChart = /* @__PURE__ */ React.forwardRef<MiActivityRingsChartEl, MiActivityRingsChartProps>(
  function MiActivityRingsChart(
    { chartTitle = '', subtitle = '', height = '270px', rings, showLegend = true, animated = true, className, style, ...rest },
    forwardedRef
  ) {
  defineMiActivityRingsChart();
    const ref = useRef<MiActivityRingsChartEl | null>(null);
    const setRef = (n: MiActivityRingsChartEl | null) => {
      ref.current = n;
      if (typeof forwardedRef === 'function') forwardedRef(n);
      else if (forwardedRef) forwardedRef.current = n;
    };
    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      el.chartTitle = chartTitle;
      el.subtitle = subtitle;
      el.height = height;
      el.rings = rings;
      el.showLegend = showLegend;
      el.animated = animated;
    }, [chartTitle, subtitle, height, rings, showLegend, animated]);
    return React.createElement('mi-activity-rings-chart', { ...rest, ref: setRef, class: className, style });
  }
);

export interface MiSparklineChartProps extends React.HTMLAttributes<HTMLElement> {
  data: number[];
  variant?: MiSparklineVariant;
  color?: string;
  height?: string;
  smooth?: boolean;
  autoTrendColor?: boolean;
  animated?: boolean;
}

export const MiSparklineChart = /* @__PURE__ */ React.forwardRef<MiSparklineChartEl, MiSparklineChartProps>(
  function MiSparklineChart(
    { data, variant = 'area', color = '', height = '38px', smooth = true, autoTrendColor = false, animated = true, className, style, ...rest },
    forwardedRef
  ) {
  defineMiSparklineChart();
    const ref = useRef<MiSparklineChartEl | null>(null);
    const setRef = (n: MiSparklineChartEl | null) => {
      ref.current = n;
      if (typeof forwardedRef === 'function') forwardedRef(n);
      else if (forwardedRef) forwardedRef.current = n;
    };
    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      el.data = data;
      el.variant = variant;
      el.color = color;
      el.height = height;
      el.smooth = smooth;
      el.autoTrendColor = autoTrendColor;
      el.animated = animated;
    }, [data, variant, color, height, smooth, autoTrendColor, animated]);
    return React.createElement('mi-sparkline-chart', { ...rest, ref: setRef, class: className, style });
  }
);
