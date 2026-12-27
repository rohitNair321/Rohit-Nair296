import { defineComponent, h, type PropType } from 'vue';
import {
  defineMiActivityRingsChart,
  defineMiBarBlocksChart,
  defineMiBarChart,
  defineMiCandlestickChart,
  defineMiGlowAreaChart,
  defineMiLineChart,
  defineMiPieChart,
  defineMiRadarChart,
  defineMiRadialScoreChart,
  defineMiSparklineChart,
  type MiActivityRingItem,
  type MiBarBlockDatum,
  type MiBarSeries,
  type MiCandlestickDatum,
  type MiGlowAreaSeries,
  type MiLineSeries,
  type MiPieDatum,
  type MiPieVariant,
  type MiRadarIndicator,
  type MiRadarSeries,
  type MiRadialVariant,
  type MiSparklineVariant,
} from '@mimas-ui/charts';


export const MiBarBlocksChart = /* @__PURE__ */ defineComponent({
  name: 'MiBarBlocksChart',
  props: {
    chartTitle: { type: String, default: '' },
    subtitle: { type: String, default: '' },
    height: { type: String, default: '280px' },
    data: { type: Array as PropType<MiBarBlockDatum[]>, default: () => [] },
    blockHeight: { type: Number, default: 7 },
    blockGap: { type: Number, default: 3 },
    blockRadius: { type: Number, default: 3 },
    unit: { type: String, default: '' },
    color: { type: String, default: '' },
    showValues: { type: Boolean, default: true },
    glow: { type: Boolean, default: true },
    animated: { type: Boolean, default: true },
  },
  emits: ['point-click'],
  setup(props, { emit, attrs }) {
    defineMiBarBlocksChart();
    return () =>
      h('mi-bar-blocks-chart', {
        ...attrs,
        '.data': props.data,
        chartTitle: props.chartTitle,
        subtitle: props.subtitle,
        height: props.height,
        blockHeight: props.blockHeight,
        blockGap: props.blockGap,
        blockRadius: props.blockRadius,
        unit: props.unit,
        color: props.color,
        showValues: props.showValues,
        glow: props.glow,
        animated: props.animated,
        'onMi-point-click': (e: Event) => emit('point-click', (e as CustomEvent).detail),
      });
  },
});

export const MiGlowAreaChart = /* @__PURE__ */ defineComponent({
  name: 'MiGlowAreaChart',
  props: {
    chartTitle: { type: String, default: '' },
    subtitle: { type: String, default: '' },
    height: { type: String, default: '280px' },
    labels: { type: Array as PropType<string[]>, default: () => [] },
    series: { type: Array as PropType<MiGlowAreaSeries[]>, default: () => [] },
    smooth: { type: Boolean, default: true },
    stacked: { type: Boolean, default: false },
    showArea: { type: Boolean, default: true },
    showLegend: { type: Boolean, default: true },
    unit: { type: String, default: '' },
    animated: { type: Boolean, default: true },
  },
  setup(props, { attrs }) {
    defineMiGlowAreaChart();
    return () =>
      h('mi-glow-area-chart', {
        ...attrs,
        '.labels': props.labels,
        '.series': props.series,
        chartTitle: props.chartTitle,
        subtitle: props.subtitle,
        height: props.height,
        smooth: props.smooth,
        stacked: props.stacked,
        showArea: props.showArea,
        showLegend: props.showLegend,
        unit: props.unit,
        animated: props.animated,
      });
  },
});

export const MiRadialScoreChart = /* @__PURE__ */ defineComponent({
  name: 'MiRadialScoreChart',
  props: {
    chartTitle: { type: String, default: '' },
    subtitle: { type: String, default: '' },
    height: { type: String, default: '240px' },
    value: { type: Number, default: 0 },
    max: { type: Number, default: 100 },
    label: { type: String, default: 'Score' },
    unit: { type: String, default: '%' },
    variant: { type: String as PropType<MiRadialVariant>, default: 'primary' },
    animated: { type: Boolean, default: true },
  },
  setup(props, { attrs }) {
    defineMiRadialScoreChart();
    return () =>
      h('mi-radial-score-chart', {
        ...attrs,
        chartTitle: props.chartTitle,
        subtitle: props.subtitle,
        height: props.height,
        value: props.value,
        max: props.max,
        label: props.label,
        unit: props.unit,
        variant: props.variant,
        animated: props.animated,
      });
  },
});

export const MiRadarChart = /* @__PURE__ */ defineComponent({
  name: 'MiRadarChart',
  props: {
    chartTitle: { type: String, default: '' },
    subtitle: { type: String, default: '' },
    height: { type: String, default: '300px' },
    indicators: { type: Array as PropType<MiRadarIndicator[]>, default: () => [] },
    series: { type: Array as PropType<MiRadarSeries[]>, default: () => [] },
    showLegend: { type: Boolean, default: true },
    animated: { type: Boolean, default: true },
  },
  setup(props, { attrs }) {
    defineMiRadarChart();
    return () =>
      h('mi-radar-chart', {
        ...attrs,
        '.indicators': props.indicators,
        '.series': props.series,
        chartTitle: props.chartTitle,
        subtitle: props.subtitle,
        height: props.height,
        showLegend: props.showLegend,
        animated: props.animated,
      });
  },
});

export const MiPieChart = /* @__PURE__ */ defineComponent({
  name: 'MiPieChart',
  props: {
    chartTitle: { type: String, default: '' },
    subtitle: { type: String, default: '' },
    height: { type: String, default: '280px' },
    data: { type: Array as PropType<MiPieDatum[]>, default: () => [] },
    variant: { type: String as PropType<MiPieVariant>, default: 'donut' },
    unit: { type: String, default: '' },
    centerValue: { type: String, default: '' },
    centerLabel: { type: String, default: '' },
    showLegend: { type: Boolean, default: true },
    animated: { type: Boolean, default: true },
  },
  setup(props, { attrs }) {
    defineMiPieChart();
    return () =>
      h('mi-pie-chart', {
        ...attrs,
        '.data': props.data,
        chartTitle: props.chartTitle,
        subtitle: props.subtitle,
        height: props.height,
        variant: props.variant,
        unit: props.unit,
        centerValue: props.centerValue,
        centerLabel: props.centerLabel,
        showLegend: props.showLegend,
        animated: props.animated,
      });
  },
});

export const MiCandlestickChart = /* @__PURE__ */ defineComponent({
  name: 'MiCandlestickChart',
  props: {
    chartTitle: { type: String, default: '' },
    subtitle: { type: String, default: '' },
    height: { type: String, default: '310px' },
    data: { type: Array as PropType<MiCandlestickDatum[]>, default: () => [] },
    showMa: { type: Boolean, default: true },
    zoomable: { type: Boolean, default: true },
    currency: { type: String, default: '$' },
    animated: { type: Boolean, default: true },
  },
  setup(props, { attrs }) {
    defineMiCandlestickChart();
    return () =>
      h('mi-candlestick-chart', {
        ...attrs,
        '.data': props.data,
        chartTitle: props.chartTitle,
        subtitle: props.subtitle,
        height: props.height,
        showMa: props.showMa,
        zoomable: props.zoomable,
        currency: props.currency,
        animated: props.animated,
      });
  },
});

export const MiLineChart = /* @__PURE__ */ defineComponent({
  name: 'MiLineChart',
  props: {
    chartTitle: { type: String, default: '' },
    subtitle: { type: String, default: '' },
    height: { type: String, default: '280px' },
    labels: { type: Array as PropType<string[]>, default: () => [] },
    series: { type: Array as PropType<MiLineSeries[]>, default: () => [] },
    smooth: { type: Boolean, default: false },
    showPoints: { type: Boolean, default: true },
    showLegend: { type: Boolean, default: true },
    benchmark: { type: Number, default: undefined },
    benchmarkLabel: { type: String, default: 'Target' },
    unit: { type: String, default: '' },
    animated: { type: Boolean, default: true },
  },
  setup(props, { attrs }) {
    defineMiLineChart();
    return () =>
      h('mi-line-chart', {
        ...attrs,
        '.labels': props.labels,
        '.series': props.series,
        chartTitle: props.chartTitle,
        subtitle: props.subtitle,
        height: props.height,
        smooth: props.smooth,
        showPoints: props.showPoints,
        showLegend: props.showLegend,
        benchmark: props.benchmark,
        benchmarkLabel: props.benchmarkLabel,
        unit: props.unit,
        animated: props.animated,
      });
  },
});

export const MiBarChart = /* @__PURE__ */ defineComponent({
  name: 'MiBarChart',
  props: {
    chartTitle: { type: String, default: '' },
    subtitle: { type: String, default: '' },
    height: { type: String, default: '280px' },
    labels: { type: Array as PropType<string[]>, default: () => [] },
    series: { type: Array as PropType<MiBarSeries[]>, default: () => [] },
    stacked: { type: Boolean, default: false },
    horizontal: { type: Boolean, default: false },
    showLegend: { type: Boolean, default: true },
    unit: { type: String, default: '' },
    animated: { type: Boolean, default: true },
  },
  setup(props, { attrs }) {
    defineMiBarChart();
    return () =>
      h('mi-bar-chart', {
        ...attrs,
        '.labels': props.labels,
        '.series': props.series,
        chartTitle: props.chartTitle,
        subtitle: props.subtitle,
        height: props.height,
        stacked: props.stacked,
        horizontal: props.horizontal,
        showLegend: props.showLegend,
        unit: props.unit,
        animated: props.animated,
      });
  },
});

export const MiActivityRingsChart = /* @__PURE__ */ defineComponent({
  name: 'MiActivityRingsChart',
  props: {
    chartTitle: { type: String, default: '' },
    subtitle: { type: String, default: '' },
    height: { type: String, default: '270px' },
    rings: { type: Array as PropType<MiActivityRingItem[]>, default: () => [] },
    showLegend: { type: Boolean, default: true },
    animated: { type: Boolean, default: true },
  },
  setup(props, { attrs }) {
    defineMiActivityRingsChart();
    return () =>
      h('mi-activity-rings-chart', {
        ...attrs,
        '.rings': props.rings,
        chartTitle: props.chartTitle,
        subtitle: props.subtitle,
        height: props.height,
        showLegend: props.showLegend,
        animated: props.animated,
      });
  },
});

export const MiSparklineChart = /* @__PURE__ */ defineComponent({
  name: 'MiSparklineChart',
  props: {
    data: { type: Array as PropType<number[]>, default: () => [] },
    variant: { type: String as PropType<MiSparklineVariant>, default: 'area' },
    color: { type: String, default: '' },
    height: { type: String, default: '38px' },
    smooth: { type: Boolean, default: true },
    autoTrendColor: { type: Boolean, default: false },
    animated: { type: Boolean, default: true },
  },
  setup(props, { attrs }) {
    defineMiSparklineChart();
    return () =>
      h('mi-sparkline-chart', {
        ...attrs,
        '.data': props.data,
        variant: props.variant,
        color: props.color,
        height: props.height,
        smooth: props.smooth,
        autoTrendColor: props.autoTrendColor,
        animated: props.animated,
      });
  },
});
