import { defineMiBarBlocksChart } from './bar-blocks/mi-bar-blocks-chart';
import { defineMiGlowAreaChart } from './glow-area/mi-glow-area-chart';
import { defineMiRadialScoreChart } from './radial-score/mi-radial-score-chart';
import { defineMiRadarChart } from './radar/mi-radar-chart';
import { defineMiPieChart } from './pie/mi-pie-chart';
import { defineMiCandlestickChart } from './candlestick/mi-candlestick-chart';
import { defineMiLineChart } from './line/mi-line-chart';
import { defineMiBarChart } from './bar/mi-bar-chart';
import { defineMiActivityRingsChart } from './activity-rings/mi-activity-rings-chart';
import { defineMiSparklineChart } from './sparkline/mi-sparkline-chart';

export { MiChartBase, ensureEChartsRegistered, hexToRgba } from './base/mi-chart-base';
export type { MiChartTheme } from './base/mi-chart-base';

export { MiBarBlocksChart, defineMiBarBlocksChart } from './bar-blocks/mi-bar-blocks-chart';
export type { MiBarBlockDatum } from './bar-blocks/mi-bar-blocks-chart';

export { MiGlowAreaChart, defineMiGlowAreaChart } from './glow-area/mi-glow-area-chart';
export type { MiGlowAreaSeries } from './glow-area/mi-glow-area-chart';

export { MiRadialScoreChart, defineMiRadialScoreChart } from './radial-score/mi-radial-score-chart';
export type { MiRadialVariant } from './radial-score/mi-radial-score-chart';

export { MiRadarChart, defineMiRadarChart } from './radar/mi-radar-chart';
export type { MiRadarIndicator, MiRadarSeries } from './radar/mi-radar-chart';

export { MiPieChart, defineMiPieChart } from './pie/mi-pie-chart';
export type { MiPieVariant, MiPieDatum } from './pie/mi-pie-chart';

export { MiCandlestickChart, defineMiCandlestickChart } from './candlestick/mi-candlestick-chart';
export type { MiCandlestickDatum } from './candlestick/mi-candlestick-chart';

export { MiLineChart, defineMiLineChart } from './line/mi-line-chart';
export type { MiLineSeries } from './line/mi-line-chart';

export { MiBarChart, defineMiBarChart } from './bar/mi-bar-chart';
export type { MiBarSeries } from './bar/mi-bar-chart';

export { MiActivityRingsChart, defineMiActivityRingsChart } from './activity-rings/mi-activity-rings-chart';
export type { MiActivityRingItem } from './activity-rings/mi-activity-rings-chart';

export { MiSparklineChart, defineMiSparklineChart } from './sparkline/mi-sparkline-chart';
export type { MiSparklineVariant } from './sparkline/mi-sparkline-chart';

export function registerMimasCharts(): void {
  defineMiBarBlocksChart();
  defineMiGlowAreaChart();
  defineMiRadialScoreChart();
  defineMiRadarChart();
  defineMiPieChart();
  defineMiCandlestickChart();
  defineMiLineChart();
  defineMiBarChart();
  defineMiActivityRingsChart();
  defineMiSparklineChart();
}
