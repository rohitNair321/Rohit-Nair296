# Signature Charts (`@mimas-ui/charts` — 10 Apache ECharts Widgets)

Ten **Apache ECharts** (Apache 2.0 — zero commercial license traps!) Web Components that automatically react to **Mimas CSS tokens**, **preset color pills**, **Light ↔ Dark mode**, and **`ResizeObserver`** container widths across Angular, React, Vue, and vanilla HTML.

<script setup lang="ts">
import { ref } from 'vue';
import { SNIPPETS } from '../.vitepress/theme/snippets';

const barDataset = ref<'weekly' | 'quarterly'>('weekly');
const blockHeight = ref(7);
const blockGap = ref(3);
const lastBarClick = ref('Click any bar to inspect event payload');

const weeklyBars = [
  { label: 'Mon', value: 42 },
  { label: 'Tue', value: 68 },
  { label: 'Wed', value: 55 },
  { label: 'Thu', value: 91 },
  { label: 'Fri', value: 78 },
  { label: 'Sat', value: 64 },
  { label: 'Sun', value: 49 },
];

const quarterlyBars = [
  { label: 'Q1', value: 38 },
  { label: 'Q2', value: 61 },
  { label: 'Q3', value: 84 },
  { label: 'Q4', value: 96 },
];

const areaLabels = ['Sprint 0', 'Sprint 1A', 'Sprint 1B', 'Sprint 1C', 'Sprint 1D', 'Sprint 2'];
const areaSeries = [
  { name: 'UI Components', data: [1, 1, 7, 14, 17, 40] },
  { name: 'Framework Adapters', data: [2, 2, 2, 2, 2, 4] },
];
const areaStacked = ref(false);

const radialScore = ref(88);
const radialVariant = ref<'primary' | 'success' | 'warning' | 'danger' | 'info'>('primary');

const radarIndicators = [
  { name: 'TypeScript', max: 100 },
  { name: 'Design Systems', max: 100 },
  { name: 'Angular 19', max: 100 },
  { name: 'React / Vue', max: 100 },
  { name: 'Backend APIs', max: 100 },
  { name: 'A11y & Perf', max: 100 },
];

const radarSeries = [
  { name: 'Candidate Resume', values: [95, 92, 94, 88, 90, 91] },
  { name: 'Role Benchmark', values: [85, 80, 85, 82, 80, 85] },
];

const pieVariant = ref<'donut' | 'pie' | 'rose'>('donut');
const pieData = [
  { name: 'Angular 19', value: 38 },
  { name: 'React 19', value: 34 },
  { name: 'Vue 3', value: 18 },
  { name: 'Vanilla HTML', value: 10 },
];

const activityRings = [
  { label: 'Core Primitives', value: 94, max: 100 },
  { label: 'ECharts Suite', value: 100, max: 100 },
  { label: 'WCAG AA Audit', value: 98, max: 100 },
];

const showMa = ref(true);
const stockData = [
  { date: '12-01', open: 142, close: 150, low: 138, high: 153 },
  { date: '12-02', open: 150, close: 146, low: 143, high: 154 },
  { date: '12-03', open: 146, close: 158, low: 145, high: 161 },
  { date: '12-04', open: 158, close: 164, low: 155, high: 167 },
  { date: '12-05', open: 164, close: 159, low: 156, high: 168 },
  { date: '12-06', open: 159, close: 171, low: 158, high: 175 },
  { date: '12-07', open: 171, close: 168, low: 164, high: 176 },
  { date: '12-08', open: 168, close: 179, low: 166, high: 182 },
  { date: '12-09', open: 179, close: 185, low: 176, high: 189 },
  { date: '12-10', open: 185, close: 181, low: 177, high: 188 },
];

const lineSmooth = ref(true);
const lineLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const lineSeries = [
  { name: 'API Latency (ms)', data: [142, 128, 112, 96, 84, 72] },
  { name: 'Baseline', data: [150, 145, 138, 132, 125, 118], dashed: true },
];

const barStacked = ref(false);
const barHorizontal = ref(false);
const compareLabels = ['Q1', 'Q2', 'Q3', 'Q4'];
const compareSeries = [
  { name: 'Web App', data: [42, 64, 78, 95] },
  { name: 'Mobile App', data: [28, 41, 56, 72] },
];
</script>

## 1. Bar Blocks (`<mi-bar-blocks-chart>`)

<MiDemoCard title="Bar Blocks — Segmented Glowing Columns" show-controls>
<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:14px;width:100%;">
<mi-button size="sm" :variant="barDataset === 'weekly' ? 'primary' : 'secondary'" @mi-click="barDataset = 'weekly'">Weekly Runs</mi-button>
<mi-button size="sm" :variant="barDataset === 'quarterly' ? 'primary' : 'secondary'" @mi-click="barDataset = 'quarterly'">Quarterly Growth</mi-button>
<label style="font-size:12px;display:inline-flex;align-items:center;gap:6px;margin-left:auto;">Block Height: <strong>{{ blockHeight }}px</strong><input v-model.number="blockHeight" type="range" min="4" max="12" /></label>
<label style="font-size:12px;display:inline-flex;align-items:center;gap:6px;">Gap: <strong>{{ blockGap }}px</strong><input v-model.number="blockGap" type="range" min="2" max="7" /></label>
</div>
<mi-bar-blocks-chart
  chartTitle="Resume Analyses Completed"
  subtitle="Hover or click any segmented column"
  :data.prop="barDataset === 'weekly' ? weeklyBars : quarterlyBars"
  :blockHeight="blockHeight"
  :blockGap="blockGap"
  unit="k"
  height="280px"
  @mi-point-click="lastBarClick = `Clicked ${$event.detail.name}: ${$event.detail.value}k`"
/>
<div style="margin-top:10px;font-size:12px;color:var(--mi-text-muted);font-family:var(--mi-font-mono);width:100%;">{{ lastBarClick }}</div>
</MiDemoCard>

## 2. Pie, Donut & Nightingale Rose + Activity Rings

<MiDemoCard title="Pie / Donut / Rose & Concentric Activity Rings" show-controls>
<div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(min(290px, 100%), 1fr));gap:20px;width:100%;">
<div>
<div style="display:flex;gap:6px;margin-bottom:10px;">
<mi-button size="sm" :variant="pieVariant === 'donut' ? 'primary' : 'secondary'" @mi-click="pieVariant = 'donut'">Donut</mi-button>
<mi-button size="sm" :variant="pieVariant === 'pie' ? 'primary' : 'secondary'" @mi-click="pieVariant = 'pie'">Pie</mi-button>
<mi-button size="sm" :variant="pieVariant === 'rose' ? 'primary' : 'secondary'" @mi-click="pieVariant = 'rose'">Rose</mi-button>
</div>
<mi-pie-chart
  chartTitle="Framework Distribution"
  :variant="pieVariant"
  :data.prop="pieData"
  centerLabel="Share"
  unit="%"
  height="280px"
/>
</div>
<div>
<mi-activity-rings-chart
  chartTitle="Orbital Activity Rings"
  subtitle="Concentric multi-ring progress tracks"
  :rings.prop="activityRings"
  height="312px"
/>
</div>
</div>
</MiDemoCard>

## 3. Financial Stock Candlestick (`<mi-candlestick-chart>`)

OHLC Candlestick with bullish/bearish coloring, toggleable 5-period Moving Average (`MA5`), and interactive scroll/slider zoom.

<MiDemoCard title="Stock OHLC Candlestick + MA5 + DataZoom" show-controls>
<div style="display:flex;gap:8px;margin-bottom:10px;width:100%;">
<mi-button size="sm" :variant="showMa ? 'primary' : 'secondary'" @mi-click="showMa = !showMa">MA5 Trendline: {{ showMa ? 'ON' : 'OFF' }}</mi-button>
</div>
<mi-candlestick-chart
  chartTitle="MIMAS / USD — 10-Day OHLC"
  subtitle="Drag zoom slider or scroll wheel to inspect candles"
  :data.prop="stockData"
  :showMa="showMa"
  zoomable
  currency="$"
  height="320px"
/>
</MiDemoCard>

## 4. Multi-Line Benchmark & Grouped / Stacked / Horizontal Bar

<MiDemoCard title="Comparison Line Chart & Multi-Mode Bar Chart" show-controls>
<div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(min(295px, 100%), 1fr));gap:20px;width:100%;">
<div>
<div style="display:flex;gap:6px;margin-bottom:10px;">
<mi-button size="sm" :variant="lineSmooth ? 'primary' : 'secondary'" @mi-click="lineSmooth = !lineSmooth">{{ lineSmooth ? 'Smooth Curve' : 'Linear' }}</mi-button>
</div>
<mi-line-chart
  chartTitle="API Latency vs SLA Target"
  :labels.prop="lineLabels"
  :series.prop="lineSeries"
  :smooth="lineSmooth"
  :benchmark="95"
  benchmarkLabel="SLA"
  unit="ms"
  height="270px"
/>
</div>
<div>
<div style="display:flex;gap:6px;margin-bottom:10px;">
<mi-button size="sm" :variant="barStacked ? 'primary' : 'secondary'" @mi-click="barStacked = !barStacked">Stacked: {{ barStacked ? 'ON' : 'OFF' }}</mi-button>
<mi-button size="sm" :variant="barHorizontal ? 'primary' : 'secondary'" @mi-click="barHorizontal = !barHorizontal">{{ barHorizontal ? 'Horizontal' : 'Vertical' }}</mi-button>
</div>
<mi-bar-chart
  chartTitle="Channel Growth Comparison"
  :labels.prop="compareLabels"
  :series.prop="compareSeries"
  :stacked="barStacked"
  :horizontal="barHorizontal"
  unit="k"
  height="270px"
/>
</div>
</div>
</MiDemoCard>

## 5. Glow Area, Radial Score Ring, Skill Radar & Inline Sparklines

<MiDemoCard title="Glow Area Velocity Chart" show-controls>
<div style="display:flex;gap:10px;margin-bottom:12px;width:100%;">
<mi-button size="sm" :variant="!areaStacked ? 'primary' : 'secondary'" @mi-click="areaStacked = false">Overlay</mi-button>
<mi-button size="sm" :variant="areaStacked ? 'primary' : 'secondary'" @mi-click="areaStacked = true">Stacked</mi-button>
</div>
<mi-glow-area-chart
  chartTitle="Mimas UI Release Velocity"
  subtitle="Components & framework wrappers shipped per sprint"
  :labels.prop="areaLabels"
  :series.prop="areaSeries"
  :stacked="areaStacked"
  height="260px"
/>
</MiDemoCard>

<MiDemoCard title="Radial Score Ring & Skill Radar" show-controls>
<div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(min(280px, 100%), 1fr));gap:20px;align-items:start;width:100%;">
<div>
<mi-radial-score-chart
  chartTitle="ATS Match Readiness"
  subtitle="Drag slider to test animated sweep"
  :value="radialScore"
  label="Match Fit"
  :variant="radialVariant"
  height="245px"
/>
<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;margin-top:8px;">
<input v-model.number="radialScore" type="range" min="10" max="100" aria-label="Adjust ATS Match Readiness score" style="width:140px;" />
<mi-button size="sm" variant="soft" @mi-click="radialVariant = 'primary'">Primary</mi-button>
<mi-button size="sm" variant="soft" @mi-click="radialVariant = 'success'">Success</mi-button>
<mi-button size="sm" variant="soft" @mi-click="radialVariant = 'warning'">Warning</mi-button>
</div>
</div>
<div>
<mi-radar-chart
  chartTitle="Skill Gap Radar"
  subtitle="Candidate Resume vs Senior Role Target"
  :indicators.prop="radarIndicators"
  :series.prop="radarSeries"
  height="295px"
/>
</div>
</div>
</MiDemoCard>

<MiDemoCard title="Inline Sparklines (<mi-sparkline-chart>) — Built for KPIs & Table Cells" show-controls>
<div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(210px, 1fr));gap:14px;width:100%;">
<mi-card variant="default" padding="sm">
<div style="font-size:12px;color:var(--mi-text-muted);">Weekly Installs (+24%)</div>
<div style="font-size:20px;font-weight:700;margin:4px 0;">14,820</div>
<mi-sparkline-chart variant="area" :data.prop="[12, 18, 16, 24, 29, 34, 42]" autoTrendColor />
</mi-card>
<mi-card variant="default" padding="sm">
<div style="font-size:12px;color:var(--mi-text-muted);">Error Rate (-18%)</div>
<div style="font-size:20px;font-weight:700;margin:4px 0;">0.14%</div>
<mi-sparkline-chart variant="line" :data.prop="[42, 36, 39, 28, 22, 18, 12]" autoTrendColor />
</mi-card>
<mi-card variant="default" padding="sm">
<div style="font-size:12px;color:var(--mi-text-muted);">Daily Requests</div>
<div style="font-size:20px;font-weight:700;margin:4px 0;">89.4k</div>
<mi-sparkline-chart variant="bar" :data.prop="[22, 35, 28, 48, 44, 62, 58]" />
</mi-card>
</div>
</MiDemoCard>

## Try It Practically — Core Charts

<MiCodeShowcase component-name="Core Charts" :snippets="SNIPPETS.charts" />

## Try It Practically — Pie, Stock Candlestick, Activity Rings & Sparklines

<MiCodeShowcase component-name="Advanced Charts Suite" :snippets="SNIPPETS.chartsAdvanced" />
