import { property } from 'lit/decorators.js';
import type { EChartsCoreOption } from 'echarts/core';
import { MiChartBase, hexToRgba, type MiChartTheme } from '../base/mi-chart-base';

export interface MiGlowAreaSeries {
  name: string;
  data: number[];
  color?: string;
}

/**
 * `<mi-glow-area-chart>` — Luminous smooth spline & gradient area chart
 * with neon stroke glow and interactive orbital tooltip.
 */
export class MiGlowAreaChart extends MiChartBase {
  @property({ attribute: false }) labels: string[] = [];
  @property({ attribute: false }) series: MiGlowAreaSeries[] = [];
  @property({ type: Boolean }) smooth = true;
  @property({ type: Boolean }) stacked = false;
  @property({ type: Boolean }) showArea = true;
  @property({ type: Boolean }) showLegend = true;
  @property({ type: String }) unit = '';

  protected override buildOption(theme: MiChartTheme): EChartsCoreOption {
    const seriesList = this.series ?? [];
    const unit = this.unit;

    return {
      animation: this.animated,
      animationDuration: 550,
      grid: {
        top: this.showLegend && seriesList.length > 1 ? 38 : 18,
        right: 16,
        bottom: 28,
        left: 44,
      },
      legend:
        this.showLegend && seriesList.length > 1
          ? {
              top: 0,
              right: 4,
              icon: 'roundRect',
              itemWidth: 10,
              itemHeight: 10,
              textStyle: {
                color: theme.textMuted,
                fontFamily: theme.fontSans,
                fontSize: 12,
              },
            }
          : undefined,
      tooltip: {
        ...this.renderTooltipStyle(theme),
        trigger: 'axis',
        axisPointer: {
          type: 'line',
          lineStyle: {
            color: hexToRgba(theme.primary, 0.5),
            width: 1.5,
            type: 'dashed',
          },
        },
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: this.labels ?? [],
        axisLine: { lineStyle: { color: theme.border } },
        axisTick: { show: false },
        axisLabel: {
          color: theme.textMuted,
          fontFamily: theme.fontSans,
          fontSize: 12,
          margin: 10,
        },
      },
      yAxis: {
        type: 'value',
        splitNumber: 4,
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: {
          color: theme.textMuted,
          fontFamily: theme.fontMono,
          fontSize: 11,
          formatter: (val: number) => `${val}${unit}`,
        },
        splitLine: {
          lineStyle: {
            color: hexToRgba(theme.border, theme.isDark ? 0.45 : 0.75),
            type: 'dashed',
          },
        },
      },
      series: seriesList.map((s, idx) => {
        const lineColor = s.color || theme.palette[idx % theme.palette.length];
        return {
          name: s.name,
          type: 'line',
          stack: this.stacked ? 'total' : undefined,
          smooth: this.smooth ? 0.42 : false,
          showSymbol: false,
          symbol: 'circle',
          symbolSize: 8,
          data: s.data,
          itemStyle: {
            color: lineColor,
            borderColor: theme.surface,
            borderWidth: 2,
          },
          lineStyle: {
            width: 2.8,
            color: lineColor,
            shadowBlur: 14,
            shadowColor: hexToRgba(lineColor, theme.isDark ? 0.65 : 0.35),
            shadowOffsetY: 3,
          },
          areaStyle: this.showArea
            ? {
                color: {
                  type: 'linear',
                  x: 0,
                  y: 0,
                  x2: 0,
                  y2: 1,
                  colorStops: [
                    { offset: 0, color: hexToRgba(lineColor, theme.isDark ? 0.34 : 0.24) },
                    { offset: 1, color: hexToRgba(lineColor, 0.01) },
                  ],
                },
              }
            : undefined,
        };
      }),
    };
  }
}

export function defineMiGlowAreaChart(): void {
  if (typeof customElements !== 'undefined' && !customElements.get('mi-glow-area-chart')) {
    customElements.define('mi-glow-area-chart', MiGlowAreaChart);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-glow-area-chart': MiGlowAreaChart;
  }
}
