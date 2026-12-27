import { property } from 'lit/decorators.js';
import type { EChartsCoreOption } from 'echarts/core';
import { MiChartBase, hexToRgba, type MiChartTheme } from '../base/mi-chart-base';

export interface MiBarBlockDatum {
  label: string;
  value: number;
  color?: string;
}

/**
 * `<mi-bar-blocks-chart>` — Evil Charts-inspired segmented glowing Bar Blocks chart
 * powered by Apache ECharts `custom` series. Automatically adapts to Mimas presets & Light/Dark mode.
 */
export class MiBarBlocksChart extends MiChartBase {
  @property({ attribute: false }) data: MiBarBlockDatum[] = [];
  @property({ type: Number }) blockHeight = 7;
  @property({ type: Number }) blockGap = 3;
  @property({ type: Number }) blockRadius = 3;
  @property({ type: String }) unit = '';
  @property({ type: String }) color = '';
  @property({ type: Boolean }) showValues = true;
  @property({ type: Boolean }) glow = true;

  protected override buildOption(theme: MiChartTheme): EChartsCoreOption {
    const items = this.data ?? [];
    const labels = items.map((d) => d.label);
    const values = items.map((d) => d.value);
    const baseColor = this.color || theme.primary;
    const blockH = Math.max(4, this.blockHeight);
    const gap = Math.max(2, this.blockGap);
    const radius = Math.max(0, this.blockRadius);
    const showValues = this.showValues;
    const glow = this.glow;
    const unit = this.unit;

    return {
      animation: this.animated,
      animationDuration: 520,
      animationEasing: 'cubicOut',
      grid: {
        top: showValues ? 30 : 16,
        right: 14,
        bottom: 30,
        left: 42,
      },
      tooltip: {
        ...this.renderTooltipStyle(theme),
        trigger: 'axis',
        axisPointer: {
          type: 'shadow',
          shadowStyle: {
            color: hexToRgba(baseColor, theme.isDark ? 0.08 : 0.06),
          },
        },
        formatter: (params: unknown) => {
          const list = Array.isArray(params) ? params : [params];
          const first = list[0] as { dataIndex?: number } | undefined;
          const idx = first?.dataIndex ?? 0;
          const item = items[idx];
          if (!item) return '';
          const dotColor = item.color || baseColor;
          return `
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="width:9px;height:9px;border-radius:3px;background:${dotColor};display:inline-block;"></span>
              <span style="font-weight:600;">${item.label}</span>
              <span style="margin-left:8px;font-family:${theme.fontMono};font-weight:700;color:${dotColor};">${item.value}${unit}</span>
            </div>
          `;
        },
      },
      xAxis: {
        type: 'category',
        data: labels,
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
      series: [
        {
          type: 'custom',
          name: this.chartTitle || 'Blocks',
          data: values,
          renderItem: (
            params: { dataIndex: number },
            api: {
              value: (dim: number) => number;
              coord: (val: [number, number]) => [number, number];
              size: (val: [number, number]) => [number, number];
            }
          ) => {
            const idx = params.dataIndex;
            const val = api.value(1);
            const item = items[idx];
            const barColor = item?.color || baseColor;
            const topCoord = api.coord([idx, val]);
            const baseCoord = api.coord([idx, 0]);
            const bandWidth = api.size([1, 0])[0];
            const barWidth = Math.min(44, Math.max(14, bandWidth * 0.54));
            const x = topCoord[0] - barWidth / 2;
            const totalHeight = Math.max(0, baseCoord[1] - topCoord[1]);
            const step = blockH + gap;
            const count = Math.max(val > 0 ? 1 : 0, Math.floor((totalHeight + gap) / step));

            const children: Record<string, unknown>[] = [];
            for (let i = 0; i < count; i++) {
              const y = baseCoord[1] - (i + 1) * blockH - i * gap;
              const progress = count > 1 ? i / (count - 1) : 1;
              const alpha = 0.38 + progress * 0.62;
              const isTop = i === count - 1;

              children.push({
                type: 'rect',
                shape: {
                  x,
                  y,
                  width: barWidth,
                  height: blockH,
                  r: radius,
                },
                style: {
                  fill: hexToRgba(barColor, alpha),
                  shadowBlur: glow && isTop ? 12 : 0,
                  shadowColor: glow && isTop ? hexToRgba(barColor, 0.65) : 'transparent',
                },
                emphasis: {
                  style: {
                    fill: barColor,
                    shadowBlur: 14,
                    shadowColor: hexToRgba(barColor, 0.7),
                  },
                },
              });
            }

            if (showValues && count > 0) {
              const topY = baseCoord[1] - count * blockH - (count - 1) * gap;
              children.push({
                type: 'text',
                silent: true,
                style: {
                  text: `${val}${unit}`,
                  x: topCoord[0],
                  y: topY - 8,
                  textAlign: 'center',
                  textVerticalAlign: 'bottom',
                  fill: theme.textMuted,
                  font: `600 11px ${theme.fontMono}`,
                },
              });
            }

            return {
              type: 'group',
              children,
            };
          },
        },
      ],
    };
  }
}

export function defineMiBarBlocksChart(): void {
  if (typeof customElements !== 'undefined' && !customElements.get('mi-bar-blocks-chart')) {
    customElements.define('mi-bar-blocks-chart', MiBarBlocksChart);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-bar-blocks-chart': MiBarBlocksChart;
  }
}
