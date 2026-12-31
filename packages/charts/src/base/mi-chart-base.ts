import { LitElement, css, html } from 'lit';
import { property } from 'lit/decorators.js';
import * as echarts from 'echarts/core';
import {
  BarChart,
  CandlestickChart,
  CustomChart,
  GaugeChart,
  LineChart,
  PieChart,
  RadarChart,
} from 'echarts/charts';
import {
  DataZoomComponent,
  GridComponent,
  LegendComponent,
  MarkLineComponent,
  PolarComponent,
  TooltipComponent,
} from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';
import type { ECElementEvent, EChartsCoreOption } from 'echarts/core';

let echartsRegistered = false;
export function ensureEChartsRegistered(): void {
  if (echartsRegistered) return;
  echarts.use([
    BarChart,
    CandlestickChart,
    LineChart,
    PieChart,
    GaugeChart,
    RadarChart,
    CustomChart,
    GridComponent,
    LegendComponent,
    TooltipComponent,
    PolarComponent,
    DataZoomComponent,
    MarkLineComponent,
    CanvasRenderer,
  ]);
  echartsRegistered = true;
}

export interface MiChartTheme {
  primary: string;
  primaryHover: string;
  accent: string;
  success: string;
  warning: string;
  danger: string;
  info: string;
  text: string;
  textMuted: string;
  border: string;
  surface: string;
  bg: string;
  fontSans: string;
  fontMono: string;
  isDark: boolean;
  palette: string[];
}

export function hexToRgba(color: string, alpha: number): string {
  const c = color.trim();
  if (c.startsWith('#')) {
    const raw = c.slice(1);
    const full =
      raw.length === 3
        ? raw
            .split('')
            .map((ch) => ch + ch)
            .join('')
        : raw.slice(0, 6);
    if (full.length === 6) {
      const r = Number.parseInt(full.slice(0, 2), 16);
      const g = Number.parseInt(full.slice(2, 4), 16);
      const b = Number.parseInt(full.slice(4, 6), 16);
      if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
      }
    }
  }
  const rgbMatch = c.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
  if (rgbMatch) {
    return `rgba(${rgbMatch[1]}, ${rgbMatch[2]}, ${rgbMatch[3]}, ${alpha})`;
  }
  return c;
}

export abstract class MiChartBase extends LitElement {
  static override styles = css`
    :host {
      display: block;
      width: 100%;
      min-width: 0;
      max-width: 100%;
      box-sizing: border-box;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0f172a);
    }

    .mi-chart-shell {
      position: relative;
      width: 100%;
      min-width: 0;
      max-width: 100%;
      box-sizing: border-box;
      overflow: hidden;
      border-radius: var(--mi-radius-lg, 14px);
      background: transparent;
    }

    .mi-chart-header {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 10px;
    }

    .mi-chart-title {
      font-size: 0.9375rem;
      font-weight: 600;
      color: var(--mi-text, #0f172a);
      margin: 0;
      letter-spacing: -0.01em;
    }

    .mi-chart-subtitle {
      font-size: 0.75rem;
      color: var(--mi-text-muted, #64748b);
      margin: 2px 0 0;
    }

    .mi-chart-canvas {
      width: 100%;
      display: block;
    }
  `;

  @property({ type: String }) chartTitle = '';
  @property({ type: String }) subtitle = '';
  @property({ type: String }) height = '280px';
  @property({ type: Boolean }) animated = true;

  protected chart: echarts.ECharts | null = null;
  private resizeObserver: ResizeObserver | null = null;
  private themeObservers: MutationObserver[] = [];
  private rafId: number | null = null;

  protected abstract buildOption(theme: MiChartTheme): EChartsCoreOption;

  protected resolveTheme(): MiChartTheme {
    const cs = getComputedStyle(this);
    const read = (name: string, fallback: string): string => {
      const val = cs.getPropertyValue(name).trim();
      return val || fallback;
    };

    const docEl = document.documentElement;
    const scopedDark = Boolean(
      this.closest('[data-mi-mode="dark"], [data-mi-theme="dark"], .dark')
    );
    const isDark =
      scopedDark ||
      docEl.classList.contains('dark') ||
      docEl.getAttribute('data-mi-mode') === 'dark' ||
      docEl.getAttribute('data-mi-theme') === 'dark';

    const primary = read('--mi-primary', '#7C3AED');
    const accent = read('--mi-accent', '#0EA5E9');
    const success = read('--mi-success', '#16A34A');
    const warning = read('--mi-warning', '#D97706');
    const danger = read('--mi-danger', '#DC2626');
    const info = read('--mi-info', '#0284C7');

    return {
      primary,
      primaryHover: read('--mi-primary-hover', '#6D28D9'),
      accent,
      success,
      warning,
      danger,
      info,
      text: read('--mi-text', isDark ? '#F1F5F9' : '#0F172A'),
      textMuted: read('--mi-text-muted', isDark ? '#94A3B8' : '#64748B'),
      border: read('--mi-border', isDark ? '#1E293B' : '#E2E8F0'),
      surface: read('--mi-surface', isDark ? '#0F172A' : '#FFFFFF'),
      bg: read('--mi-background', isDark ? '#070B14' : '#FFFFFF'),
      fontSans: read('--mi-font-family', 'Inter, system-ui, sans-serif'),
      fontMono: read('--mi-font-mono', 'JetBrains Mono, monospace'),
      isDark,
      palette: [primary, accent, success, warning, '#EC4899', '#8B5CF6'],
    };
  }

  protected firstUpdated(): void {
    if (typeof window === 'undefined') return;
    ensureEChartsRegistered();
    this.mountChart();
    this.observeThemeChanges();
  }

  protected updated(): void {
    this.scheduleRender();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    for (const obs of this.themeObservers) obs.disconnect();
    this.themeObservers = [];
    this.chart?.dispose();
    this.chart = null;
  }

  private mountChart(): void {
    const el = this.renderRoot.querySelector('.mi-chart-canvas') as HTMLDivElement | null;
    if (!el) return;

    this.chart = echarts.init(el, undefined, { renderer: 'canvas' });
    this.chart.on('click', (params: ECElementEvent) => {
      this.dispatchEvent(
        new CustomEvent('mi-point-click', {
          detail: {
            name: params.name,
            seriesName: params.seriesName,
            value: params.value,
            dataIndex: params.dataIndex,
          },
          bubbles: true,
          composed: true,
        })
      );
    });

    this.resizeObserver = new ResizeObserver(() => {
      this.chart?.resize();
    });
    this.resizeObserver.observe(el);

    this.scheduleRender();
  }

  private observeThemeChanges(): void {
    const targets = new Set<Element>([document.documentElement]);
    let parent: Element | null = this.parentElement;
    while (parent && parent !== document.documentElement) {
      if (
        parent.hasAttribute('data-mi-preset') ||
        parent.hasAttribute('data-mi-mode') ||
        parent.hasAttribute('data-mi-theme')
      ) {
        targets.add(parent);
      }
      parent = parent.parentElement;
    }

    const attrFilter = ['class', 'data-mi-preset', 'data-mi-mode', 'data-mi-theme', 'style'];
    for (const target of targets) {
      const obs = new MutationObserver(() => this.scheduleRender());
      obs.observe(target, { attributes: true, attributeFilter: attrFilter });
      this.themeObservers.push(obs);
    }
  }

  protected scheduleRender(): void {
    if (!this.chart) return;
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    this.rafId = requestAnimationFrame(() => {
      this.rafId = null;
      if (!this.chart) return;
      const theme = this.resolveTheme();
      const option = this.buildOption(theme);
      this.chart.setOption(option, { notMerge: true });
      this.chart.resize();
    });
  }

  protected renderTooltipStyle(theme: MiChartTheme) {
    return {
      confine: true,
      backgroundColor: theme.isDark ? 'rgba(13, 21, 38, 0.94)' : 'rgba(255, 255, 255, 0.96)',
      borderColor: theme.border,
      borderWidth: 1,
      padding: [10, 14],
      textStyle: {
        color: theme.text,
        fontFamily: theme.fontSans,
        fontSize: 12,
      },
      extraCssText:
        'border-radius: 10px; backdrop-filter: blur(10px); box-shadow: 0 12px 28px rgba(2, 6, 23, 0.22);',
    };
  }

  override render() {
    const rawHeight = (this.height || '280px').trim();
    const safeHeight = /^(?:\d+(?:\.\d+)?(?:px|rem|em|%|vh|dvh)|auto)$/.test(rawHeight) ? rawHeight : '280px';
    return html`
      <div class="mi-chart-shell" part="base">
        ${this.chartTitle || this.subtitle
          ? html`
              <div class="mi-chart-header" part="header">
                <div>
                  ${this.chartTitle ? html`<h4 class="mi-chart-title">${this.chartTitle}</h4>` : null}
                  ${this.subtitle ? html`<p class="mi-chart-subtitle">${this.subtitle}</p>` : null}
                </div>
                <slot name="actions"></slot>
              </div>
            `
          : null}
        <div class="mi-chart-canvas" part="canvas" style="height: ${safeHeight};"></div>
      </div>
    `;
  }
}
