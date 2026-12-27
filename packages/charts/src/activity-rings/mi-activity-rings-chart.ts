import { property } from 'lit/decorators.js';
import type { EChartsCoreOption } from 'echarts/core';
import { MiChartBase, hexToRgba, type MiChartTheme } from '../base/mi-chart-base';

export interface MiActivityRingItem {
  label: string;
  value: number;
  max?: number;
  color?: string;
}

/**
 * `<mi-activity-rings-chart>` — Concentric multi-ring orbital progress chart
 * (BoardUI / Activity Rings style) powered by Apache ECharts polar bar series.
 */
export class MiActivityRingsChart extends MiChartBase {
  @property({ attribute: false }) rings: MiActivityRingItem[] = [];
  @property({ type: Boolean }) showLegend = true;

  constructor() {
    super();
    this.height = '270px';
  }

  protected override buildOption(theme: MiChartTheme): EChartsCoreOption {
    const items = this.rings ?? [];
    const normalized = items.map((r, idx) => {
      const max = r.max ?? 100;
      const pct = Math.max(0, Math.min(100, Math.round((r.value / Math.max(1, max)) * 100)));
      return {
        label: r.label,
        value: r.value,
        max,
        pct,
        color: r.color || theme.palette[idx % theme.palette.length],
      };
    });

    return {
      animation: this.animated,
      animationDuration: 620,
      tooltip: {
        ...this.renderTooltipStyle(theme),
        trigger: 'item',
        formatter: (p: unknown) => {
          const idx = (p as { dataIndex?: number }).dataIndex ?? 0;
          const item = normalized[idx];
          if (!item) return '';
          return `
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="width:9px;height:9px;border-radius:99px;background:${item.color};display:inline-block;"></span>
              <span style="font-weight:600;">${item.label}</span>
              <span style="margin-left:8px;font-family:${theme.fontMono};font-weight:700;">${item.pct}% (${item.value}/${item.max})</span>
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
            textStyle: { color: theme.textMuted, fontFamily: theme.fontSans, fontSize: 12 },
          }
        : undefined,
      polar: {
        radius: ['28%', '82%'],
        center: ['50%', this.showLegend ? '45%' : '50%'],
      },
      angleAxis: {
        max: 100,
        startAngle: 90,
        show: false,
      },
      radiusAxis: {
        type: 'category',
        data: normalized.map((n) => n.label),
        show: false,
      },
      series: [
        {
          type: 'bar',
          coordinateSystem: 'polar',
          roundCap: true,
          barWidth: Math.max(8, Math.min(16, Math.floor(54 / Math.max(1, normalized.length)))),
          showBackground: true,
          backgroundStyle: {
            color: hexToRgba(theme.border, theme.isDark ? 0.5 : 0.85),
          },
          data: normalized.map((n) => ({
            name: n.label,
            value: n.pct,
            itemStyle: {
              color: n.color,
              shadowBlur: 10,
              shadowColor: hexToRgba(n.color, 0.45),
            },
          })),
        },
      ],
    };
  }
}

export function defineMiActivityRingsChart(): void {
  if (typeof customElements !== 'undefined' && !customElements.get('mi-activity-rings-chart')) {
    customElements.define('mi-activity-rings-chart', MiActivityRingsChart);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-activity-rings-chart': MiActivityRingsChart;
  }
}
