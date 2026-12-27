import { property } from 'lit/decorators.js';
import type { EChartsCoreOption } from 'echarts/core';
import { MiChartBase, hexToRgba, type MiChartTheme } from '../base/mi-chart-base';

export interface MiBarSeries {
  name: string;
  data: number[];
  color?: string;
}

/**
 * `<mi-bar-chart>` — Grouped, Stacked, or Horizontal multi-series comparison bar chart
 * with rounded caps and live Mimas token adaptation.
 */
export class MiBarChart extends MiChartBase {
  @property({ attribute: false }) labels: string[] = [];
  @property({ attribute: false }) series: MiBarSeries[] = [];
  @property({ type: Boolean }) stacked = false;
  @property({ type: Boolean }) horizontal = false;
  @property({ type: Boolean }) showLegend = true;
  @property({ type: String }) unit = '';

  protected override buildOption(theme: MiChartTheme): EChartsCoreOption {
    const list = this.series ?? [];
    const unit = this.unit;

    const categoryAxis = {
      type: 'category',
      data: this.labels ?? [],
      axisLine: { lineStyle: { color: theme.border } },
      axisTick: { show: false },
      axisLabel: { color: theme.textMuted, fontFamily: theme.fontSans, fontSize: 12 },
    };

    const valueAxis = {
      type: 'value',
      splitNumber: 4,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        color: theme.textMuted,
        fontFamily: theme.fontMono,
        fontSize: 11,
        formatter: (v: number) => `${v}${unit}`,
      },
      splitLine: {
        lineStyle: { color: hexToRgba(theme.border, theme.isDark ? 0.45 : 0.75), type: 'dashed' },
      },
    };

    return {
      animation: this.animated,
      animationDuration: 500,
      grid: {
        top: this.showLegend && list.length > 1 ? 38 : 18,
        right: 16,
        bottom: 28,
        left: this.horizontal ? 72 : 44,
      },
      legend:
        this.showLegend && list.length > 1
          ? {
              top: 0,
              right: 4,
              icon: 'roundRect',
              itemWidth: 10,
              itemHeight: 10,
              textStyle: { color: theme.textMuted, fontFamily: theme.fontSans, fontSize: 12 },
            }
          : undefined,
      tooltip: {
        ...this.renderTooltipStyle(theme),
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
      },
      xAxis: this.horizontal ? valueAxis : categoryAxis,
      yAxis: this.horizontal ? categoryAxis : valueAxis,
      series: list.map((s, idx) => {
        const c = s.color || theme.palette[idx % theme.palette.length];
        const isLast = idx === list.length - 1;
        const radius = this.stacked
          ? isLast
            ? this.horizontal
              ? [0, 6, 6, 0]
              : [6, 6, 0, 0]
            : 0
          : this.horizontal
            ? [0, 6, 6, 0]
            : [6, 6, 0, 0];

        return {
          name: s.name,
          type: 'bar',
          stack: this.stacked ? 'total' : undefined,
          barMaxWidth: 32,
          data: s.data,
          itemStyle: {
            color: c,
            borderRadius: radius,
          },
        };
      }),
    };
  }
}

export function defineMiBarChart(): void {
  if (typeof customElements !== 'undefined' && !customElements.get('mi-bar-chart')) {
    customElements.define('mi-bar-chart', MiBarChart);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-bar-chart': MiBarChart;
  }
}
