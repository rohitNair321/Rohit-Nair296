import { property } from 'lit/decorators.js';
import type { EChartsCoreOption } from 'echarts/core';
import { MiChartBase, type MiChartTheme } from '../base/mi-chart-base';

export type MiPieVariant = 'donut' | 'pie' | 'rose';

export interface MiPieDatum {
  name: string;
  value: number;
  color?: string;
}

/**
 * `<mi-pie-chart>` — Pie, Donut (with optional centered KPI readout), and
 * Nightingale Rose chart powered by Apache ECharts.
 */
export class MiPieChart extends MiChartBase {
  @property({ attribute: false }) data: MiPieDatum[] = [];
  @property({ type: String }) variant: MiPieVariant = 'donut';
  @property({ type: String }) unit = '';
  @property({ type: String }) centerValue = '';
  @property({ type: String }) centerLabel = '';
  @property({ type: Boolean }) showLegend = true;

  constructor() {
    super();
    this.height = '280px';
  }

  protected override buildOption(theme: MiChartTheme): EChartsCoreOption {
    const items = this.data ?? [];
    const isDonut = this.variant === 'donut';
    const isRose = this.variant === 'rose';

    const radius = isDonut ? ['54%', '78%'] : isRose ? ['22%', '78%'] : ['0%', '76%'];
    const total = items.reduce((sum, item) => sum + (Number(item.value) || 0), 0);
    const displayCenter = this.centerValue || (isDonut ? `${total}${this.unit}` : '');

    return {
      animation: this.animated,
      animationDuration: 540,
      tooltip: {
        ...this.renderTooltipStyle(theme),
        trigger: 'item',
        formatter: (p: unknown) => {
          const item = p as { name?: string; value?: number; percent?: number; color?: string };
          return `
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="width:9px;height:9px;border-radius:99px;background:${item.color ?? theme.primary};display:inline-block;"></span>
              <span style="font-weight:600;">${item.name ?? ''}</span>
              <span style="margin-left:8px;font-family:${theme.fontMono};font-weight:700;">${item.value ?? 0}${this.unit} (${item.percent ?? 0}%)</span>
            </div>
          `;
        },
      },
      legend: this.showLegend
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
      series: [
        {
          type: 'pie',
          radius,
          center: ['50%', this.showLegend ? '44%' : '50%'],
          roseType: isRose ? 'radius' : undefined,
          avoidLabelOverlap: true,
          padAngle: isDonut ? 2 : 0,
          itemStyle: {
            borderRadius: isDonut || isRose ? 7 : 4,
            borderColor: theme.surface,
            borderWidth: 2,
          },
          label: isDonut && displayCenter
            ? {
                show: true,
                position: 'center',
                formatter: () =>
                  this.centerLabel
                    ? `{val|${displayCenter}}\n{lbl|${this.centerLabel}}`
                    : `{val|${displayCenter}}`,
                rich: {
                  val: {
                    fontSize: 24,
                    fontWeight: 700,
                    fontFamily: theme.fontMono,
                    color: theme.text,
                    lineHeight: 30,
                  },
                  lbl: {
                    fontSize: 11,
                    fontWeight: 500,
                    fontFamily: theme.fontSans,
                    color: theme.textMuted,
                    lineHeight: 16,
                  },
                },
              }
            : { show: false },
          emphasis: {
            scale: true,
            scaleSize: 6,
          },
          data: items.map((item, idx) => ({
            name: item.name,
            value: item.value,
            itemStyle: {
              color: item.color || theme.palette[idx % theme.palette.length],
            },
          })),
        },
      ],
    };
  }
}

export function defineMiPieChart(): void {
  if (typeof customElements !== 'undefined' && !customElements.get('mi-pie-chart')) {
    customElements.define('mi-pie-chart', MiPieChart);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-pie-chart': MiPieChart;
  }
}
