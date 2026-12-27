import { property } from 'lit/decorators.js';
import type { EChartsCoreOption } from 'echarts/core';
import { MiChartBase, hexToRgba, type MiChartTheme } from '../base/mi-chart-base';

export type MiSparklineVariant = 'area' | 'line' | 'bar';

/**
 * `<mi-sparkline-chart>` — Ultra-compact inline trend graph built to embed
 * inside `<mi-table>` cells, KPI stat cards, and telemetry rows.
 */
export class MiSparklineChart extends MiChartBase {
  @property({ attribute: false }) data: number[] = [];
  @property({ type: String }) variant: MiSparklineVariant = 'area';
  @property({ type: String }) color = '';
  @property({ type: Boolean }) smooth = true;
  @property({ type: Boolean }) autoTrendColor = false;

  constructor() {
    super();
    this.height = '38px';
  }

  protected override buildOption(theme: MiChartTheme): EChartsCoreOption {
    const vals = this.data ?? [];
    const trendUp = vals.length >= 2 ? vals[vals.length - 1] >= vals[0] : true;
    const stroke =
      this.color ||
      (this.autoTrendColor ? (trendUp ? theme.success : theme.danger) : theme.primary);

    return {
      animation: this.animated,
      animationDuration: 360,
      grid: { top: 3, right: 2, bottom: 3, left: 2 },
      tooltip: {
        ...this.renderTooltipStyle(theme),
        trigger: 'axis',
        confine: true,
        padding: [4, 8],
        formatter: (params: unknown) => {
          const list = Array.isArray(params) ? params : [params];
          const first = list[0] as { value?: number } | undefined;
          return `<strong style="font-family:${theme.fontMono};color:${stroke};">${first?.value ?? ''}</strong>`;
        },
      },
      xAxis: {
        type: 'category',
        show: false,
        boundaryGap: this.variant === 'bar',
        data: vals.map((_, i) => i),
      },
      yAxis: {
        type: 'value',
        show: false,
        min: (v: { min: number }) => v.min - Math.abs(v.min) * 0.08,
        max: (v: { max: number }) => v.max + Math.abs(v.max) * 0.08,
      },
      series: [
        this.variant === 'bar'
          ? {
              type: 'bar',
              data: vals,
              barMaxWidth: 8,
              itemStyle: { color: stroke, borderRadius: [3, 3, 0, 0] },
            }
          : {
              type: 'line',
              data: vals,
              smooth: this.smooth ? 0.4 : false,
              showSymbol: false,
              lineStyle: { width: 2, color: stroke },
              itemStyle: { color: stroke },
              areaStyle:
                this.variant === 'area'
                  ? {
                      color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [
                          { offset: 0, color: hexToRgba(stroke, 0.32) },
                          { offset: 1, color: hexToRgba(stroke, 0.01) },
                        ],
                      },
                    }
                  : undefined,
            },
      ],
    };
  }
}

export function defineMiSparklineChart(): void {
  if (typeof customElements !== 'undefined' && !customElements.get('mi-sparkline-chart')) {
    customElements.define('mi-sparkline-chart', MiSparklineChart);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-sparkline-chart': MiSparklineChart;
  }
}
