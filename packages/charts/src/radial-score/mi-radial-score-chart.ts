import { property } from 'lit/decorators.js';
import type { EChartsCoreOption } from 'echarts/core';
import { MiChartBase, hexToRgba, type MiChartTheme } from '../base/mi-chart-base';

export type MiRadialVariant = 'primary' | 'success' | 'warning' | 'danger' | 'info';

/**
 * `<mi-radial-score-chart>` — Orbital KPI / ATS Match Score circular progress gauge.
 * Drops directly into dashboards & PrepAI match views with zero Highcharts licensing risk.
 */
export class MiRadialScoreChart extends MiChartBase {
  @property({ type: Number }) value = 0;
  @property({ type: Number }) max = 100;
  @property({ type: String }) label = 'Score';
  @property({ type: String }) unit = '%';
  @property({ type: String }) variant: MiRadialVariant = 'primary';

  constructor() {
    super();
    this.height = '240px';
  }

  protected override buildOption(theme: MiChartTheme): EChartsCoreOption {
    const colorMap: Record<MiRadialVariant, string> = {
      primary: theme.primary,
      success: theme.success,
      warning: theme.warning,
      danger: theme.danger,
      info: theme.accent,
    };
    const activeColor = colorMap[this.variant] ?? theme.primary;
    const clamped = Math.max(0, Math.min(this.max, this.value));

    return {
      animation: this.animated,
      animationDuration: 650,
      series: [
        {
          type: 'gauge',
          startAngle: 220,
          endAngle: -40,
          min: 0,
          max: this.max,
          radius: '88%',
          center: ['50%', '55%'],
          progress: {
            show: true,
            roundCap: true,
            width: 14,
            itemStyle: {
              color: {
                type: 'linear',
                x: 0,
                y: 0,
                x2: 1,
                y2: 0,
                colorStops: [
                  { offset: 0, color: hexToRgba(activeColor, 0.72) },
                  { offset: 1, color: activeColor },
                ],
              },
              shadowBlur: 14,
              shadowColor: hexToRgba(activeColor, theme.isDark ? 0.55 : 0.3),
            },
          },
          pointer: { show: false },
          axisLine: {
            roundCap: true,
            lineStyle: {
              width: 14,
              color: [[1, hexToRgba(theme.border, theme.isDark ? 0.65 : 0.9)]],
            },
          },
          axisTick: { show: false },
          splitLine: { show: false },
          axisLabel: { show: false },
          title: {
            show: true,
            offsetCenter: [0, '32%'],
            color: theme.textMuted,
            fontFamily: theme.fontSans,
            fontSize: 13,
            fontWeight: 500,
          },
          detail: {
            valueAnimation: this.animated,
            offsetCenter: [0, '-4%'],
            fontSize: 34,
            fontWeight: 700,
            fontFamily: theme.fontMono,
            color: theme.text,
            formatter: (val: number) => `${Math.round(val)}${this.unit}`,
          },
          data: [{ value: clamped, name: this.label }],
        },
      ],
    };
  }
}

export function defineMiRadialScoreChart(): void {
  if (typeof customElements !== 'undefined' && !customElements.get('mi-radial-score-chart')) {
    customElements.define('mi-radial-score-chart', MiRadialScoreChart);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-radial-score-chart': MiRadialScoreChart;
  }
}
