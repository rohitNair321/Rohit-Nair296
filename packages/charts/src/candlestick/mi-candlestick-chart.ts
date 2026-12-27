import { property } from 'lit/decorators.js';
import type { EChartsCoreOption } from 'echarts/core';
import { MiChartBase, hexToRgba, type MiChartTheme } from '../base/mi-chart-base';

export interface MiCandlestickDatum {
  date: string;
  open: number;
  close: number;
  low: number;
  high: number;
}

/**
 * `<mi-candlestick-chart>` — Financial / Stock OHLC Candlestick chart with
 * bullish/bearish color contrast, optional Moving Average overlay (`showMa`),
 * and optional interactive DataZoom slider (`zoomable`).
 */
export class MiCandlestickChart extends MiChartBase {
  @property({ attribute: false }) data: MiCandlestickDatum[] = [];
  @property({ type: Boolean }) showMa = true;
  @property({ type: Boolean }) zoomable = true;
  @property({ type: String }) currency = '$';

  constructor() {
    super();
    this.height = '310px';
  }

  private computeMa(items: MiCandlestickDatum[], period: number): Array<number | null> {
    return items.map((_, i) => {
      if (i < period - 1) return null;
      let sum = 0;
      for (let j = 0; j < period; j++) sum += items[i - j].close;
      return Number((sum / period).toFixed(2));
    });
  }

  protected override buildOption(theme: MiChartTheme): EChartsCoreOption {
    const items = this.data ?? [];
    const dates = items.map((d) => d.date);
    const ohlc = items.map((d) => [d.open, d.close, d.low, d.high]);
    const ma5 = this.showMa ? this.computeMa(items, 5) : [];
    const cur = this.currency;

    return {
      animation: this.animated,
      animationDuration: 500,
      grid: {
        top: 22,
        right: 16,
        bottom: this.zoomable ? 54 : 28,
        left: 52,
      },
      tooltip: {
        ...this.renderTooltipStyle(theme),
        trigger: 'axis',
        axisPointer: {
          type: 'cross',
          lineStyle: { color: hexToRgba(theme.primary, 0.45), type: 'dashed' },
          crossStyle: { color: hexToRgba(theme.primary, 0.45) },
        },
        formatter: (params: unknown) => {
          const list = Array.isArray(params) ? params : [params];
          const first = list[0] as { dataIndex?: number } | undefined;
          const idx = first?.dataIndex ?? 0;
          const d = items[idx];
          if (!d) return '';
          const up = d.close >= d.open;
          const tone = up ? theme.success : theme.danger;
          return `
            <div style="min-width:140px;font-family:${theme.fontMono};font-size:11.5px;">
              <div style="font-family:${theme.fontSans};font-weight:700;margin-bottom:6px;color:${theme.text};">${d.date}</div>
              <div style="display:flex;justify-content:space-between;gap:12px;"><span>Open</span><strong>${cur}${d.open}</strong></div>
              <div style="display:flex;justify-content:space-between;gap:12px;"><span>Close</span><strong style="color:${tone};">${cur}${d.close}</strong></div>
              <div style="display:flex;justify-content:space-between;gap:12px;"><span>High</span><strong>${cur}${d.high}</strong></div>
              <div style="display:flex;justify-content:space-between;gap:12px;"><span>Low</span><strong>${cur}${d.low}</strong></div>
            </div>
          `;
        },
      },
      xAxis: {
        type: 'category',
        data: dates,
        boundaryGap: true,
        axisLine: { lineStyle: { color: theme.border } },
        axisTick: { show: false },
        axisLabel: { color: theme.textMuted, fontFamily: theme.fontMono, fontSize: 11 },
      },
      yAxis: {
        type: 'value',
        scale: true,
        splitNumber: 4,
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: {
          color: theme.textMuted,
          fontFamily: theme.fontMono,
          fontSize: 11,
          formatter: (val: number) => `${cur}${val}`,
        },
        splitLine: {
          lineStyle: { color: hexToRgba(theme.border, theme.isDark ? 0.45 : 0.75), type: 'dashed' },
        },
      },
      dataZoom: this.zoomable
        ? [
            { type: 'inside', start: 0, end: 100 },
            {
              type: 'slider',
              height: 18,
              bottom: 8,
              borderColor: theme.border,
              backgroundColor: hexToRgba(theme.surface, 0.5),
              fillerColor: hexToRgba(theme.primary, 0.2),
              textStyle: { color: theme.textMuted, fontSize: 10 },
            },
          ]
        : undefined,
      series: [
        {
          name: 'OHLC',
          type: 'candlestick',
          data: ohlc,
          itemStyle: {
            color: theme.success,
            color0: theme.danger,
            borderColor: theme.success,
            borderColor0: theme.danger,
          },
        },
        ...(this.showMa
          ? [
              {
                name: 'MA5',
                type: 'line',
                data: ma5,
                smooth: true,
                showSymbol: false,
                lineStyle: {
                  width: 2,
                  color: theme.accent,
                  shadowBlur: 8,
                  shadowColor: hexToRgba(theme.accent, 0.4),
                },
              },
            ]
          : []),
      ],
    };
  }
}

export function defineMiCandlestickChart(): void {
  if (typeof customElements !== 'undefined' && !customElements.get('mi-candlestick-chart')) {
    customElements.define('mi-candlestick-chart', MiCandlestickChart);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-candlestick-chart': MiCandlestickChart;
  }
}
