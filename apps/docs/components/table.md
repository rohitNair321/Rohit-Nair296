# Enterprise Data Table / Grid (`<mi-table>`)

Zero-override Enterprise Data Grid supporting **Client & Server Pagination**, **Frozen Sticky Headers**, **Pinned Left & Right Horizontal Scrolling Columns**, **Inline Sparkline Graph Cells**, **Expandable Hierarchy / Tree Rows**, **Dynamic Column Visibility**, **1-Click CSV Export**, and **CSS Container Query Mobile Card Collapse**.

<script setup lang="ts">
import { ref } from 'vue';
import { SNIPPETS } from '../.vitepress/theme/snippets';

const columns = [
  { key: 'name', label: 'Component', sortable: true },
  { key: 'tag', label: 'Selector', type: 'code' },
  { key: 'category', label: 'Category', sortable: true },
  { key: 'trend', label: '7d Trend', type: 'sparkline', sparklineAutoColor: true },
  { key: 'status', label: 'Status', type: 'badge', sortable: true },
  { key: 'bundleKb', label: 'Bundle', type: 'number', suffix: ' KB', align: 'right', sortable: true },
  { key: 'parity', label: 'Parity', type: 'progress', align: 'right' },
];

const localRows = [
  { id: '1', name: 'Bar Blocks Chart', tag: '<mi-bar-blocks-chart>', category: 'Charts', trend: [18, 24, 22, 31, 39, 48], status: 'stable', bundleKb: 4.8, parity: 100 },
  { id: '2', name: 'Stock Candlestick', tag: '<mi-candlestick-chart>', category: 'Charts', trend: [40, 44, 41, 49, 55, 63], status: 'stable', bundleKb: 4.6, parity: 100 },
  { id: '3', name: 'Enterprise Data Table', tag: '<mi-table>', category: 'Data', trend: [30, 38, 45, 52, 68, 84], status: 'stable', bundleKb: 8.2, parity: 100 },
  { id: '4', name: 'Sound SweetAlert', tag: '<mi-alert>', category: 'Feedback', trend: [28, 30, 29, 35, 34, 41], status: 'stable', bundleKb: 3.9, parity: 100 },
  { id: '5', name: '4-Side Drawer', tag: '<mi-drawer>', category: 'Overlays', trend: [15, 22, 26, 31, 35, 42], status: 'stable', bundleKb: 3.8, parity: 100 },
  { id: '6', name: 'OTP & Password Input', tag: '<mi-otp-input>', category: 'Security', trend: [12, 16, 21, 28, 33, 45], status: 'stable', bundleKb: 4.1, parity: 100 },
  { id: '7', name: 'Legacy Deprecations', tag: '<old-grid>', category: 'Archive', trend: [64, 52, 41, 30, 18, 9], status: 'warning', bundleKb: 14.5, parity: 40 },
];

const striped = ref(true);
const compact = ref(false);
const loading = ref(false);
const serverMode = ref(false);
const serverRows = ref<Record<string, unknown>[]>(localRows);
const serverTotal = ref(localRows.length);
const statusNote = ref('Client mode active — try searching, toggling Columns, or clicking Export CSV.');
const selectedKeys = ref<string[]>(['1', '3']);

/* Playground 2: Frozen Header + Pinned Left & Right Horizontal Scroll */
const pinnedColumns = [
  { key: 'service', label: 'Service (Pinned Left)', pin: 'left', minWidth: '200px', sortable: true },
  { key: 'region', label: 'Region', minWidth: '140px', sortable: true },
  { key: 'requests', label: 'Requests / min', type: 'number', align: 'right', minWidth: '140px', sortable: true },
  { key: 'trend', label: 'Traffic Sparkline', type: 'sparkline', sparklineAutoColor: true, minWidth: '165px' },
  { key: 'latency', label: 'P95 Latency', type: 'number', suffix: ' ms', align: 'right', minWidth: '130px', sortable: true },
  { key: 'uptime', label: 'Uptime', type: 'progress', minWidth: '160px' },
  { key: 'owner', label: 'Team', minWidth: '140px' },
  { key: 'status', label: 'Status (Pinned Right)', pin: 'right', type: 'badge', minWidth: '145px' },
];

const pinnedRows = [
  { id: 's1', service: 'Auth Gateway', region: 'us-east-1', requests: 14820, trend: [82, 88, 91, 95, 102, 118], latency: 24, uptime: 100, owner: 'Security', status: 'stable' },
  { id: 's2', service: 'Resume Parser AI', region: 'ap-south-1', requests: 9410, trend: [40, 52, 48, 66, 74, 89], latency: 142, uptime: 99, owner: 'AI Core', status: 'stable' },
  { id: 's3', service: 'Realtime Telemetry', region: 'eu-west-1', requests: 22150, trend: [110, 125, 119, 134, 148, 162], latency: 19, uptime: 100, owner: 'Platform', status: 'stable' },
  { id: 's4', service: 'Billing Webhooks', region: 'us-west-2', requests: 3120, trend: [38, 35, 31, 28, 24, 19], latency: 86, uptime: 98, owner: 'Payments', status: 'warning' },
  { id: 's5', service: 'PDF Export Worker', region: 'ap-south-1', requests: 6540, trend: [24, 29, 33, 40, 44, 51], latency: 210, uptime: 99, owner: 'Docs', status: 'stable' },
  { id: 's6', service: 'Search Indexer', region: 'eu-central-1', requests: 11290, trend: [55, 62, 60, 71, 78, 86], latency: 31, uptime: 100, owner: 'Discovery', status: 'stable' },
  { id: 's7', service: 'Notification Hub', region: 'us-east-1', requests: 18400, trend: [70, 74, 81, 88, 94, 108], latency: 28, uptime: 100, owner: 'Growth', status: 'stable' },
];

/* Playground 3: Expandable Hierarchy / Tree Table */
const treeColumns = [
  { key: 'name', label: 'Package / Module Hierarchy', sortable: true },
  { key: 'kind', label: 'Type', type: 'code' },
  { key: 'trend', label: 'Adoption Trend', type: 'sparkline', sparklineAutoColor: true },
  { key: 'status', label: 'Release', type: 'badge' },
  { key: 'sizeKb', label: 'Gzip', type: 'number', suffix: ' KB', align: 'right' },
];

const treeRows = [
  {
    id: 'mimas-root',
    name: 'Mimas UI Ecosystem (v0.2.0)',
    kind: 'monorepo',
    trend: [10, 24, 42, 68, 85, 100],
    status: 'stable',
    sizeKb: 169.8,
    children: [
      {
        id: 'pkg-elements',
        name: '@mimas-ui/elements',
        kind: '30 components',
        trend: [12, 18, 24, 30, 34, 40],
        status: 'stable',
        sizeKb: 86.3,
        children: [
          { id: 'el-table', name: '<mi-table> Enterprise Grid', kind: 'data', trend: [20, 32, 48, 64, 82, 98], status: 'stable', sizeKb: 8.2 },
          { id: 'el-drawer', name: '<mi-drawer> 4-Side Sheet', kind: 'overlay', trend: [14, 19, 25, 31, 39, 44], status: 'stable', sizeKb: 3.8 },
        ],
      },
      {
        id: 'pkg-charts',
        name: '@mimas-ui/charts',
        kind: '10 ECharts',
        trend: [8, 16, 28, 46, 72, 95],
        status: 'stable',
        sizeKb: 28.4,
        children: [
          { id: 'ch-blocks', name: '<mi-bar-blocks-chart>', kind: 'custom', trend: [22, 34, 41, 56, 71, 88], status: 'stable', sizeKb: 4.8 },
          { id: 'ch-candle', name: '<mi-candlestick-chart>', kind: 'financial', trend: [16, 22, 29, 38, 47, 59], status: 'stable', sizeKb: 4.6 },
        ],
      },
      {
        id: 'pkg-adapters',
        name: 'Framework Adapters',
        kind: 'Angular · React · Vue',
        trend: [18, 30, 44, 62, 80, 100],
        status: 'stable',
        sizeKb: 52.5,
      },
    ],
  },
];

async function fetchServerPage(q: { page: number; pageSize: number; search: string; sortBy: string; sortDir: string }) {
  loading.value = true;
  try {
    const params = new URLSearchParams({
      page: String(q.page),
      limit: String(q.pageSize),
      search: q.search || '',
      sortBy: q.sortBy || 'name',
      sortDir: q.sortDir || 'asc',
    });
    const res = await fetch(`http://localhost:3000/api/v1/demo/table?${params}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const payload = await res.json();
    serverRows.value = (payload.data?.rows ?? []).map((r: Record<string, unknown>, idx: number) => ({
      id: r.id ?? String(idx),
      trend: [18, 24, 29, 34, 41, 48],
      parity: r.status === 'stable' ? 100 : 40,
      ...r,
    }));
    serverTotal.value = payload.data?.pagination?.total ?? serverRows.value.length;
    statusNote.value = `Live TS Server connected — page ${q.page}, ${serverTotal.value} records matched.`;
  } catch {
    serverMode.value = false;
    serverRows.value = localRows;
    statusNote.value = 'Local TS Server (localhost:3000) not running — switched back to instant Client mode.';
  } finally {
    loading.value = false;
  }
}

function toggleServerMode() {
  serverMode.value = !serverMode.value;
  if (serverMode.value) {
    void fetchServerPage({ page: 1, pageSize: 5, search: '', sortBy: 'name', sortDir: 'asc' });
  } else {
    serverRows.value = localRows;
    statusNote.value = 'Client mode active — instant local search, sort & pagination.';
  }
}
</script>

## 1. Interactive Data Grid (Inline Sparklines · Column Picker · CSV Export · Live Server Mode)

<MiDemoCard title="Search, Sort, Row Selection, Dynamic Columns & CSV Export" show-controls>
<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:14px;width:100%;">
<mi-button size="sm" :variant="striped ? 'primary' : 'secondary'" @mi-click="striped = !striped">Striped: {{ striped ? 'ON' : 'OFF' }}</mi-button>
<mi-button size="sm" :variant="compact ? 'primary' : 'secondary'" @mi-click="compact = !compact">Compact: {{ compact ? 'ON' : 'OFF' }}</mi-button>
<mi-button size="sm" :variant="loading ? 'primary' : 'secondary'" @mi-click="loading = !loading">Loading Skeleton</mi-button>
<mi-button size="sm" :variant="serverMode ? 'primary' : 'outline'" @mi-click="toggleServerMode">{{ serverMode ? 'Connected: TS Server' : 'Try Live TS Server API' }}</mi-button>
</div>
<mi-table
  :columns.prop="columns"
  :rows.prop="serverMode ? serverRows : localRows"
  :selectedKeys.prop="selectedKeys"
  :mode="serverMode ? 'server' : 'client'"
  :total="serverMode ? serverTotal : localRows.length"
  :pageSize="5"
  :striped="striped"
  :compact="compact"
  :loading="loading"
  selectable
  column-toggle
  exportable
  @mi-selection-change="selectedKeys = $event.detail.selectedKeys"
  @mi-query-change="serverMode && fetchServerPage($event.detail)"
  @mi-row-click="statusNote = `Row clicked: ${$event.detail.row.name} (${$event.detail.row.tag})`"
/>
<div style="margin-top:10px;font-size:12px;color:var(--mi-text-muted);font-family:var(--mi-font-mono);width:100%;">{{ statusNote }} · Selected: [{{ selectedKeys.join(', ') }}]</div>
</MiDemoCard>

## 2. Frozen Header + Pinned Left & Right Horizontal Scrolling Table

Scroll horizontally AND vertically inside the box below — notice **Service** stays frozen on the left, **Status** stays frozen on the right, and the **Header** stays locked at the top!

<MiDemoCard title="Sticky Header + Left/Right Frozen Columns + Inline Sparklines" show-controls>
<mi-table
  :columns.prop="pinnedColumns"
  :rows.prop="pinnedRows"
  sticky-header
  max-height="290px"
  responsive="scroll"
  :paginated="false"
  column-toggle
  exportable
  striped
/>
</MiDemoCard>

## 3. Expandable Hierarchy / Tree Table (`childrenKey="children"`)

Click the chevron arrows to expand or collapse nested tree rows — try typing `"candle"` or `"drawer"` in the search bar to see matching subtrees auto-expand!

<MiDemoCard title="Nested Tree Hierarchy Grid with Inline Sparklines" show-controls>
<mi-table
  :columns.prop="treeColumns"
  :rows.prop="treeRows"
  children-key="children"
  default-expand-all
  :paginated="false"
  exportable
  striped
/>
</MiDemoCard>

## Try It Practically — Standard Data Grid

<MiCodeShowcase component-name="Data Table (<mi-table>)" :snippets="SNIPPETS.table" />

## Try It Practically — Frozen Header, Pinned Columns, Sparklines & Tree Hierarchy

<MiCodeShowcase component-name="Enterprise Data Grid" :snippets="SNIPPETS.tableEnterprise" />

## API Reference

| Prop / Column Option | Type | Default | Description |
|---|---|---|---|
| `sticky-header` / `stickyHeader` | `boolean` | `false` | Locks `<thead>` at the top while vertically scrolling |
| `max-height` / `maxHeight` | `string` | `''` | Sets scroll container height (e.g. `'340px'`) |
| `col.pin` | `'left' \| 'right'` | `undefined` | Freezes column to left or right edge during horizontal scroll |
| `col.type` | `'text' \| 'number' \| 'code' \| 'badge' \| 'progress' \| 'sparkline'` | `'text'` | Built-in cell renderer (`sparkline` expects `number[]`) |
| `children-key` / `childrenKey` | `string` | `''` | Enables expandable hierarchy tree rows using nested array key |
| `default-expand-all` | `boolean` | `false` | Expands all tree nodes on initial render |
| `column-toggle` / `columnToggle` | `boolean` | `false` | Shows dynamic **Columns** visibility checkbox menu in toolbar |
| `exportable` | `boolean` | `false` | Adds 1-click RFC-4180 **Export CSV** button to toolbar |
| `responsive` | `'stack' \| 'scroll'` | `'stack'` | `'stack'` collapses into mobile cards `<560px`; `'scroll'` enables pinned horizontal scroll |
