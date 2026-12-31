<script setup lang="ts">
import { ref } from 'vue';
import {
  miToast,
  type MiSelectOption,
  type MiTimelineItem,
  type MiTimelineItemClickDetail,
} from '@mimas-ui/elements';
import { SNIPPETS } from '../.vitepress/theme/snippets';

const statsLoading = ref(false);
const splitPos = ref(42);
const emptyVariant = ref<'inbox' | 'search' | 'error'>('inbox');
const selectedSkills = ref<string[]>(['angular-19', 'lit']);
const skillOptions = ref<MiSelectOption[]>([
  { value: 'angular-19', label: 'Angular 19', description: 'Signals & Standalone', badge: 'Core' },
  { value: 'lit', label: 'Lit Web Components', description: 'Shadow DOM + CSS Layers', badge: 'Core' },
  { value: 'react-19', label: 'React 19', description: 'Typed forwardRef wrappers' },
  { value: 'vue-3', label: 'Vue 3', description: 'v-model & SFC ergonomics' },
]);

const roadmapItems: MiTimelineItem[] = [
  {
    id: 'w1',
    title: 'Week 1 — ATS Resume Audit & Core Fixes',
    description: 'Quantified impact metrics, keyword gap remediation, and high-contrast formatting.',
    timestamp: 'Completed',
    status: 'completed',
    badge: '100%',
  },
  {
    id: 'w2',
    title: 'Week 2 — System Design & Angular Architecture',
    description: 'Shadow DOM token boundaries, OnPush Signals, and tree-shaking benchmarks.',
    timestamp: 'In Progress',
    status: 'active',
    badge: 'Active',
  },
  {
    id: 'w3',
    title: 'Week 3 — Live Mock Coding & Behavioral Drills',
    description: 'Timed TypeScript algorithms with AI rubric feedback and STAR story refinement.',
    timestamp: 'Up Next',
    status: 'pending',
  },
  {
    id: 'w4',
    title: 'Week 4 — Final Readiness & Offer Strategy',
    description: 'End-to-end simulation score target >= 88% across all 3 pillars.',
    timestamp: 'Scheduled',
    status: 'pending',
  },
];

const resumeBefore = `• Worked on frontend components for the dashboard app
• Fixed some CSS bugs on mobile devices
• Helped improve API loading performance
• Wrote unit tests for forms`;

const resumeAfter = `• Architected a 65-component cross-framework UI library (Lit + Angular 19 + React 19 + Vue 3) with zero !important overrides
• Eliminated mobile & tablet layout overflow across 360px Android, 390px iOS, and 768px iPad via container queries & fixed floating engines
• Reduced single-component gzip bundle footprint by 98% (905 kB → 9.1 kB) with lazy custom-element registration and tree-shaking
• Automated Playwright + axe-core WCAG 2.2 AA multi-device regression suites in GitHub Actions CI`;

function onTimelineClick(e: CustomEvent<MiTimelineItemClickDetail>): void {
  miToast.info(e.detail.item.title, e.detail.item.description ?? 'Selected milestone', { duration: 2200 });
}

function onSkillCreate(e: CustomEvent<{ value: string; label: string; option: MiSelectOption }>): void {
  if (!skillOptions.value.some((o) => o.value === e.detail.value)) {
    skillOptions.value = [...skillOptions.value, e.detail.option];
  }
  miToast.success('Option Created', `Added "${e.detail.label}" to skills list.`, { duration: 2200 });
}
</script>

# SaaS & AI Blocks (KPI, Split Pane, Diff Viewer, Timeline, Empty State, Copy & Kbd)

Seven high-reuse primitives built for modern dashboards, developer tools, and AI workspaces — plus **Async & Creatable** `<mi-select>` support. All components automatically adapt from desktop to tablet (`768px`) and mobile (`360px` Android / `390px` iOS) with zero horizontal overflow.

## 1. KPI Stat Cards, Copy Button & Keyboard Shortcuts

Composes `<mi-stat-card>` with `<mi-sparkline-chart>`, `<mi-progress>`, `<mi-badge>`, `<mi-copy-button>`, and `<mi-kbd>`.

<MiDemoCard title="KPI Metrics + Quick Copy Bar" show-controls>
<div style="display: grid; gap: 16px; width: 100%; min-width: 0;">
  <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px;">
    <div style="display: inline-flex; flex-wrap: wrap; align-items: center; gap: 8px;">
      <code style="padding: 5px 10px; border-radius: 8px; border: 1px solid var(--mi-border); background: var(--mi-surface); font-size: 0.8rem;">npm install @mimas-ui/angular @mimas-ui/tokens</code>
      <mi-copy-button value="npm install @mimas-ui/angular @mimas-ui/tokens" label="Copy" copied-label="Copied" sound />
      <mi-kbd :keys.prop="['⌘', 'K']" />
      <mi-kbd :keys.prop="['Ctrl', 'Shift', 'P']" separator="+" variant="subtle" size="sm" />
    </div>
    <mi-button size="sm" variant="secondary" @mi-click="statsLoading = !statsLoading">
      {{ statsLoading ? 'Show Values' : 'Preview Loading' }}
    </mi-button>
  </div>
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr)); gap: 14px; width: 100%;">
    <mi-stat-card label="ATS Readiness Score" value="92%" delta="+14.2%" trend="up" comparison="vs baseline resume" variant="elevated" :loading="statsLoading">
      <mi-badge slot="icon" variant="success" size="sm">Ready</mi-badge>
      <mi-sparkline-chart slot="chart" variant="area" :data.prop="[62, 68, 71, 79, 85, 92]" autoTrendColor height="52px" />
    </mi-stat-card>
    <mi-stat-card label="Single-Component Bundle" value="9.1 kB" delta="-98%" trend="up" comparison="gzipped with 0B ECharts" variant="elevated" :loading="statsLoading">
      <mi-badge slot="icon" variant="primary" size="sm">Tree-Shaken</mi-badge>
      <mi-progress slot="chart" :value="94" tone="primary" size="sm" />
    </mi-stat-card>
    <mi-stat-card label="WCAG 2.2 AA Violations" value="0" delta="Verified" trend="neutral" comparison="Desktop · Tablet · iOS · Android" variant="glass" :loading="statsLoading">
      <mi-badge slot="icon" variant="info" size="sm">axe-core</mi-badge>
      <mi-sparkline-chart slot="chart" variant="bar" :data.prop="[12, 6, 3, 1, 0, 0]" height="52px" />
    </mi-stat-card>
  </div>
</div>
</MiDemoCard>

## 2. AI Split Workbench — Resizable Split Pane + Timeline + Diff Viewer

Drag the center handle (or focus it and use `ArrowLeft`/`ArrowRight`, `Home`/`End`, or double-click to reset to `50%`). Below `640px` container width, `<mi-split-pane>` stacks vertically and `<mi-diff-viewer>` switches automatically from `split` to `unified`.

<MiDemoCard title="Resizable Split Pane (4-Week Timeline + Before/After AI Resume Diff)" show-controls>
<div style="display: grid; gap: 10px; width: 100%; min-width: 0;">
  <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; font-size: 0.8rem; color: var(--mi-text-muted);">
    <span>Split position: <strong>{{ splitPos }}%</strong></span>
    <span>Tip: Double-click divider to reset to 50%</span>
  </div>
  <mi-split-pane
    :position="splitPos"
    height="440px"
    @mi-resize="(e: CustomEvent<{ position: number }>) => (splitPos = e.detail.position)"
  >
    <div slot="start" style="padding: 16px;">
      <div style="font-weight: 700; font-size: 0.9rem; margin-bottom: 12px;">4-Week Prep Roadmap</div>
      <mi-timeline :items.prop="roadmapItems" clickable compact @mi-item-click="onTimelineClick" />
    </div>
    <div slot="end" style="padding: 16px;">
      <mi-diff-viewer
        filename="resume-experience.md"
        original-label="Original Draft"
        modified-label="AI Quantified Rewrite"
        :original="resumeBefore"
        :modified="resumeAfter"
        max-height="320px"
      />
    </div>
  </mi-split-pane>
</div>
</MiDemoCard>

## 3. Creatable Combobox (`<mi-select creatable>`) & Empty States (`<mi-empty-state>`)

Type a brand-new skill like `"GraphQL"` inside the selector below to create & select it inline, or preview empty-state variants.

<MiDemoCard title="Creatable Multi-Select + Structured Empty State" show-controls>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: 18px; width: 100%; align-items: start;">
  <div style="display: grid; gap: 10px;">
    <mi-select
      label="Target Tech Stack (Creatable)"
      placeholder="Search or create a skill..."
      multiple
      searchable
      creatable
      clearable
      :options.prop="skillOptions"
      :values.prop="selectedSkills"
      @mi-values-change="(e: CustomEvent<{ values: string[] }>) => (selectedSkills = e.detail.values)"
      @mi-create="onSkillCreate"
    />
    <div style="font-size: 0.78rem; color: var(--mi-text-muted);">
      Selected: <code>{{ selectedSkills.join(', ') || 'none' }}</code>
    </div>
  </div>
  <div style="display: grid; gap: 10px;">
    <div style="display: flex; gap: 6px; flex-wrap: wrap;">
      <mi-button size="sm" :variant="emptyVariant === 'inbox' ? 'primary' : 'secondary'" @mi-click="emptyVariant = 'inbox'">Inbox</mi-button>
      <mi-button size="sm" :variant="emptyVariant === 'search' ? 'primary' : 'secondary'" @mi-click="emptyVariant = 'search'">No Results</mi-button>
      <mi-button size="sm" :variant="emptyVariant === 'error' ? 'primary' : 'secondary'" @mi-click="emptyVariant = 'error'">Error Retry</mi-button>
    </div>
    <mi-empty-state
      :icon="emptyVariant"
      size="sm"
      variant="dashed"
      :title="emptyVariant === 'error' ? 'Could not sync analyses' : emptyVariant === 'search' ? 'No matching roles found' : 'No resumes uploaded yet'"
      :description="emptyVariant === 'error' ? 'Check your connection and retry the request.' : emptyVariant === 'search' ? 'Try clearing filters or creating a custom skill tag.' : 'Upload your PDF resume to unlock ATS match scoring and a 4-week study plan.'"
    >
      <mi-button slot="actions" size="sm" variant="primary" @mi-click="miToast.success('Action triggered', 'CTA button clicked cleanly!')">
        {{ emptyVariant === 'error' ? 'Retry Sync' : emptyVariant === 'search' ? 'Clear Filters' : 'Upload Resume' }}
      </mi-button>
    </mi-empty-state>
  </div>
</div>
</MiDemoCard>

## Try It Practically

<MiCodeShowcase component-name="SaaS & AI Blocks" :snippets="SNIPPETS.saasAiBlocks" />

## API Reference

| Component | Key Props | Events / Slots |
|---|---|---|
| `<mi-kbd>` | `keys` (`string[]` or `"⌘,K"`), `size` (`sm\|md\|lg`), `variant` (`default\|subtle\|outline`), `separator` | default slot |
| `<mi-copy-button>` | `value`, `label`, `copied-label`, `variant` (`ghost\|outline\|soft\|primary`), `size` (`sm\|md`), `timeout`, `sound`, `disabled` | `mi-copy` (`{ value, success }`) |
| `<mi-empty-state>` | `title`, `description`, `icon` (`inbox\|search\|error\|sparkles\|folder\|lock\|none`), `size` (`sm\|md\|lg`), `variant` (`plain\|card\|dashed`) | slots: `icon`, default, `actions` |
| `<mi-stat-card>` | `label`, `value`, `delta`, `trend` (`up\|down\|neutral`), `comparison`, `variant` (`default\|elevated\|glass`), `loading` | slots: `icon`, `chart`, `footer` |
| `<mi-timeline>` | `items` (`MiTimelineItem[]`), `align` (`left\|alternate`), `compact`, `clickable` | `mi-item-click` (`{ item, index }`), slots: `item-<id>` |
| `<mi-split-pane>` | `orientation` (`horizontal\|vertical`), `position` (`10–90`), `min`, `max`, `height`, `stack-on-mobile` (default `true`), `disabled`, `label` | `mi-resize` (`{ position }`), Angular `(positionChange)`, Vue `v-model`, slots: `start`, `end` |
| `<mi-diff-viewer>` | `original`, `modified`, `filename`, `original-label`, `modified-label`, `mode` (`split\|unified`), `show-line-numbers`, `show-stats`, `copyable`, `max-height` | `mi-mode-change` (`{ mode }`) |
| `<mi-select>` *(Upgrade)* | Added `creatable`, `loading`, `create-label`, `loading-text` | Added `mi-search` (`{ query }`), `mi-create` (`{ value, label, option }`) |
