<script setup lang="ts">
import { ref } from 'vue';
import {
  MiActivityRingsChart,
  MiAiComposer,
  MiAiEditor,
  MiAvatar,
  MiBannerAlert,
  MiBarBlocksChart,
  MiBarChart,
  MiBreadcrumb,
  MiButton,
  MiButtonGroup,
  MiCalendar,
  MiCandlestickChart,
  MiCard,
  MiCommandPalette,
  MiContextMenu,
  MiConversation,
  MiCopyButton,
  MiDatePicker,
  MiDialog,
  MiDiffViewer,
  MiDrawer,
  MiDropdownMenu,
  MiEmptyState,
  MiFileUpload,
  MiGlowAreaChart,
  MiHoverCard,
  MiIcon,
  MiIndicator,
  MiInput,
  MiKanban,
  MiKbd,
  MiLineChart,
  MiNavMenu,
  MiOtpInput,
  MiPagination,
  MiPasswordInput,
  MiPieChart,
  MiPopover,
  MiProgress,
  MiQrCode,
  MiQuestionCard,
  MiRadarChart,
  MiRadialScoreChart,
  MiSelect,
  MiSidebar,
  MiSignaturePad,
  MiSlider,
  MiSparklineChart,
  MiSplitPane,
  MiStatCard,
  MiStepper,
  MiSwitch,
  MiTable,
  MiTagInput,
  MiTaskList,
  MiTimeline,
  MiTimer,
  getMimasTheme,
  miAlert,
  miToast,
  type MiBarBlockDatum,
  type MiGlowAreaSeries,
  type MiRadarIndicator,
  type MiRadarSeries,
  type MiSelectOption,
  type MiTableColumn,
  type MimasPresetId,
} from '@mimas-ui/vue';

const theme = getMimasTheme();
const preset = ref<MimasPresetId>('mimas');
const isDark = ref(true);
const soundEnabled = ref(true);
const candidateName = ref('Rohit Nair');
const selectedRole = ref('fullstack');
const dialogOpen = ref(false);
const drawerOpen = ref(false);
const paletteOpen = ref(false);
const activeStep = ref(1);
const pagerPage = ref(1);
const atsScore = ref(88);
const password = ref('Mimas#2026');
const otp = ref('482910');
const skills = ref(['TypeScript', 'Vue 3', 'ECharts']);
const launchDate = ref('2026-12-23');

const presets: MimasPresetId[] = ['mimas', 'blue', 'cyan', 'earth', 'plum'];

const roleOptions: MiSelectOption[] = [
  { value: 'fullstack', label: 'Full-Stack Architect', description: 'Angular 19 · Node TS · Postgres', badge: '94% fit' },
  { value: 'frontend', label: 'Staff Frontend Engineer', description: 'Web Components · React · Vue', badge: '91% fit' },
  { value: 'ai', label: 'AI Product Engineer', description: 'LLM Streaming · Design Systems', badge: '89% fit' },
];

const barBlocksData: MiBarBlockDatum[] = [
  { label: 'Mon', value: 42 },
  { label: 'Tue', value: 68 },
  { label: 'Wed', value: 55 },
  { label: 'Thu', value: 91 },
  { label: 'Fri', value: 78 },
  { label: 'Sat', value: 64 },
];

const areaLabels = ['Sprint 0', 'Sprint 1A', 'Sprint 1B', 'Sprint 1C', 'Sprint 1D', 'Sprint 2'];
const areaSeries: MiGlowAreaSeries[] = [
  { name: 'Components', data: [1, 1, 7, 14, 17, 22] },
  { name: 'Framework Coverage', data: [2, 2, 2, 2, 2, 4] },
];

const radarIndicators: MiRadarIndicator[] = [
  { name: 'TypeScript', max: 100 },
  { name: 'Design Systems', max: 100 },
  { name: 'Angular', max: 100 },
  { name: 'React / Vue', max: 100 },
  { name: 'Backend APIs', max: 100 },
  { name: 'A11y & Perf', max: 100 },
];

const radarSeries: MiRadarSeries[] = [
  { name: 'Candidate', values: [95, 92, 94, 88, 90, 91] },
  { name: 'Role Target', values: [85, 80, 85, 82, 80, 85] },
];

const tableColumns: MiTableColumn[] = [
  { key: 'name', label: 'Component', pin: 'left', sortable: true },
  { key: 'tag', label: 'Selector', type: 'code' },
  { key: 'trend', label: '7d Trend', type: 'sparkline', sparklineAutoColor: true },
  { key: 'category', label: 'Category', sortable: true },
  { key: 'status', label: 'Status', type: 'badge', sortable: true },
  { key: 'bundleKb', label: 'Size', type: 'number', suffix: ' KB', align: 'right', sortable: true },
  { key: 'coverage', label: 'Parity', type: 'progress', align: 'right' },
];

const tableRows = [
  { id: '1', name: 'Bar Blocks Chart', tag: '<mi-bar-blocks-chart>', trend: [18, 24, 30, 38, 45], category: 'Charts', status: 'stable', bundleKb: 4.8, coverage: 100 },
  { id: '2', name: 'Glow Area Chart', tag: '<mi-glow-area-chart>', trend: [14, 19, 22, 29, 34], category: 'Charts', status: 'stable', bundleKb: 4.1, coverage: 100 },
  { id: '3', name: 'Radial Score Ring', tag: '<mi-radial-score-chart>', trend: [20, 26, 25, 31, 39], category: 'Charts', status: 'stable', bundleKb: 3.6, coverage: 100 },
  { id: '4', name: 'Skill Radar Chart', tag: '<mi-radar-chart>', trend: [12, 16, 21, 27, 33], category: 'Charts', status: 'stable', bundleKb: 4.2, coverage: 100 },
  { id: '5', name: 'Enterprise Data Table', tag: '<mi-table>', trend: [24, 34, 48, 62, 84], category: 'Data', status: 'stable', bundleKb: 8.2, coverage: 100 },
  { id: '6', name: 'Sound SweetAlert', tag: '<mi-alert>', trend: [28, 30, 29, 35, 41], category: 'Feedback', status: 'stable', bundleKb: 3.9, coverage: 100 },
  { id: '7', name: 'Searchable Select', tag: '<mi-select>', trend: [15, 21, 28, 34, 44], category: 'Forms', status: 'stable', bundleKb: 5.1, coverage: 100 },
];

function applyPreset(p: MimasPresetId) {
  preset.value = p;
  theme.setPreset(p);
}

function toggleMode() {
  isDark.value = !isDark.value;
  theme.setMode(isDark.value ? 'dark' : 'light');
}

async function triggerAlert() {
  const ok = await miAlert({
    variant: 'success',
    title: 'Vue 3 Parity Verified!',
    message: `Candidate ${candidateName.value} synced via @mimas-ui/vue v-model + ECharts.`,
    confirmText: 'Awesome',
    cancelText: 'Close',
    showCancel: true,
    sound: soundEnabled.value,
  });
  if (ok) {
    miToast.success('Vue 3 Confirmed', 'Action completed from @mimas-ui/vue sandbox!', {
      sound: soundEnabled.value,
    });
  }
}
</script>

<template>
  <main class="shell">
    <header class="topbar">
      <div>
        <h1>Mimas UI — Vue 3 Sandbox (68 Components · Phase M7)</h1>
        <p>Live verification of <code>@mimas-ui/vue</code> + <code>@mimas-ui/charts</code> + <code>&lt;mi-table&gt;</code></p>
      </div>
      <div class="controls">
        <button
          v-for="p in presets"
          :key="p"
          class="chip"
          :class="{ active: preset === p }"
          @click="applyPreset(p)"
        >
          {{ p }}
        </button>
        <MiButton size="sm" variant="secondary" @click="toggleMode">
          {{ isDark ? 'Light Mode' : 'Dark Mode' }}
        </MiButton>
      </div>
    </header>

    <section class="grid-2">
      <MiCard variant="glass">
        <template #header>Vue 3 <code>v-model</code> Forms &amp; Sound</template>
        <div class="stack">
          <MiInput v-model="candidateName" label="Candidate Name" clearable />
          <MiSelect v-model="selectedRole" :options="roleOptions" label="Target Role" searchable clearable />
          <MiPasswordInput v-model="password" label="Account Password" generatable />
          <MiOtpInput v-model="otp" label="2FA Verification OTP" :length="6" />
          <MiTagInput v-model="skills" label="Skills" :suggestions="['Angular', 'React', 'Node.js']" />
          <MiDatePicker v-model="launchDate" label="Target Launch Date" show-presets clearable />
          <MiCalendar v-model="launchDate" />
          <MiSlider v-model="atsScore" label="Live ATS Threshold" :min="20" :max="100" unit="%" />
          <MiFileUpload label="Upload Resume" accept=".pdf,.docx" :max-size-mb="5" />
          <MiButtonGroup attached>
            <MiButton size="sm" variant="secondary">Day</MiButton>
            <MiButton size="sm" variant="primary">Week</MiButton>
            <MiButton size="sm" variant="secondary">Month</MiButton>
          </MiButtonGroup>
          <MiSwitch v-model="soundEnabled" :sound="soundEnabled">Enable tactile Web Audio sound</MiSwitch>
          <div class="row">
            <MiButton :sound="soundEnabled" @click="triggerAlert">Run SweetAlert</MiButton>
            <MiButton variant="secondary" @click="dialogOpen = true">Open Dialog</MiButton>
            <MiButton variant="outline" @click="drawerOpen = true">Open Drawer</MiButton>
          </div>
          <MiBannerAlert variant="info" appearance="accent" title="Phase 2B Live" message="Drawer, Hover Card, Banner Alert, Pagination, Icons & Avatars active in Vue 3." dismissible />
          <div class="row" style="align-items:center;">
            <MiHoverCard placement="top">
              <MiAvatar name="Rohit Nair" size="sm" status="online" />
              <template #content><strong>Rohit Nair</strong> · Mimas UI Vue 3</template>
            </MiHoverCard>
            <MiIcon name="settings" :size="18" />
            <MiPagination v-model="pagerPage" :total="60" :page-size="10" />
          </div>
        </div>
      </MiCard>

      <MiCard variant="glass">
        <template #header>Orbital ATS Score Ring (Live Reactive)</template>
        <MiRadialScoreChart :value="atsScore" label="ATS Match" variant="primary" />
        <div class="slider-row">
          <label for="scoreRange">Adjust score: <strong>{{ atsScore }}%</strong></label>
          <input id="scoreRange" v-model.number="atsScore" type="range" min="10" max="100" />
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; align-items: center;">
          <MiPopover title="Quick Filter" width="260px" closable>
            <template #trigger>
              <MiButton size="sm" variant="secondary">Popover</MiButton>
            </template>
            <MiSelect label="Roles" multiple select-all :options="roleOptions" :values="['fullstack', 'frontend']" />
          </MiPopover>
          <MiDropdownMenu :items="[{ id: 'dup', label: 'Duplicate', shortcut: '⌘D' }, { id: 'sync', type: 'checkbox', label: 'Auto-sync', checked: true }]">
            <template #trigger>
              <MiButton size="sm" variant="outline">Menu ▾</MiButton>
            </template>
          </MiDropdownMenu>
          <MiContextMenu :items="[{ id: 'inspect', label: 'Inspect' }]">
            <MiButton size="sm" variant="ghost">Right-click target</MiButton>
          </MiContextMenu>
        </div>
        <div style="display: grid; gap: 10px; margin-top: 12px;">
          <MiNavMenu :sections="[{ id: 'dev', label: 'Developers', featured: [{ id: 'docs', label: 'Docs', description: 'Vue 3 API guides' }], gridTitle: 'Guides', gridItems: [{ id: 'fn', label: 'Functions' }, { id: 'db', label: 'Databases' }] }, { id: 'pricing', label: 'Pricing' }]">
            <template #brand><strong>Mimas</strong></template>
            <template #actions><MiButton size="sm" variant="secondary" @click="paletteOpen = true">⌘K</MiButton></template>
          </MiNavMenu>
          <MiBreadcrumb :items="[{ label: 'Mimas' }, { label: 'Vue 3' }, { label: 'Phase M2' }]" separator="chevron" />
          <MiStepper v-model:active="activeStep" :steps="[{ id: '1', label: 'Install' }, { id: '2', label: 'Compose' }, { id: '3', label: 'Ship' }]" clickable />
          <div style="display: flex; align-items: center; gap: 12px;">
            <MiProgress style="flex: 1;" label="Progress" :value="atsScore" show-value />
            <MiProgress variant="ring" :value="atsScore" show-value />
          </div>
          <MiCommandPalette v-model="paletteOpen" shortcut="none" :items="[{ id: 'new', label: 'New Workspace', group: 'Actions', shortcut: ['⌘', 'N'] }]" />
          <MiTaskList heading="Agent Tasks" :tasks="[{ id: '1', label: 'Parse tokens', status: 'completed' }, { id: '2', label: 'Build wrappers', status: 'active', progress: 75 }]" />
          <MiQuestionCard step-label="Step 1" question="Pick framework" :options="[{ id: 'vue', label: 'Vue 3' }, { id: 'ng', label: 'Angular 19' }]" />
          <MiConversation :messages="[{ id: '1', role: 'assistant', content: 'Phase M4 **AI Studio** ready in Vue 3.' }]" max-height="200px" />
          <MiAiComposer :models="[{ id: 'gemini', label: 'Gemini 3.5' }]" :slash-commands="[{ id: 'review', label: 'review', description: 'Run audit' }]" />
          <MiAiEditor label="AI Draft" model-value="<p>Select text to launch Ask AI.</p>" />
        </div>
      </MiCard>
    </section>

    <section class="grid-3">
      <MiCard>
        <MiBarBlocksChart
          chart-title="Bar Blocks (Evil Charts Style)"
          subtitle="Apache ECharts custom segmented blocks"
          :data="barBlocksData"
          unit="k"
        />
      </MiCard>
      <MiCard>
        <MiGlowAreaChart
          chart-title="Glow Area Velocity"
          subtitle="Mimas UI sprint growth"
          :labels="areaLabels"
          :series="areaSeries"
        />
      </MiCard>
      <MiCard>
        <MiRadarChart
          chart-title="Skill Radar Comparison"
          subtitle="Candidate vs Role Target"
          :indicators="radarIndicators"
          :series="radarSeries"
        />
      </MiCard>
      <MiCard>
        <MiPieChart chart-title="Framework Split" variant="donut" center-label="Share" unit="%" :data="[{ name: 'Angular', value: 40 }, { name: 'React', value: 35 }, { name: 'Vue 3', value: 25 }]" />
      </MiCard>
      <MiCard>
        <MiActivityRingsChart chart-title="Activity Rings" :rings="[{ label: 'Core', value: 94 }, { label: 'Charts', value: 100 }, { label: 'A11y', value: 98 }]" />
      </MiCard>
      <MiCard>
        <MiCandlestickChart chart-title="MIMAS / USD" show-ma :data="[{ date: 'Mon', open: 142, close: 151, low: 139, high: 154 }, { date: 'Tue', open: 151, close: 148, low: 145, high: 156 }, { date: 'Wed', open: 148, close: 162, low: 147, high: 165 }]" />
      </MiCard>
      <MiCard>
        <MiLineChart chart-title="Latency" :labels="['W1', 'W2', 'W3']" :series="[{ name: 'P95', data: [120, 94, 72] }]" :benchmark="90" unit="ms" />
      </MiCard>
      <MiCard>
        <MiBarChart chart-title="Growth" :labels="['Q1', 'Q2', 'Q3']" :series="[{ name: 'Web', data: [42, 68, 92] }]" stacked unit="k" />
      </MiCard>
      <MiCard>
        <MiSparklineChart :data="[12, 19, 16, 26, 32, 41]" auto-trend-color />
      </MiCard>
    </section>

    <section>
      <MiTable
        :columns="tableColumns"
        :rows="tableRows"
        selectable
        striped
        sticky-header
        max-height="300px"
        column-toggle
        exportable
        :page-size="5"
        @row-click="(d) => miToast.info('Row Clicked', String(d.row.name), { sound: soundEnabled })"
      />
    </section>

    <section class="grid-3">
      <MiCard>
        <MiQrCode value="https://mimasui.dev/vue" variant="rounded" :size="160" downloadable />
      </MiCard>
      <MiCard>
        <MiSignaturePad label="Vue Signature" :height="140" />
      </MiCard>
      <MiCard>
        <MiKanban :columns="[{ id: 'todo', title: 'To Do' }, { id: 'done', title: 'Done' }]" :cards="[{ id: 'v1', columnId: 'todo', title: 'Ship Phase M6' }]" />
      </MiCard>
    </section>

    <section class="stack">
      <div class="row">
        <MiCopyButton value="npm i @mimas-ui/vue" label="Copy CLI" />
        <MiKbd :keys="['⌘', 'K']" />
      </div>
      <MiStatCard label="ATS Readiness" value="92%" delta="+14%" trend="up" comparison="vs baseline" />
      <MiSplitPane height="260px">
        <template #start>
          <div style="padding: 12px;">
            <MiTimeline :items="[{ id: '1', title: 'Week 1', status: 'completed' }, { id: '2', title: 'Week 2', status: 'active' }]" compact />
          </div>
        </template>
        <template #end>
          <div style="padding: 12px;">
            <MiDiffViewer filename="resume.md" original="Old bullet" modified="Quantified bullet" max-height="180px" />
          </div>
        </template>
      </MiSplitPane>
      <MiEmptyState icon="sparkles" size="sm" title="No saved plans" description="Create your first plan." />
      <div class="row" style="align-items: center;">
        <MiTimer variant="pill" tone="success" :duration="3589" show-reset />
        <MiIndicator :count="4" variant="danger" pulse>
          <MiButton variant="ghost" size="sm" icon-only pill aria-label="Notifications">
            <MiIcon name="bell" :size="18" />
          </MiButton>
        </MiIndicator>
      </div>
      <MiSidebar
        brand-name="PrepAI"
        height="220px"
        active-id="mock"
        :sections="[{ title: 'Nav', items: [{ id: 'home', label: 'Analysis', icon: 'home' }, { id: 'mock', label: 'Mock', icon: 'flame', badge: 'Live', badgeVariant: 'success' }] }]"
      />
      <MiPagination v-model="pagerPage" shape="circle" scrollable :show-arrows="false" :show-edges="false" info-format="page" info-position="end" :siblings="7" :total="14" :page-size="1" />
      <MiProgress :value="60" tone="success" size="xs" flush />
    </section>

    <MiDrawer v-model="drawerOpen" side="right" title="Vue 3 Slide-Over Drawer">
      <p>Controlled via <code>v-model="drawerOpen"</code> from <code>@mimas-ui/vue</code>.</p>
      <template #footer>
        <MiButton variant="cancel" @click="drawerOpen = false">Close</MiButton>
      </template>
    </MiDrawer>

    <MiDialog v-model="dialogOpen" title="Vue 3 Modal Dialog">
      <p>Controlled seamlessly via <code>v-model="dialogOpen"</code> from <code>@mimas-ui/vue</code>.</p>
      <template #footer>
        <MiButton variant="secondary" @click="dialogOpen = false">Close</MiButton>
      </template>
    </MiDialog>
  </main>
</template>

<style scoped>
.shell {
  max-width: 1200px;
  margin: 0 auto;
  padding: 28px 20px 64px;
  display: grid;
  gap: 20px;
}
.topbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}
.topbar h1 {
  margin: 0;
  font-size: 1.5rem;
}
.topbar p {
  margin: 4px 0 0;
  color: var(--mi-text-muted);
  font-size: 0.9rem;
}
.controls {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}
.chip {
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid var(--mi-border);
  background: var(--mi-surface);
  color: var(--mi-text);
  text-transform: capitalize;
  cursor: pointer;
  font-size: 0.8rem;
}
.chip.active {
  border-color: var(--mi-primary);
  background: color-mix(in srgb, var(--mi-primary) 16%, transparent);
  color: var(--mi-primary-text, var(--mi-primary));
  font-weight: 600;
}
.grid-2 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 16px;
}
.grid-3 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(310px, 1fr));
  gap: 16px;
}
.stack {
  display: grid;
  gap: 14px;
}
.row {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
.slider-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 8px;
  font-size: 0.85rem;
  color: var(--mi-text-muted);
}
</style>
