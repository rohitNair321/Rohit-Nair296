import { property } from 'lit/decorators.js';
import type { EChartsCoreOption } from 'echarts/core';
import { MiChartBase, hexToRgba, type MiChartTheme } from '../base/mi-chart-base';

export interface MiRadarIndicator {
  name: string;
  max?: number;
}

export interface MiRadarSeries {
  name: string;
  values: number[];
  color?: string;
}

/**
 * `<mi-radar-chart>` — Multi-series orbital Skill Radar chart for comparing
 * candidate skills vs target role expectations or multi-dimensional benchmarks.
 */
export class MiRadarChart extends MiChartBase {
  @property({ attribute: false }) indicators: MiRadarIndicator[] = [];
  @property({ attribute: false }) series: MiRadarSeries[] = [];
  @property({ type: Boolean }) showLegend = true;

  constructor() {
    super();
    this.height = '300px';
  }

  protected override buildOption(theme: MiChartTheme): EChartsCoreOption {
    const indicators = (this.indicators ?? []).map((ind) => ({
      name: ind.name,
      max: ind.max ?? 100,
    }));
    const seriesList = this.series ?? [];

    return {
      animation: this.animated,
      animationDuration: 520,
      tooltip: {
        ...this.renderTooltipStyle(theme),
        trigger: 'item',
      },
      legend:
        this.showLegend && seriesList.length > 1
          ? {
              bottom: 0,
              icon: 'circle',
              itemWidth: 9,
              itemHeight: 9,
              textStyle: {
                color: theme.textMuted,
                fontFamily: theme.fontSans,
                fontSize: 12,
              },
            }
          : undefined,
      radar: {
        shape: 'polygon',
        radius: this.showLegend && seriesList.length > 1 ? '64%' : '72%',
        center: ['50%', this.showLegend && seriesList.length > 1 ? '45%' : '50%'],
        indicator: indicators,
        splitNumber: 4,
        axisName: {
          color: theme.textMuted,
          fontFamily: theme.fontSans,
          fontSize: 12,
          fontWeight: 500,
        },
        splitLine: {
          lineStyle: {
            color: hexToRgba(theme.border, theme.isDark ? 0.55 : 0.85),
          },
        },
        splitArea: {
          areaStyle: {
            color: [
              hexToRgba(theme.primary, theme.isDark ? 0.04 : 0.025),
              'transparent',
            ],
          },
        },
        axisLine: {
          lineStyle: {
            color: hexToRgba(theme.border, theme.isDark ? 0.55 : 0.85),
          },
        },
      },
      series: [
        {
          type: 'radar',
          symbol: 'circle',
          symbolSize: 6,
          data: seriesList.map((s, idx) => {
            const c = s.color || theme.palette[idx % theme.palette.length];
            return {
              name: s.name,
              value: s.values,
              itemStyle: { color: c },
              lineStyle: {
                color: c,
                width: 2.2,
                shadowBlur: 10,
                shadowColor: hexToRgba(c, 0.45),
              },
              areaStyle: {
                color: hexToRgba(c, theme.isDark ? 0.24 : 0.16),
              },
            };
          }),
        },
      ],
    };
  }
}

export function defineMiRadarChart(): void {
  if (typeof customElements !== 'undefined' && !customElements.get('mi-radar-chart')) {
    customElements.define('mi-radar-chart', MiRadarChart);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-radar-chart': MiRadarChart;
  }
}
