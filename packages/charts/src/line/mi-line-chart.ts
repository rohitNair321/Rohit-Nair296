import { property } from 'lit/decorators.js';
import type { EChartsCoreOption } from 'echarts/core';
import { MiChartBase, hexToRgba, type MiChartTheme } from '../base/mi-chart-base';

export interface MiLineSeries {
  name: string;
  data: number[];
  color?: string;
  dashed?: boolean;
}

/**
 * `<mi-line-chart>` — Multi-series comparison line graph with optional
 * data-point markers, dashed target benchmark line, and smooth/crisp toggle.
 */
export class MiLineChart extends MiChartBase {
  @property({ attribute: false }) labels: string[] = [];
  @property({ attribute: false }) series: MiLineSeries[] = [];
  @property({ type: Boolean }) smooth = false;
  @property({ type: Boolean }) showPoints = true;
  @property({ type: Boolean }) showLegend = true;
  @property({ type: Number }) benchmark?: number;
  @property({ type: String }) benchmarkLabel = 'Target';
  @property({ type: String }) unit = '';

  protected override buildOption(theme: MiChartTheme): EChartsCoreOption {
    const list = this.series ?? [];
    const unit = this.unit;

    return {
      animation: this.animated,
      animationDuration: 520,
      grid: {
        top: this.showLegend && list.length > 1 ? 38 : 18,
        right: 18,
        bottom: 28,
        left: 44,
      },
      legend:
        this.showLegend && list.length > 1
          ? {
              top: 0,
              right: 4,
              icon: 'roundRect',
              itemWidth: 12,
              itemHeight: 3,
              textStyle: { color: theme.textMuted, fontFamily: theme.fontSans, fontSize: 12 },
            }
          : undefined,
      tooltip: {
        ...this.renderTooltipStyle(theme),
        trigger: 'axis',
      },
      xAxis: {
        type: 'category',
        data: this.labels ?? [],
        axisLine: { lineStyle: { color: theme.border } },
        axisTick: { show: false },
        axisLabel: { color: theme.textMuted, fontFamily: theme.fontSans, fontSize: 12, margin: 10 },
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
          formatter: (v: number) => `${v}${unit}`,
        },
        splitLine: {
          lineStyle: { color: hexToRgba(theme.border, theme.isDark ? 0.45 : 0.75), type: 'dashed' },
        },
      },
      series: list.map((s, idx) => {
        const c = s.color || theme.palette[idx % theme.palette.length];
        return {
          name: s.name,
          type: 'line',
          data: s.data,
          smooth: this.smooth ? 0.38 : false,
          showSymbol: this.showPoints,
          symbol: 'circle',
          symbolSize: 7,
          itemStyle: { color: c, borderColor: theme.surface, borderWidth: 2 },
          lineStyle: {
            width: 2.5,
            color: c,
            type: s.dashed ? 'dashed' : 'solid',
          },
          markLine:
            idx === 0 && typeof this.benchmark === 'number'
              ? {
                  silent: true,
                  symbol: 'none',
                  lineStyle: { color: theme.warning, type: 'dashed', width: 1.5 },
                  label: {
                    formatter: `${this.benchmarkLabel}: ${this.benchmark}${unit}`,
                    color: theme.warning,
                    fontFamily: theme.fontMono,
                    fontSize: 11,
                  },
                  data: [{ yAxis: this.benchmark }],
                }
              : undefined,
        };
      }),
    };
  }
}

export function defineMiLineChart(): void {
  if (typeof customElements !== 'undefined' && !customElements.get('mi-line-chart')) {
    customElements.define('mi-line-chart', MiLineChart);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-line-chart': MiLineChart;
  }
}
