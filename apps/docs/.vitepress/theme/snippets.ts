export interface ComponentSnippetSet {
  angularHtml: string;
  angularTs: string;
  angularCss: string;
  reactTsx: string;
  reactCss: string;
  vueSfc: string;
}

export const HOME_QUICKSTART_CODE: Record<'angular' | 'react' | 'vue', string> = {
  angular: `import { MiButton, MiBarBlocksChart, miToast } from '@mimas-ui/angular';

@Component({
  standalone: true,
  imports: [MiButton, MiBarBlocksChart],
  template: \`
    <mi-bar-blocks-chart [data]="metrics" unit="k" />
    <mi-button variant="primary" sound (miClick)="notify()">Launch</mi-button>
  \`
})
export class OrbitWidget {
  notify = () => miToast.success('Launched', 'Running in Angular 19', { sound: true });
}`,
  react: `import { MiButton, MiBarBlocksChart, miToast } from '@mimas-ui/react';

export function OrbitWidget({ metrics }) {
  return (
    <>
      <MiBarBlocksChart data={metrics} unit="k" />
      <MiButton variant="primary" sound onClick={() => miToast.success('Launched', 'Running in React 19', { sound: true })}>
        Launch
      </MiButton>
    </>
  );
}`,
  vue: `<script setup lang="ts">
import { MiButton, MiBarBlocksChart, miToast } from '@mimas-ui/vue';
const notify = () => miToast.success('Launched', 'Running in Vue 3', { sound: true });
</script>

<template>
  <MiBarBlocksChart :data="metrics" unit="k" />
  <MiButton variant="primary" sound @click="notify">Launch</MiButton>
</template>`,
};

export const SNIPPETS = {
  dialog: {
    angularHtml: `<mi-button variant="primary" (miClick)="open.set(true)">Open Dialog</mi-button>

<mi-dialog
  [open]="open()"
  size="md"
  title="Deploy Release v0.1.0"
  description="Review build checks before publishing to npm."
  (miClose)="open.set(false)"
>
  <p>All 17 Mimas UI components compiled cleanly for Angular and React.</p>
  <div slot="footer">
    <mi-button variant="secondary" (miClick)="open.set(false)">Cancel</mi-button>
    <mi-button variant="primary" (miClick)="confirm()">Publish</mi-button>
  </div>
</mi-dialog>`,
    angularTs: `import { Component, signal } from '@angular/core';
import { MiButton, MiDialog } from '@mimas-ui/angular';

@Component({
  selector: 'app-release-dialog',
  standalone: true,
  imports: [MiButton, MiDialog],
  templateUrl: './release-dialog.component.html',
  styleUrl: './release-dialog.component.css',
})
export class ReleaseDialogComponent {
  readonly open = signal(false);

  confirm(): void {
    this.open.set(false);
  }
}`,
    angularCss: `/* Override z-index or panel radius with zero !important */
:root {
  --mi-z-dialog: 1500;
}
mi-dialog::part(base) {
  border-radius: 16px;
}`,
    reactTsx: `import { useState } from 'react';
import { MiButton, MiDialog } from '@mimas-ui/react';

export function ReleaseDialog() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <MiButton variant="primary" onClick={() => setOpen(true)}>Open Dialog</MiButton>
      <MiDialog
        open={open}
        size="md"
        title="Deploy Release v0.1.0"
        description="Review build checks before publishing to npm."
        onClose={() => setOpen(false)}
      >
        <p>All 17 Mimas UI components compiled cleanly for Angular and React.</p>
        <div slot="footer">
          <MiButton variant="secondary" onClick={() => setOpen(false)}>Cancel</MiButton>
          <MiButton variant="primary" onClick={() => setOpen(false)}>Publish</MiButton>
        </div>
      </MiDialog>
    </>
  );
}`,
    reactCss: `:root {\n  --mi-z-dialog: 1500;\n}`,
    vueSfc: `<script setup lang="ts">
import { ref } from 'vue';
import { MiButton, MiDialog } from '@mimas-ui/vue';

const open = ref(false);
</script>

<template>
  <MiButton variant="primary" @click="open = true">Open Dialog</MiButton>
  <MiDialog v-model="open" title="Deploy Release">
    <p>Ready to launch into orbit.</p>
    <template #footer>
      <MiButton variant="primary" @click="open = false">Done</MiButton>
    </template>
  </MiDialog>
</template>`,
  },

  alert: {
    angularHtml: `<mi-button variant="danger" (miClick)="confirmDelete()">
  Delete Item (Sound Alert)
</mi-button>`,
    angularTs: `import { Component } from '@angular/core';
import { MiButton, miAlert } from '@mimas-ui/angular';

@Component({
  selector: 'app-delete-demo',
  standalone: true,
  imports: [MiButton],
  templateUrl: './delete-demo.component.html',
  styleUrl: './delete-demo.component.css',
})
export class DeleteDemoComponent {
  async confirmDelete(): Promise<void> {
    const confirmed = await miAlert({
      variant: 'warning',
      confirmVariant: 'danger',
      title: 'Delete Saved Analysis?',
      message: 'This action cannot be undone.',
      confirmText: 'Delete',
      cancelText: 'Cancel',
      showCancel: true,
      sound: true, // Zero-asset Web Audio chime (set false to mute)
    });

    if (confirmed) {
      await miAlert({
        variant: 'success',
        title: 'Deleted',
        message: 'Record removed cleanly.',
        sound: true,
      });
    }
  }
}`,
    angularCss: `:root {\n  --mi-z-alert: 1600;\n}\nmi-alert::part(base) {\n  border-radius: 18px;\n}`,
    reactTsx: `import { MiButton, miAlert } from '@mimas-ui/react';

export function DeleteDemo() {
  async function handleDelete() {
    const confirmed = await miAlert({
      variant: 'warning',
      confirmVariant: 'danger',
      title: 'Delete Saved Analysis?',
      message: 'This action cannot be undone.',
      confirmText: 'Delete',
      cancelText: 'Cancel',
      showCancel: true,
      sound: true,
    });

    if (confirmed) {
      await miAlert({ variant: 'success', title: 'Deleted!', sound: true });
    }
  }

  return (
    <MiButton variant="danger" onClick={handleDelete}>
      Delete Item (Sound Alert)
    </MiButton>
  );
}`,
    reactCss: `:root {\n  --mi-z-alert: 1600;\n}`,
    vueSfc: `<script setup lang="ts">
import { MiButton, miAlert } from '@mimas-ui/vue';

async function onDelete() {
  const ok = await miAlert({
    variant: 'warning',
    confirmVariant: 'danger',
    title: 'Delete item?',
    message: 'This cannot be undone.',
    showCancel: true,
    sound: true,
  });
  console.log('Confirmed:', ok);
}
</script>

<template>
  <MiButton variant="danger" @click="onDelete">Delete Item</MiButton>
</template>`,
  },

  toast: {
    angularHtml: `<mi-button variant="primary" (miClick)="notify()">Show Success Toast</mi-button>`,
    angularTs: `import { Component } from '@angular/core';
import { MiButton, miToast } from '@mimas-ui/angular';

@Component({
  selector: 'app-toast-demo',
  standalone: true,
  imports: [MiButton],
  templateUrl: './toast-demo.component.html',
  styleUrl: './toast-demo.component.css',
})
export class ToastDemoComponent {
  notify(): void {
    miToast.success('Saved!', 'Your changes are live.', {
      sound: true,
      duration: 3800,
      position: 'top-right',
    });
  }
}`,
    angularCss: `:root {\n  --mi-z-toast: 1700;\n}`,
    reactTsx: `import { MiButton, miToast } from '@mimas-ui/react';

export function ToastDemo() {
  return (
    <MiButton
      variant="primary"
      onClick={() => miToast.success('Saved!', 'Your changes are live.', { sound: true })}
    >
      Show Success Toast
    </MiButton>
  );
}`,
    reactCss: `:root {\n  --mi-z-toast: 1700;\n}`,
    vueSfc: `<script setup lang="ts">
import { MiButton, miToast } from '@mimas-ui/vue';
</script>

<template>
  <MiButton @click="miToast.success('Saved!', 'Changes synced.', { sound: true })">
    Show Toast
  </MiButton>
</template>`,
  },

  loading: {
    angularHtml: `<!-- 5 Spinner Types: ring | orbit | dots | bars | pulse -->
<mi-spinner type="orbit" size="md" label="Syncing orbit..." />
<mi-spinner type="bars" size="md" variant="accent" />
<mi-spinner type="dots" size="md" />

<!-- Auto-Responsive Layout Skeleton Presets (Container-Query Mobile Ready!) -->
<mi-skeleton preset="table" [rows]="4" />
<mi-skeleton preset="card" />
<mi-skeleton preset="list" [rows]="3" />
<mi-skeleton preset="profile" />`,
    angularTs: `import { Component } from '@angular/core';
import { MiSpinner, MiSkeleton } from '@mimas-ui/angular';

@Component({
  selector: 'app-loading-demo',
  standalone: true,
  imports: [MiSpinner, MiSkeleton],
  templateUrl: './loading-demo.component.html',
  styleUrl: './loading-demo.component.css',
})
export class LoadingDemoComponent {}`,
    angularCss: `/* Customize spinner accent or skeleton shimmer base cleanly */
mi-spinner {
  --mi-primary: #7C3AED;
  --mi-accent: #38BDF8;
}
mi-skeleton {
  --mi-surface-alt: #E2E8F0;
}`,
    reactTsx: `import { MiSpinner, MiSkeleton } from '@mimas-ui/react';

export function LoadingDemo() {
  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <MiSpinner type="orbit" size="md" label="Syncing orbit..." />
      <MiSkeleton preset="table" rows={4} />
      <MiSkeleton preset="card" />
    </div>
  );
}`,
    reactCss: `mi-spinner {\n  --mi-primary: #7C3AED;\n}`,
    vueSfc: `<script setup lang="ts">
import { MiSkeleton, MiSpinner } from '@mimas-ui/vue';
</script>

<template>
  <MiSpinner type="orbit" size="md" label="Syncing orbit..." />
  <MiSkeleton preset="table" :rows="4" />
</template>`,
  },

  select: {
    angularHtml: `<mi-select
  formControlName="resumeId"
  label="Saved Resume"
  placeholder="Pick a saved resume..."
  [options]="resumeOptions"
  searchable
  clearable
  (miChange)="onResumeChange($event)"
/>`,
    angularTs: `import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MiSelect, type MiSelectOption } from '@mimas-ui/angular';

@Component({
  selector: 'app-resume-picker',
  standalone: true,
  imports: [ReactiveFormsModule, MiSelect],
  templateUrl: './resume-picker.component.html',
  styleUrl: './resume-picker.component.css',
})
export class ResumePickerComponent {
  readonly form = new FormGroup({
    resumeId: new FormControl('res-2'),
  });

  // Rich 2-line rows: add 'description' (subtext) and 'badge' (right-side pill)
  readonly resumeOptions: MiSelectOption[] = [
    {
      value: 'res-1',
      label: 'Fullstack_Engineer_2026.pdf',
      description: 'Angular 19 · .NET 8 · PostgreSQL · Azure',
      badge: '14 skills',
    },
    {
      value: 'res-2',
      label: 'Frontend_Architect_CV.pdf',
      description: 'Lit Web Components · React 19 · Design Systems',
      badge: '11 skills',
    },
    {
      value: 'res-4',
      label: 'Legacy_Draft_2023.pdf',
      description: 'Archived resume version',
      badge: 'Archived',
      disabled: true,
    },
  ];

  onResumeChange(e: CustomEvent<{ value: string; option?: MiSelectOption }>): void {
    console.log('Selected:', e.detail.value, e.detail.option);
  }
}`,
    angularCss: `/* Control z-index, radius, or dropdown panel styling with zero !important */
:root {
  --mi-z-dropdown: 1100;
}

mi-select::part(base) {
  border-radius: 10px;
}

mi-select::part(panel) {
  border-radius: 12px;
}`,
    reactTsx: `import { useState } from 'react';
import { MiSelect, type MiSelectOption } from '@mimas-ui/react';

const RESUME_OPTIONS: MiSelectOption[] = [
  {
    value: 'res-1',
    label: 'Fullstack_Engineer_2026.pdf',
    description: 'Angular 19 · .NET 8 · PostgreSQL · Azure',
    badge: '14 skills',
  },
  {
    value: 'res-2',
    label: 'Frontend_Architect_CV.pdf',
    description: 'Lit Web Components · React 19 · Design Systems',
    badge: '11 skills',
  },
];

export function ResumePicker() {
  const [resumeId, setResumeId] = useState('res-2');

  return (
    <MiSelect
      label="Saved Resume"
      placeholder="Pick a saved resume..."
      options={RESUME_OPTIONS}
      value={resumeId}
      searchable
      clearable
      onChange={(val) => setResumeId(val)}
    />
  );
}`,
    reactCss: `:root {\n  --mi-z-dropdown: 1100;\n}`,
    vueSfc: `<script setup lang="ts">
import { ref } from 'vue';
import { MiSelect, type MiSelectOption } from '@mimas-ui/vue';

const resumeId = ref('res-2');
const resumeOptions: MiSelectOption[] = [
  { value: 'res-1', label: 'Fullstack_Engineer_2026.pdf', description: 'Angular 19 · .NET 8', badge: '14 skills' },
  { value: 'res-2', label: 'Frontend_Architect_CV.pdf', description: 'Lit · React 19', badge: '11 skills' },
];
</script>

<template>
  <MiSelect
    v-model="resumeId"
    label="Saved Resume"
    searchable
    clearable
    :options="resumeOptions"
  />
</template>`,
  },

  accordion: {
    angularHtml: `<mi-accordion
  variant="separated"
  [items]="faqItems"
  [value]="openIds()"
  (miChange)="openIds.set($event.detail.openIds)"
/>`,
    angularTs: `import { Component, signal } from '@angular/core';
import { MiAccordion, type MiAccordionItem } from '@mimas-ui/angular';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [MiAccordion],
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.css',
})
export class FaqComponent {
  readonly openIds = signal<string[]>(['why-mimas']);

  readonly faqItems: MiAccordionItem[] = [
    {
      id: 'why-mimas',
      title: 'Why build one core for Angular, React, and Vue?',
      subtitle: 'Architecture & maintenance efficiency',
      badge: 'Core',
      content: 'Write logic and accessibility once in Lit + TypeScript, consume natively everywhere.',
    },
    {
      id: 'zero-important',
      title: 'How does Mimas eliminate CSS override wars?',
      subtitle: 'CSS Cascade Layers + Shadow Parts',
      badge: 'CSS',
      content: 'Override --mi-* variables or target ::part(item) without !important.',
    },
  ];
}`,
    angularCss: `mi-accordion::part(item) {\n  border-radius: 12px;\n}\nmi-accordion::part(trigger) {\n  padding: 16px 18px;\n}`,
    reactTsx: `import { useState } from 'react';
import { MiAccordion, type MiAccordionItem } from '@mimas-ui/react';

const ITEMS: MiAccordionItem[] = [
  {
    id: 'why-mimas',
    title: 'Why build one core for Angular, React, and Vue?',
    subtitle: 'Architecture & maintenance efficiency',
    badge: 'Core',
    content: 'Write logic once in Lit + TypeScript, consume natively everywhere.',
  },
];

export function FaqSection() {
  const [openIds, setOpenIds] = useState<string[]>(['why-mimas']);
  return <MiAccordion variant="separated" items={ITEMS} value={openIds} onChange={setOpenIds} />;
}`,
    reactCss: `mi-accordion::part(item) {\n  border-radius: 12px;\n}`,
    vueSfc: `<script setup lang="ts">
import { ref } from 'vue';
import { MiAccordion, type MiAccordionItem } from '@mimas-ui/vue';

const openIds = ref<string[]>(['why-mimas']);
const items: MiAccordionItem[] = [
  { id: 'why-mimas', title: 'Why Mimas UI?', subtitle: 'Cross-framework core', badge: 'Core', content: 'One core for Angular, React, and Vue.' },
];
</script>

<template>
  <MiAccordion variant="separated" :items="items" @change="(d) => (openIds = d.openIds)" />
</template>`,
  },

  tabs: {
    angularHtml: `<mi-tabs
  variant="pill"
  [tabs]="tabs"
  [value]="active()"
  (miChange)="active.set($event.detail.value)"
>
  <div slot="panel-overview">Rich Angular component inside Overview tab!</div>
</mi-tabs>`,
    angularTs: `import { Component, signal } from '@angular/core';
import { MiTabs, type MiTabItem } from '@mimas-ui/angular';

@Component({
  selector: 'app-tabs-demo',
  standalone: true,
  imports: [MiTabs],
  templateUrl: './tabs-demo.component.html',
  styleUrl: './tabs-demo.component.css',
})
export class TabsDemoComponent {
  readonly active = signal('overview');
  readonly tabs: MiTabItem[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'tokens', label: 'Tokens', badge: 'WCAG AA', content: 'Zero-override CSS @layer tokens.' },
  ];
}`,
    angularCss: `mi-tabs::part(tablist) {\n  border-radius: 12px;\n}\nmi-tabs::part(indicator) {\n  border-radius: 8px;\n}`,
    reactTsx: `import { useState } from 'react';
import { MiTabs, type MiTabItem } from '@mimas-ui/react';

const TABS: MiTabItem[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'tokens', label: 'Tokens', badge: 'WCAG AA', content: 'Zero-override CSS @layer tokens.' },
];

export function TabsDemo() {
  const [active, setActive] = useState('overview');
  return (
    <MiTabs variant="pill" tabs={TABS} value={active} onChange={(val) => setActive(val)}>
      <div slot="panel-overview">Rich React JSX inside Overview tab!</div>
    </MiTabs>
  );
}`,
    reactCss: `mi-tabs::part(tablist) {\n  border-radius: 12px;\n}`,
    vueSfc: `<script setup lang="ts">
import { ref } from 'vue';
import { MiTabs, type MiTabItem } from '@mimas-ui/vue';

const active = ref('overview');
const tabs: MiTabItem[] = [
  { id: 'overview', label: 'Overview', content: 'Sliding indicator synced via ResizeObserver.' },
  { id: 'tokens', label: 'Tokens', badge: 'WCAG AA', content: 'Auto adapts to Light & Dark mode.' },
];
</script>

<template>
  <MiTabs v-model="active" variant="pill" :tabs="tabs" />
</template>`,
  },

  card: {
    angularHtml: `<mi-card variant="glass" padding="md">
  <div slot="header">Orbital Summary</div>
  Frosted translucent glass surface adapting automatically to Light & Dark themes.
  <div slot="footer" class="card-actions">
    <mi-button size="sm" variant="soft">Inspect</mi-button>
  </div>
</mi-card>`,
    angularTs: `import { Component } from '@angular/core';
import { MiButton, MiCard } from '@mimas-ui/angular';

@Component({
  selector: 'app-summary-card',
  standalone: true,
  imports: [MiCard, MiButton],
  templateUrl: './summary-card.component.html',
  styleUrl: './summary-card.component.css',
})
export class SummaryCardComponent {}`,
    angularCss: `.card-actions {\n  display: flex;\n  justify-content: flex-end;\n}\nmi-card::part(base) {\n  border-radius: 14px;\n}`,
    reactTsx: `import { MiButton, MiCard } from '@mimas-ui/react';

export function SummaryCard() {
  return (
    <MiCard variant="glass" padding="md">
      <div slot="header">Orbital Summary</div>
      Frosted translucent glass surface adapting automatically to Light & Dark themes.
      <div slot="footer" style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <MiButton size="sm" variant="soft">Inspect</MiButton>
      </div>
    </MiCard>
  );
}`,
    reactCss: `mi-card::part(base) {\n  border-radius: 14px;\n}`,
    vueSfc: `<script setup lang="ts">
import { MiButton, MiCard } from '@mimas-ui/vue';
</script>

<template>
  <MiCard variant="glass" padding="md">
    <div slot="header">Orbital Summary</div>
    Frosted translucent glass surface.
    <div slot="footer" style="display: flex; justify-content: flex-end;">
      <MiButton size="sm" variant="soft">Inspect</MiButton>
    </div>
  </MiCard>
</template>`,
  },

  charts: {
    angularHtml: `<div class="charts-grid">
  <mi-bar-blocks-chart
    chartTitle="Weekly Analysis Runs"
    subtitle="Evil Charts-style segmented blocks"
    [data]="barData"
    unit="k"
    (miPointClick)="onBarClick($event)"
  />
  <mi-radial-score-chart
    chartTitle="ATS Match Score"
    [value]="score()"
    label="Match Fit"
    variant="primary"
  />
</div>`,
    angularTs: `import { Component, signal } from '@angular/core';
import {
  MiBarBlocksChart,
  MiRadialScoreChart,
  type MiBarBlockDatum,
} from '@mimas-ui/angular';

@Component({
  selector: 'app-analytics-panel',
  standalone: true,
  imports: [MiBarBlocksChart, MiRadialScoreChart],
  templateUrl: './analytics-panel.component.html',
  styleUrl: './analytics-panel.component.css',
})
export class AnalyticsPanelComponent {
  readonly score = signal(88);
  readonly barData: MiBarBlockDatum[] = [
    { label: 'Mon', value: 42 },
    { label: 'Tue', value: 68 },
    { label: 'Wed', value: 55 },
    { label: 'Thu', value: 91 },
    { label: 'Fri', value: 78 },
  ];

  onBarClick(event: CustomEvent): void {
    console.log('Clicked bar:', event.detail);
  }
}`,
    angularCss: `.charts-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));\n  gap: 20px;\n}\nmi-bar-blocks-chart::part(base) {\n  padding: 4px;\n}`,
    reactTsx: `import {
  MiBarBlocksChart,
  MiGlowAreaChart,
  MiRadarChart,
  MiRadialScoreChart,
  type MiBarBlockDatum,
} from '@mimas-ui/react';

const BAR_DATA: MiBarBlockDatum[] = [
  { label: 'Mon', value: 42 },
  { label: 'Tue', value: 68 },
  { label: 'Wed', value: 55 },
  { label: 'Thu', value: 91 },
  { label: 'Fri', value: 78 },
];

export function AnalyticsPanel() {
  return (
    <div className="charts-grid">
      <MiBarBlocksChart
        chartTitle="Weekly Analysis Runs"
        subtitle="Apache ECharts custom segmented blocks"
        data={BAR_DATA}
        unit="k"
        onPointClick={(d) => console.log('Clicked:', d)}
      />
      <MiRadialScoreChart value={88} label="ATS Match" variant="primary" />
      <MiGlowAreaChart
        labels={['W1', 'W2', 'W3', 'W4']}
        series={[{ name: 'Matches', data: [24, 48, 62, 88] }]}
      />
      <MiRadarChart
        indicators={[
          { name: 'TypeScript', max: 100 },
          { name: 'Angular', max: 100 },
          { name: 'React', max: 100 },
          { name: 'Node.js', max: 100 },
        ]}
        series={[{ name: 'Candidate', values: [94, 92, 88, 90] }]}
      />
    </div>
  );
}`,
    reactCss: `.charts-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));\n  gap: 20px;\n}`,
    vueSfc: `<script setup lang="ts">
import { MiBarBlocksChart, MiRadialScoreChart, type MiBarBlockDatum } from '@mimas-ui/vue';

const barData: MiBarBlockDatum[] = [
  { label: 'Mon', value: 42 },
  { label: 'Tue', value: 68 },
  { label: 'Wed', value: 55 },
  { label: 'Thu', value: 91 },
  { label: 'Fri', value: 78 },
];
</script>

<template>
  <div class="charts-grid">
    <MiBarBlocksChart chart-title="Weekly Runs" :data="barData" unit="k" />
    <MiRadialScoreChart :value="88" label="ATS Match" variant="primary" />
  </div>
</template>

<style scoped>
.charts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}
</style>`,
  },

  table: {
    angularHtml: `<mi-table
  [columns]="columns"
  [rows]="rows()"
  [mode]="serverMode() ? 'server' : 'client'"
  [total]="total()"
  [loading]="loading()"
  selectable
  striped
  [pageSize]="5"
  (miQueryChange)="onQueryChange($event.detail)"
  (miSelectionChange)="selectedCount.set($event.detail.selectedKeys.length)"
/>`,
    angularTs: `import { Component, signal } from '@angular/core';
import { MiTable, type MiTableColumn, type MiTableQueryDetail } from '@mimas-ui/angular';

@Component({
  selector: 'app-components-grid',
  standalone: true,
  imports: [MiTable],
  templateUrl: './components-grid.component.html',
  styleUrl: './components-grid.component.css',
})
export class ComponentsGridComponent {
  readonly serverMode = signal(false);
  readonly loading = signal(false);
  readonly total = signal(0);
  readonly selectedCount = signal(0);

  readonly columns: MiTableColumn[] = [
    { key: 'name', label: 'Component', sortable: true },
    { key: 'tag', label: 'Selector', type: 'code' },
    { key: 'category', label: 'Category', sortable: true },
    { key: 'status', label: 'Status', type: 'badge', sortable: true },
    { key: 'bundleKb', label: 'Bundle', type: 'number', suffix: ' KB', align: 'right', sortable: true },
  ];

  readonly rows = signal<Record<string, unknown>[]>([
    { id: '1', name: 'Bar Blocks Chart', tag: '<mi-bar-blocks-chart>', category: 'Charts', status: 'stable', bundleKb: 4.8 },
    { id: '2', name: 'Data Table', tag: '<mi-table>', category: 'Data', status: 'stable', bundleKb: 6.4 },
    { id: '3', name: 'Sound SweetAlert', tag: '<mi-alert>', category: 'Feedback', status: 'stable', bundleKb: 3.9 },
  ]);

  async onQueryChange(q: MiTableQueryDetail): Promise<void> {
    if (!this.serverMode()) return;
    this.loading.set(true);
    const params = new URLSearchParams({
      page: String(q.page),
      limit: String(q.pageSize),
      search: q.search,
      sortBy: q.sortBy || 'name',
      sortDir: q.sortDir,
    });
    const res = await fetch(\`http://localhost:3000/api/v1/demo/table?\${params}\`).then((r) => r.json());
    this.rows.set(res.data.rows);
    this.total.set(res.data.pagination.total);
    this.loading.set(false);
  }
}`,
    angularCss: `mi-table::part(base) {\n  border-radius: 14px;\n}\nmi-table::part(toolbar) {\n  padding: 12px 16px;\n}`,
    reactTsx: `import { useState } from 'react';
import { MiTable, type MiTableColumn } from '@mimas-ui/react';

const COLUMNS: MiTableColumn[] = [
  { key: 'name', label: 'Component', sortable: true },
  { key: 'tag', label: 'Selector', type: 'code' },
  { key: 'category', label: 'Category', sortable: true },
  { key: 'status', label: 'Status', type: 'badge', sortable: true },
  { key: 'bundleKb', label: 'Bundle', type: 'number', suffix: ' KB', align: 'right', sortable: true },
];

const ROWS = [
  { id: '1', name: 'Bar Blocks Chart', tag: '<mi-bar-blocks-chart>', category: 'Charts', status: 'stable', bundleKb: 4.8 },
  { id: '2', name: 'Data Table', tag: '<mi-table>', category: 'Data', status: 'stable', bundleKb: 6.4 },
  { id: '3', name: 'Sound SweetAlert', tag: '<mi-alert>', category: 'Feedback', status: 'stable', bundleKb: 3.9 },
];

export function ComponentsGrid() {
  const [selected, setSelected] = useState<string[]>([]);
  return (
    <MiTable
      columns={COLUMNS}
      rows={ROWS}
      selectable
      striped
      selectedKeys={selected}
      onSelectionChange={(d) => setSelected(d.selectedKeys)}
    />
  );
}`,
    reactCss: `mi-table::part(base) {\n  border-radius: 14px;\n}`,
    vueSfc: `<script setup lang="ts">
import { ref } from 'vue';
import { MiTable, type MiTableColumn } from '@mimas-ui/vue';

const selected = ref<string[]>([]);
const columns: MiTableColumn[] = [
  { key: 'name', label: 'Component', sortable: true },
  { key: 'tag', label: 'Selector', type: 'code' },
  { key: 'category', label: 'Category', sortable: true },
  { key: 'status', label: 'Status', type: 'badge', sortable: true },
  { key: 'bundleKb', label: 'Bundle', type: 'number', suffix: ' KB', align: 'right', sortable: true },
];

const rows = [
  { id: '1', name: 'Bar Blocks Chart', tag: '<mi-bar-blocks-chart>', category: 'Charts', status: 'stable', bundleKb: 4.8 },
  { id: '2', name: 'Data Table', tag: '<mi-table>', category: 'Data', status: 'stable', bundleKb: 6.4 },
  { id: '3', name: 'Sound SweetAlert', tag: '<mi-alert>', category: 'Feedback', status: 'stable', bundleKb: 3.9 },
];
</script>

<template>
  <MiTable
    :columns="columns"
    :rows="rows"
    :selected-keys="selected"
    selectable
    striped
    @selection-change="(d) => (selected = d.selectedKeys)"
  />
</template>`,
  },

  button: {
    angularHtml: `<div class="action-bar">
  <mi-button variant="primary" [loading]="saving()" sound (miClick)="onSave()">
    {{ saving() ? 'Saving...' : 'Save Changes' }}
  </mi-button>
  <mi-button variant="cancel" (miClick)="onCancel()">Cancel</mi-button>
  <mi-button variant="danger" (miClick)="onDelete()">Delete</mi-button>
</div>`,
    angularTs: `import { Component, signal } from '@angular/core';
import { MiButton } from '@mimas-ui/angular';

@Component({
  selector: 'app-action-bar',
  standalone: true,
  imports: [MiButton],
  templateUrl: './action-bar.component.html',
  styleUrl: './action-bar.component.css',
})
export class ActionBarComponent {
  readonly saving = signal(false);

  onSave(): void {
    this.saving.set(true);
    setTimeout(() => this.saving.set(false), 1200);
  }
  onCancel(): void { console.log('Cancelled'); }
  onDelete(): void { console.log('Deleted'); }
}`,
    angularCss: `.action-bar {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n}\nmi-button.brand-pill::part(base) {\n  border-radius: 999px;\n}`,
    reactTsx: `import { useState } from 'react';
import { MiButton } from '@mimas-ui/react';

export function ActionBar() {
  const [saving, setSaving] = useState(false);

  const onSave = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), 1200);
  };

  return (
    <div className="action-bar">
      <MiButton variant="primary" loading={saving} sound onClick={onSave}>
        {saving ? 'Saving...' : 'Save Changes'}
      </MiButton>
      <MiButton variant="cancel" onClick={() => console.log('Cancelled')}>Cancel</MiButton>
      <MiButton variant="danger" onClick={() => console.log('Deleted')}>Delete</MiButton>
    </div>
  );
}`,
    reactCss: `.action-bar {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n}`,
    vueSfc: `<script setup lang="ts">
import { ref } from 'vue';
import { MiButton } from '@mimas-ui/vue';

const saving = ref(false);
function onSave() {
  saving.value = true;
  setTimeout(() => (saving.value = false), 1200);
}
</script>

<template>
  <div class="action-bar">
    <MiButton variant="primary" :loading="saving" sound @click="onSave">
      {{ saving ? 'Saving...' : 'Save Changes' }}
    </MiButton>
    <MiButton variant="cancel">Cancel</MiButton>
    <MiButton variant="danger">Delete</MiButton>
  </div>
</template>

<style scoped>
.action-bar { display: flex; gap: 10px; flex-wrap: wrap; }
</style>`,
  },

  input: {
    angularHtml: `<form [formGroup]="form" class="form-stack">
  <mi-input
    formControlName="email"
    type="email"
    label="Email address"
    placeholder="developer@mimasui.dev"
    hint="Used for release notifications"
    [error]="form.controls.email.invalid && form.controls.email.touched ? 'Valid email required' : ''"
    clearable
    required
  />
  <mi-input formControlName="password" type="password" label="Password" placeholder="Enter password" />
</form>`,
    angularTs: `import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MiInput } from '@mimas-ui/angular';

@Component({
  selector: 'app-account-form',
  standalone: true,
  imports: [ReactiveFormsModule, MiInput],
  templateUrl: './account-form.component.html',
  styleUrl: './account-form.component.css',
})
export class AccountFormComponent {
  readonly form = new FormGroup({
    email: new FormControl('developer@mimasui.dev', [Validators.required, Validators.email]),
    password: new FormControl(''),
  });
}`,
    angularCss: `.form-stack {\n  display: grid;\n  gap: 16px;\n  max-width: 420px;\n}`,
    reactTsx: `import { useState } from 'react';
import { MiInput } from '@mimas-ui/react';

export function AccountForm() {
  const [email, setEmail] = useState('developer@mimasui.dev');
  const [password, setPassword] = useState('');

  return (
    <div className="form-stack">
      <MiInput
        type="email"
        label="Email address"
        placeholder="developer@mimasui.dev"
        value={email}
        clearable
        required
        onChange={setEmail}
      />
      <MiInput type="password" label="Password" value={password} onChange={setPassword} />
    </div>
  );
}`,
    reactCss: `.form-stack {\n  display: grid;\n  gap: 16px;\n  max-width: 420px;\n}`,
    vueSfc: `<script setup lang="ts">
import { ref } from 'vue';
import { MiInput } from '@mimas-ui/vue';

const email = ref('developer@mimasui.dev');
const password = ref('');
</script>

<template>
  <div class="form-stack">
    <MiInput v-model="email" type="email" label="Email address" clearable required />
    <MiInput v-model="password" type="password" label="Password" />
  </div>
</template>

<style scoped>
.form-stack { display: grid; gap: 16px; max-width: 420px; }
</style>`,
  },

  textarea: {
    angularHtml: `<mi-textarea
  [formControl]="summary"
  label="Project summary"
  placeholder="Describe your interface..."
  hint="Expands automatically as you type"
  [maxLength]="200"
  autoResize
/>`,
    angularTs: `import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MiTextarea } from '@mimas-ui/angular';

@Component({
  selector: 'app-summary-field',
  standalone: true,
  imports: [ReactiveFormsModule, MiTextarea],
  templateUrl: './summary-field.component.html',
  styleUrl: './summary-field.component.css',
})
export class SummaryFieldComponent {
  readonly summary = new FormControl('Building cross-framework design systems in orbit.');
}`,
    angularCss: `mi-textarea::part(textarea) {\n  min-height: 92px;\n}`,
    reactTsx: `import { useState } from 'react';
import { MiTextarea } from '@mimas-ui/react';

export function SummaryField() {
  const [summary, setSummary] = useState('Building cross-framework design systems in orbit.');
  return (
    <MiTextarea
      label="Project summary"
      hint="Expands automatically as you type"
      value={summary}
      maxLength={200}
      autoResize
      onChange={setSummary}
    />
  );
}`,
    reactCss: `mi-textarea::part(textarea) {\n  min-height: 92px;\n}`,
    vueSfc: `<script setup lang="ts">
import { ref } from 'vue';
import { MiTextarea } from '@mimas-ui/vue';

const summary = ref('Building cross-framework design systems in orbit.');
</script>

<template>
  <MiTextarea v-model="summary" label="Project summary" :maxlength="200" auto-resize />
</template>`,
  },

  checkbox: {
    angularHtml: `<mi-checkbox
  [formControl]="accepted"
  label="Accept Mimas UI release terms"
  description="Receive changelogs for Angular, React, and Vue packages."
/>`,
    angularTs: `import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MiCheckbox } from '@mimas-ui/angular';

@Component({
  selector: 'app-terms-check',
  standalone: true,
  imports: [ReactiveFormsModule, MiCheckbox],
  templateUrl: './terms-check.component.html',
  styleUrl: './terms-check.component.css',
})
export class TermsCheckComponent {
  readonly accepted = new FormControl(true);
}`,
    angularCss: `mi-checkbox {\n  display: block;\n}`,
    reactTsx: `import { useState } from 'react';
import { MiCheckbox } from '@mimas-ui/react';

export function TermsCheck() {
  const [accepted, setAccepted] = useState(true);
  return (
    <MiCheckbox
      label="Accept Mimas UI release terms"
      description="Receive changelogs for Angular, React, and Vue packages."
      checked={accepted}
      onChange={setAccepted}
    />
  );
}`,
    reactCss: `mi-checkbox { display: block; }`,
    vueSfc: `<script setup lang="ts">
import { ref } from 'vue';
import { MiCheckbox } from '@mimas-ui/vue';

const accepted = ref(true);
</script>

<template>
  <MiCheckbox v-model="accepted" hint="Receive release changelogs">
    Accept Mimas UI release terms
  </MiCheckbox>
</template>`,
  },

  switch: {
    angularHtml: `<mi-switch
  [formControl]="chimes"
  label="Enable tactile UI chimes"
  description="Synthesizes Web Audio feedback in <2KB with zero MP3 files."
  sound
/>`,
    angularTs: `import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MiSwitch } from '@mimas-ui/angular';

@Component({
  selector: 'app-sound-toggle',
  standalone: true,
  imports: [ReactiveFormsModule, MiSwitch],
  templateUrl: './sound-toggle.component.html',
  styleUrl: './sound-toggle.component.css',
})
export class SoundToggleComponent {
  readonly chimes = new FormControl(true);
}`,
    angularCss: `mi-switch {\n  display: block;\n}`,
    reactTsx: `import { useState } from 'react';
import { MiSwitch } from '@mimas-ui/react';

export function SoundToggle() {
  const [chimes, setChimes] = useState(true);
  return (
    <MiSwitch
      label="Enable tactile UI chimes"
      description="Synthesizes Web Audio feedback in <2KB."
      checked={chimes}
      sound
      onChange={setChimes}
    />
  );
}`,
    reactCss: `mi-switch { display: block; }`,
    vueSfc: `<script setup lang="ts">
import { ref } from 'vue';
import { MiSwitch } from '@mimas-ui/vue';

const chimes = ref(true);
</script>

<template>
  <MiSwitch v-model="chimes" sound>Enable tactile UI chimes</MiSwitch>
</template>`,
  },

  radioGroup: {
    angularHtml: `<mi-radio-group
  [formControl]="framework"
  label="Primary framework"
  variant="card"
  orientation="horizontal"
  [options]="options"
/>`,
    angularTs: `import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MiRadioGroup, type MiRadioOption } from '@mimas-ui/angular';

@Component({
  selector: 'app-framework-picker',
  standalone: true,
  imports: [ReactiveFormsModule, MiRadioGroup],
  templateUrl: './framework-picker.component.html',
  styleUrl: './framework-picker.component.css',
})
export class FrameworkPickerComponent {
  readonly framework = new FormControl('angular');
  readonly options: MiRadioOption[] = [
    { value: 'angular', label: 'Angular 19+', description: 'ControlValueAccessor parity' },
    { value: 'react', label: 'React 18 / 19', description: 'Typed forwardRef JSX' },
    { value: 'vue', label: 'Vue 3', description: 'Native v-model wrappers' },
  ];
}`,
    angularCss: `mi-radio-group {\n  display: block;\n  width: 100%;\n}`,
    reactTsx: `import { useState } from 'react';
import { MiRadioGroup, type MiRadioOption } from '@mimas-ui/react';

const OPTIONS: MiRadioOption[] = [
  { value: 'angular', label: 'Angular 19+', description: 'ControlValueAccessor parity' },
  { value: 'react', label: 'React 18 / 19', description: 'Typed forwardRef JSX' },
  { value: 'vue', label: 'Vue 3', description: 'Native v-model wrappers' },
];

export function FrameworkPicker() {
  const [framework, setFramework] = useState('react');
  return (
    <MiRadioGroup
      label="Primary framework"
      variant="card"
      orientation="horizontal"
      options={OPTIONS}
      value={framework}
      onChange={setFramework}
    />
  );
}`,
    reactCss: `mi-radio-group { display: block; width: 100%; }`,
    vueSfc: `<script setup lang="ts">
import { ref } from 'vue';
import { MiRadioGroup, type MiRadioOption } from '@mimas-ui/vue';

const framework = ref('vue');
const options: MiRadioOption[] = [
  { value: 'angular', label: 'Angular 19+', description: 'ControlValueAccessor parity' },
  { value: 'react', label: 'React 18 / 19', description: 'Typed forwardRef JSX' },
  { value: 'vue', label: 'Vue 3', description: 'Native v-model wrappers' },
];
</script>

<template>
  <MiRadioGroup v-model="framework" label="Primary framework" variant="card" orientation="horizontal" :options="options" />
</template>`,
  },

  badge: {
    angularHtml: `<div class="badge-row">
  <mi-badge variant="success" pulse>API Online</mi-badge>
  <mi-badge appearance="solid" variant="primary">v0.2.0</mi-badge>
  @for (tag of tags(); track tag) {
    <mi-badge variant="primary" dismissible (miDismiss)="remove(tag)">{{ tag }}</mi-badge>
  }
</div>`,
    angularTs: `import { Component, signal } from '@angular/core';
import { MiBadge } from '@mimas-ui/angular';

@Component({
  selector: 'app-status-badges',
  standalone: true,
  imports: [MiBadge],
  templateUrl: './status-badges.component.html',
  styleUrl: './status-badges.component.css',
})
export class StatusBadgesComponent {
  readonly tags = signal(['Angular 19', 'React 19', 'Vue 3']);
  remove(tag: string): void {
    this.tags.update((list) => list.filter((t) => t !== tag));
  }
}`,
    angularCss: `.badge-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}`,
    reactTsx: `import { useState } from 'react';
import { MiBadge } from '@mimas-ui/react';

export function StatusBadges() {
  const [tags, setTags] = useState(['Angular 19', 'React 19', 'Vue 3']);
  return (
    <div className="badge-row">
      <MiBadge variant="success" pulse>API Online</MiBadge>
      {tags.map((tag) => (
        <MiBadge key={tag} variant="primary" dismissible onDismiss={() => setTags((l) => l.filter((t) => t !== tag))}>
          {tag}
        </MiBadge>
      ))}
    </div>
  );
}`,
    reactCss: `.badge-row { display: flex; flex-wrap: wrap; gap: 8px; }`,
    vueSfc: `<script setup lang="ts">
import { ref } from 'vue';
import { MiBadge } from '@mimas-ui/vue';

const tags = ref(['Angular 19', 'React 19', 'Vue 3']);
</script>

<template>
  <div class="badge-row">
    <MiBadge variant="success" pulse>API Online</MiBadge>
    <MiBadge v-for="t in tags" :key="t" variant="primary" dismissible @dismiss="tags = tags.filter((x) => x !== t)">
      {{ t }}
    </MiBadge>
  </div>
</template>

<style scoped>
.badge-row { display: flex; flex-wrap: wrap; gap: 8px; }
</style>`,
  },

  tooltip: {
    angularHtml: `<mi-tooltip content="Save draft (Ctrl+S)" placement="top">
  <mi-button variant="primary">Save Draft</mi-button>
</mi-tooltip>`,
    angularTs: `import { Component } from '@angular/core';
import { MiButton, MiTooltip } from '@mimas-ui/angular';

@Component({
  selector: 'app-tooltip-demo',
  standalone: true,
  imports: [MiTooltip, MiButton],
  templateUrl: './tooltip-demo.component.html',
  styleUrl: './tooltip-demo.component.css',
})
export class TooltipDemoComponent {}`,
    angularCss: `:root {\n  --mi-z-tooltip: 1200;\n}`,
    reactTsx: `import { MiButton, MiTooltip } from '@mimas-ui/react';

export function TooltipDemo() {
  return (
    <MiTooltip content="Save draft (Ctrl+S)" placement="top">
      <MiButton variant="primary">Save Draft</MiButton>
    </MiTooltip>
  );
}`,
    reactCss: `:root { --mi-z-tooltip: 1200; }`,
    vueSfc: `<script setup lang="ts">
import { MiButton, MiTooltip } from '@mimas-ui/vue';
</script>

<template>
  <MiTooltip content="Save draft (Ctrl+S)" placement="top">
    <MiButton variant="primary">Save Draft</MiButton>
  </MiTooltip>
</template>`,
  },

  drawer: {
    angularHtml: `<div class="drawer-actions">
  <mi-button variant="primary" (miClick)="openFrom('right')">Open Right Drawer</mi-button>
  <mi-button variant="secondary" (miClick)="openFrom('left')">Open Left Drawer</mi-button>
  <mi-button variant="outline" (miClick)="openFrom('bottom')">Open Bottom Sheet</mi-button>
</div>

<mi-drawer
  [open]="open()"
  [side]="side()"
  size="md"
  title="Workspace Settings"
  description="Slide-over panel with focus trap and Escape dismissal."
  (miClose)="open.set(false)"
>
  <p>Place forms, navigation menus, or filter panels inside any drawer edge.</p>
  <div slot="footer">
    <mi-button variant="cancel" (miClick)="open.set(false)">Cancel</mi-button>
    <mi-button variant="primary" (miClick)="open.set(false)">Save</mi-button>
  </div>
</mi-drawer>`,
    angularTs: `import { Component, signal } from '@angular/core';
import { MiButton, MiDrawer, type MiDrawerSide } from '@mimas-ui/angular';

@Component({
  selector: 'app-drawer-demo',
  standalone: true,
  imports: [MiButton, MiDrawer],
  templateUrl: './drawer-demo.component.html',
  styleUrl: './drawer-demo.component.css',
})
export class DrawerDemoComponent {
  readonly open = signal(false);
  readonly side = signal<MiDrawerSide>('right');

  openFrom(edge: MiDrawerSide): void {
    this.side.set(edge);
    this.open.set(true);
  }
}`,
    angularCss: `.drawer-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n}\n:root {\n  --mi-z-drawer: 1400;\n}`,
    reactTsx: `import { useState } from 'react';
import { MiButton, MiDrawer, type MiDrawerSide } from '@mimas-ui/react';

export function DrawerDemo() {
  const [open, setOpen] = useState(false);
  const [side, setSide] = useState<MiDrawerSide>('right');

  const openFrom = (edge: MiDrawerSide) => {
    setSide(edge);
    setOpen(true);
  };

  return (
    <>
      <div className="drawer-actions">
        <MiButton variant="primary" onClick={() => openFrom('right')}>Open Right Drawer</MiButton>
        <MiButton variant="secondary" onClick={() => openFrom('left')}>Open Left Drawer</MiButton>
        <MiButton variant="outline" onClick={() => openFrom('bottom')}>Open Bottom Sheet</MiButton>
      </div>
      <MiDrawer open={open} side={side} title="Workspace Settings" onClose={() => setOpen(false)}>
        <p>Slide-over panel with automatic focus trap and Escape dismissal.</p>
        <div slot="footer">
          <MiButton variant="cancel" onClick={() => setOpen(false)}>Cancel</MiButton>
          <MiButton variant="primary" onClick={() => setOpen(false)}>Save</MiButton>
        </div>
      </MiDrawer>
    </>
  );
}`,
    reactCss: `.drawer-actions { display: flex; flex-wrap: wrap; gap: 10px; }`,
    vueSfc: `<script setup lang="ts">
import { ref } from 'vue';
import { MiButton, MiDrawer, type MiDrawerSide } from '@mimas-ui/vue';

const open = ref(false);
const side = ref<MiDrawerSide>('right');
function openFrom(edge: MiDrawerSide) {
  side.value = edge;
  open.value = true;
}
</script>

<template>
  <div class="drawer-actions">
    <MiButton variant="primary" @click="openFrom('right')">Open Right</MiButton>
    <MiButton variant="secondary" @click="openFrom('left')">Open Left</MiButton>
  </div>
  <MiDrawer v-model="open" :side="side" title="Workspace Settings">
    <p>Controlled via Vue v-model with Escape and backdrop dismissal.</p>
    <template #footer>
      <MiButton variant="cancel" @click="open = false">Cancel</MiButton>
      <MiButton variant="primary" @click="open = false">Save</MiButton>
    </template>
  </MiDrawer>
</template>`,
  },

  hoverCard: {
    angularHtml: `<mi-hover-card placement="bottom" width="300px">
  <span class="profile-trigger">
    <mi-avatar name="Rohit Nair" size="sm" status="online" />
    <strong>@rohitnair</strong>
  </span>

  <div slot="content" class="profile-popup">
    <div class="profile-popup__head">
      <mi-avatar name="Rohit Nair" size="md" status="online" />
      <div>
        <div class="profile-popup__name">Rohit Nair</div>
        <div class="profile-popup__role">Creator of Mimas UI</div>
      </div>
    </div>
    <p>Building zero-override cross-framework UI components for Angular, React, and Vue.</p>
  </div>
</mi-hover-card>`,
    angularTs: `import { Component } from '@angular/core';
import { MiAvatar, MiHoverCard } from '@mimas-ui/angular';

@Component({
  selector: 'app-hover-card-demo',
  standalone: true,
  imports: [MiHoverCard, MiAvatar],
  templateUrl: './hover-card-demo.component.html',
  styleUrl: './hover-card-demo.component.css',
})
export class HoverCardDemoComponent {}`,
    angularCss: `.profile-trigger { display: inline-flex; align-items: center; gap: 8px; }\n.profile-popup__head { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }\n.profile-popup__name { font-weight: 700; }\n.profile-popup__role { font-size: 0.78rem; color: var(--mi-text-muted); }`,
    reactTsx: `import { MiAvatar, MiHoverCard } from '@mimas-ui/react';

export function ProfileHoverPreview() {
  return (
    <MiHoverCard placement="bottom" width="300px">
      <span className="profile-trigger">
        <MiAvatar name="Rohit Nair" size="sm" status="online" />
        <strong>@rohitnair</strong>
      </span>
      <div slot="content">
        <strong>Rohit Nair</strong> — Creator of Mimas UI
        <p style={{ margin: '6px 0 0' }}>Hover stays open while your cursor moves inside this card.</p>
      </div>
    </MiHoverCard>
  );
}`,
    reactCss: `.profile-trigger { display: inline-flex; align-items: center; gap: 8px; }`,
    vueSfc: `<script setup lang="ts">
import { MiAvatar, MiHoverCard } from '@mimas-ui/vue';
</script>

<template>
  <MiHoverCard placement="bottom" width="300px">
    <span style="display:inline-flex;align-items:center;gap:8px;">
      <MiAvatar name="Rohit Nair" size="sm" status="online" />
      <strong>@rohitnair</strong>
    </span>
    <template #content>
      <strong>Rohit Nair</strong> — Creator of Mimas UI
      <p style="margin:6px 0 0;">Hover card stays open while moving cursor onto the popup.</p>
    </template>
  </MiHoverCard>
</template>`,
  },

  bannerAlert: {
    angularHtml: `<div class="alerts-stack">
  <mi-banner-alert
    variant="info"
    appearance="soft"
    title="New Mimas v0.2.0 Available"
    message="Includes Apache ECharts widgets and Vue 3 wrappers."
    dismissible
  />
  <mi-banner-alert
    variant="warning"
    appearance="accent"
    title="API Rate Limit Approaching"
    message="You have used 85% of your hourly demo quota."
  >
    <mi-button slot="action" size="sm" variant="outline">Upgrade</mi-button>
  </mi-banner-alert>
</div>`,
    angularTs: `import { Component } from '@angular/core';
import { MiBannerAlert, MiButton } from '@mimas-ui/angular';

@Component({
  selector: 'app-alerts-demo',
  standalone: true,
  imports: [MiBannerAlert, MiButton],
  templateUrl: './alerts-demo.component.html',
  styleUrl: './alerts-demo.component.css',
})
export class AlertsDemoComponent {}`,
    angularCss: `.alerts-stack { display: grid; gap: 12px; }`,
    reactTsx: `import { MiBannerAlert, MiButton } from '@mimas-ui/react';

export function AlertsDemo() {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <MiBannerAlert
        variant="success"
        appearance="soft"
        title="Deployment Succeeded"
        message="Production build published to Render cleanly."
        dismissible
      />
      <MiBannerAlert
        variant="danger"
        appearance="accent"
        title="Action Required"
        message="Verify your npm OIDC trust policy before releasing."
      >
        <MiButton slot="action" size="sm" variant="outline">Review</MiButton>
      </MiBannerAlert>
    </div>
  );
}`,
    reactCss: `mi-banner-alert::part(base) { border-radius: 12px; }`,
    vueSfc: `<script setup lang="ts">
import { MiBannerAlert, MiButton } from '@mimas-ui/vue';
</script>

<template>
  <MiBannerAlert variant="info" appearance="accent" title="Sync Complete" message="All 28 components verified." dismissible>
    <template #action>
      <MiButton size="sm" variant="outline">Details</MiButton>
    </template>
  </MiBannerAlert>
</template>`,
  },

  pagination: {
    angularHtml: `<mi-pagination
  [page]="page()"
  [total]="128"
  [pageSize]="pageSize()"
  showPageSize
  (miPageChange)="onPage($event.detail)"
/>`,
    angularTs: `import { Component, signal } from '@angular/core';
import { MiPagination, type MiPaginationChangeDetail } from '@mimas-ui/angular';

@Component({
  selector: 'app-card-pagination',
  standalone: true,
  imports: [MiPagination],
  templateUrl: './card-pagination.component.html',
  styleUrl: './card-pagination.component.css',
})
export class CardPaginationComponent {
  readonly page = signal(1);
  readonly pageSize = signal(10);

  onPage(detail: MiPaginationChangeDetail): void {
    this.page.set(detail.page);
    this.pageSize.set(detail.pageSize);
  }
}`,
    angularCss: `mi-pagination { margin-top: 16px; }`,
    reactTsx: `import { useState } from 'react';
import { MiPagination } from '@mimas-ui/react';

export function CardPagination() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  return (
    <MiPagination
      page={page}
      total={128}
      pageSize={pageSize}
      showPageSize
      onPageChange={(d) => {
        setPage(d.page);
        setPageSize(d.pageSize);
      }}
    />
  );
}`,
    reactCss: `mi-pagination { margin-top: 16px; }`,
    vueSfc: `<script setup lang="ts">
import { ref } from 'vue';
import { MiPagination } from '@mimas-ui/vue';

const page = ref(1);
const pageSize = ref(10);
</script>

<template>
  <MiPagination
    v-model="page"
    :total="128"
    :page-size="pageSize"
    show-page-size
    @page-change="(d) => (pageSize = d.pageSize)"
  />
</template>`,
  },

  iconAvatar: {
    angularHtml: `<div class="identity-bar">
  <mi-avatar name="Rohit Nair" size="md" status="online" />
  <mi-button variant="primary">
    <mi-icon slot="prefix" name="login" [size]="16" />
    Sign In
  </mi-button>
  <mi-button variant="secondary">
    <mi-icon slot="prefix" name="settings" [size]="16" />
    Settings
  </mi-button>
</div>`,
    angularTs: `import { Component } from '@angular/core';
import { MiAvatar, MiButton, MiIcon } from '@mimas-ui/angular';

@Component({
  selector: 'app-user-header',
  standalone: true,
  imports: [MiAvatar, MiButton, MiIcon],
  templateUrl: './user-header.component.html',
  styleUrl: './user-header.component.css',
})
export class UserHeaderComponent {}`,
    angularCss: `.identity-bar { display: flex; align-items: center; gap: 12px; }`,
    reactTsx: `import { MiAvatar, MiButton, MiIcon } from '@mimas-ui/react';

export function UserHeader() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <MiAvatar name="Rohit Nair" size="md" status="online" />
      <MiButton variant="primary">
        <MiIcon slot="prefix" name="login" size={16} />
        Sign In
      </MiButton>
      <MiButton variant="secondary">
        <MiIcon slot="prefix" name="settings" size={16} />
        Settings
      </MiButton>
    </div>
  );
}`,
    reactCss: `mi-icon { color: currentColor; }`,
    vueSfc: `<script setup lang="ts">
import { MiAvatar, MiButton, MiIcon } from '@mimas-ui/vue';
</script>

<template>
  <div style="display:flex;align-items:center;gap:12px;">
    <MiAvatar name="Rohit Nair" size="md" status="online" />
    <MiButton variant="primary">
      <MiIcon slot="prefix" name="login" :size="16" />
      Sign In
    </MiButton>
    <MiButton variant="secondary">
      <MiIcon slot="prefix" name="settings" :size="16" />
      Settings
    </MiButton>
  </div>
</template>`,
  },

  authInputs: {
    angularHtml: `<form [formGroup]="authForm" class="auth-stack">
  <mi-password-input
    formControlName="password"
    label="Create Password"
    generatable
    showMeter
    showRules
  />
  <mi-otp-input
    formControlName="otp"
    label="2FA Verification Code"
    [length]="6"
    hint="Paste or type your 6-digit code"
    (miComplete)="onVerify($event.detail.value)"
  />
</form>`,
    angularTs: `import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MiOtpInput, MiPasswordInput } from '@mimas-ui/angular';

@Component({
  selector: 'app-security-form',
  standalone: true,
  imports: [ReactiveFormsModule, MiOtpInput, MiPasswordInput],
  templateUrl: './security-form.component.html',
  styleUrl: './security-form.component.css',
})
export class SecurityFormComponent {
  readonly authForm = new FormGroup({
    password: new FormControl(''),
    otp: new FormControl(''),
  });

  onVerify(code: string): void {
    console.log('Verified OTP:', code);
  }
}`,
    angularCss: `.auth-stack { display: grid; gap: 20px; max-width: 420px; }`,
    reactTsx: `import { useState } from 'react';
import { MiOtpInput, MiPasswordInput } from '@mimas-ui/react';

export function SecurityForm() {
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');

  return (
    <div className="auth-stack">
      <MiPasswordInput label="Create Password" value={password} generatable onChange={(val) => setPassword(val)} />
      <MiOtpInput label="2FA Verification Code" length={6} value={otp} onChange={setOtp} onComplete={(code) => console.log('OTP:', code)} />
    </div>
  );
}`,
    reactCss: `.auth-stack { display: grid; gap: 20px; max-width: 420px; }`,
    vueSfc: `<script setup lang="ts">
import { ref } from 'vue';
import { MiOtpInput, MiPasswordInput } from '@mimas-ui/vue';

const password = ref('');
const otp = ref('');
</script>

<template>
  <div style="display:grid;gap:20px;max-width:420px;">
    <MiPasswordInput v-model="password" label="Create Password" generatable />
    <MiOtpInput v-model="otp" label="2FA Verification Code" :length="6" />
  </div>
</template>`,
  },

  sliderUpload: {
    angularHtml: `<div class="controls-stack">
  <mi-slider [formControl]="threshold" label="ATS Score Threshold" [min]="40" [max]="100" unit="%" />
  <mi-file-upload
    label="Upload Resume (PDF / DOCX)"
    accept=".pdf,.docx"
    [maxSizeMb]="5"
    multiple
    (miFilesChange)="onFiles($event.detail.files)"
  />
</div>`,
    angularTs: `import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MiFileUpload, MiSlider } from '@mimas-ui/angular';

@Component({
  selector: 'app-upload-panel',
  standalone: true,
  imports: [ReactiveFormsModule, MiSlider, MiFileUpload],
  templateUrl: './upload-panel.component.html',
  styleUrl: './upload-panel.component.css',
})
export class UploadPanelComponent {
  readonly threshold = new FormControl(80);
  onFiles(files: File[]): void { console.log('Selected files:', files.map((f) => f.name)); }
}`,
    angularCss: `.controls-stack { display: grid; gap: 20px; max-width: 480px; }`,
    reactTsx: `import { useState } from 'react';
import { MiFileUpload, MiSlider } from '@mimas-ui/react';

export function UploadPanel() {
  const [threshold, setThreshold] = useState(80);
  return (
    <div style={{ display: 'grid', gap: 20, maxWidth: 480 }}>
      <MiSlider label="ATS Score Threshold" min={40} max={100} value={threshold} unit="%" onChange={setThreshold} />
      <MiFileUpload label="Upload Resume" accept=".pdf,.docx" maxSizeMb={5} multiple onFilesChange={(files) => console.log(files)} />
    </div>
  );
}`,
    reactCss: `mi-file-upload::part(dropzone) { border-radius: 14px; }`,
    vueSfc: `<script setup lang="ts">
import { ref } from 'vue';
import { MiFileUpload, MiSlider } from '@mimas-ui/vue';

const threshold = ref(80);
</script>

<template>
  <div style="display:grid;gap:20px;max-width:480px;">
    <MiSlider v-model="threshold" label="ATS Score Threshold" :min="40" :max="100" unit="%" />
    <MiFileUpload label="Upload Resume" accept=".pdf,.docx" :max-size-mb="5" multiple />
  </div>
</template>`,
  },

  tagsButtonGroup: {
    angularHtml: `<div class="stack">
  <mi-tag-input
    [formControl]="skills"
    label="Target Skills"
    [suggestions]="['TypeScript', 'Angular', 'React', 'Vue 3', 'Node.js']"
    hint="Press Enter or comma to add a skill"
  />
  <mi-button-group attached>
    <mi-button variant="secondary">Day</mi-button>
    <mi-button variant="primary">Week</mi-button>
    <mi-button variant="secondary">Month</mi-button>
  </mi-button-group>
</div>`,
    angularTs: `import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MiButton, MiButtonGroup, MiTagInput } from '@mimas-ui/angular';

@Component({
  selector: 'app-skills-toolbar',
  standalone: true,
  imports: [ReactiveFormsModule, MiTagInput, MiButtonGroup, MiButton],
  templateUrl: './skills-toolbar.component.html',
  styleUrl: './skills-toolbar.component.css',
})
export class SkillsToolbarComponent {
  readonly skills = new FormControl(['TypeScript', 'Angular']);
}`,
    angularCss: `.stack { display: grid; gap: 18px; max-width: 480px; }`,
    reactTsx: `import { useState } from 'react';
import { MiButton, MiButtonGroup, MiTagInput } from '@mimas-ui/react';

export function SkillsToolbar() {
  const [skills, setSkills] = useState(['TypeScript', 'React']);
  const [range, setRange] = useState('week');

  return (
    <div style={{ display: 'grid', gap: 18, maxWidth: 480 }}>
      <MiTagInput label="Target Skills" value={skills} suggestions={['Angular', 'Vue 3', 'Node.js', 'ECharts']} onChange={setSkills} />
      <MiButtonGroup attached>
        <MiButton variant={range === 'day' ? 'primary' : 'secondary'} onClick={() => setRange('day')}>Day</MiButton>
        <MiButton variant={range === 'week' ? 'primary' : 'secondary'} onClick={() => setRange('week')}>Week</MiButton>
        <MiButton variant={range === 'month' ? 'primary' : 'secondary'} onClick={() => setRange('month')}>Month</MiButton>
      </MiButtonGroup>
    </div>
  );
}`,
    reactCss: `mi-button-group { width: fit-content; }`,
    vueSfc: `<script setup lang="ts">
import { ref } from 'vue';
import { MiButton, MiButtonGroup, MiTagInput } from '@mimas-ui/vue';

const skills = ref(['TypeScript', 'Vue 3']);
const range = ref('week');
</script>

<template>
  <div style="display:grid;gap:18px;max-width:480px;">
    <MiTagInput v-model="skills" label="Target Skills" :suggestions="['Angular', 'React', 'Node.js']" />
    <MiButtonGroup attached>
      <MiButton :variant="range === 'day' ? 'primary' : 'secondary'" @click="range = 'day'">Day</MiButton>
      <MiButton :variant="range === 'week' ? 'primary' : 'secondary'" @click="range = 'week'">Week</MiButton>
      <MiButton :variant="range === 'month' ? 'primary' : 'secondary'" @click="range = 'month'">Month</MiButton>
    </MiButtonGroup>
  </div>
</template>`,
  },

  chartsAdvanced: {
    angularHtml: `<div class="charts-grid">
  <mi-pie-chart chartTitle="Traffic Split" variant="donut" centerLabel="Total" unit="%" [data]="pieData" />
  <mi-activity-rings-chart chartTitle="Daily Activity Rings" [rings]="rings" />
  <mi-candlestick-chart chartTitle="MIMAS / USD (OHLC)" [data]="stockData" showMa zoomable />
  <mi-bar-chart chartTitle="Revenue by Quarter" [labels]="['Q1','Q2','Q3','Q4']" [series]="barSeries" stacked unit="k" />
</div>`,
    angularTs: `import { Component } from '@angular/core';
import {
  MiActivityRingsChart,
  MiBarChart,
  MiCandlestickChart,
  MiPieChart,
  type MiActivityRingItem,
  type MiBarSeries,
  type MiCandlestickDatum,
  type MiPieDatum,
} from '@mimas-ui/angular';

@Component({
  selector: 'app-market-dashboard',
  standalone: true,
  imports: [MiPieChart, MiActivityRingsChart, MiCandlestickChart, MiBarChart],
  templateUrl: './market-dashboard.component.html',
  styleUrl: './market-dashboard.component.css',
})
export class MarketDashboardComponent {
  readonly pieData: MiPieDatum[] = [
    { name: 'Angular', value: 42 },
    { name: 'React', value: 36 },
    { name: 'Vue 3', value: 22 },
  ];
  readonly rings: MiActivityRingItem[] = [
    { label: 'Core', value: 92, max: 100 },
    { label: 'Charts', value: 84, max: 100 },
    { label: 'A11y', value: 98, max: 100 },
  ];
  readonly stockData: MiCandlestickDatum[] = [
    { date: 'Mon', open: 142, close: 151, low: 139, high: 154 },
    { date: 'Tue', open: 151, close: 148, low: 145, high: 156 },
    { date: 'Wed', open: 148, close: 162, low: 147, high: 165 },
  ];
  readonly barSeries: MiBarSeries[] = [
    { name: 'Web', data: [40, 58, 72, 91] },
    { name: 'Mobile', data: [24, 38, 49, 64] },
  ];
}`,
    angularCss: `.charts-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));\n  gap: 20px;\n}`,
    reactTsx: `import {
  MiActivityRingsChart,
  MiBarChart,
  MiCandlestickChart,
  MiLineChart,
  MiPieChart,
  MiSparklineChart,
} from '@mimas-ui/react';

export function MarketDashboard() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20 }}>
      <MiPieChart chartTitle="Framework Adoption" variant="donut" centerLabel="Total" unit="%" data={[{ name: 'Angular', value: 42 }, { name: 'React', value: 36 }, { name: 'Vue 3', value: 22 }]} />
      <MiActivityRingsChart chartTitle="System Rings" rings={[{ label: 'Core', value: 92 }, { label: 'Charts', value: 84 }, { label: 'A11y', value: 98 }]} />
      <MiCandlestickChart chartTitle="MIMAS / USD" showMa zoomable data={[{ date: 'Mon', open: 142, close: 151, low: 139, high: 154 }, { date: 'Tue', open: 151, close: 148, low: 145, high: 156 }, { date: 'Wed', open: 148, close: 162, low: 147, high: 165 }]} />
      <MiLineChart chartTitle="Latency Trend" labels={['Mon', 'Tue', 'Wed', 'Thu']} series={[{ name: 'P95', data: [120, 98, 86, 74] }]} benchmark={90} unit="ms" />
      <MiBarChart chartTitle="Channel Growth" labels={['Q1', 'Q2', 'Q3', 'Q4']} series={[{ name: 'Web', data: [40, 58, 72, 91] }, { name: 'Mobile', data: [24, 38, 49, 64] }]} stacked unit="k" />
      <MiSparklineChart data={[12, 18, 15, 24, 29, 34]} autoTrendColor />
    </div>
  );
}`,
    reactCss: `mi-sparkline-chart { max-width: 140px; }`,
    vueSfc: `<script setup lang="ts">
import { MiActivityRingsChart, MiCandlestickChart, MiPieChart, MiSparklineChart } from '@mimas-ui/vue';

const pieData = [
  { name: 'Angular', value: 42 },
  { name: 'React', value: 36 },
  { name: 'Vue 3', value: 22 },
];
const rings = [
  { label: 'Core', value: 92 },
  { label: 'Charts', value: 84 },
  { label: 'A11y', value: 98 },
];
const stock = [
  { date: 'Mon', open: 142, close: 151, low: 139, high: 154 },
  { date: 'Tue', open: 151, close: 148, low: 145, high: 156 },
  { date: 'Wed', open: 148, close: 162, low: 147, high: 165 },
];
</script>

<template>
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(300px, 1fr));gap:20px;">
    <MiPieChart chart-title="Framework Adoption" variant="donut" center-label="Total" unit="%" :data="pieData" />
    <MiActivityRingsChart chart-title="System Rings" :rings="rings" />
    <MiCandlestickChart chart-title="MIMAS / USD" :data="stock" show-ma zoomable />
    <MiSparklineChart :data="[12, 18, 15, 24, 29, 34]" auto-trend-color />
  </div>
</template>`,
  },

  tableEnterprise: {
    angularHtml: `<mi-table
  [columns]="columns"
  [rows]="treeRows"
  childrenKey="children"
  defaultExpandAll
  stickyHeader
  maxHeight="340px"
  responsive="scroll"
  columnToggle
  exportable
  striped
/>`,
    angularTs: `import { Component } from '@angular/core';
import { MiTable, type MiTableColumn } from '@mimas-ui/angular';

@Component({
  selector: 'app-enterprise-grid',
  standalone: true,
  imports: [MiTable],
  templateUrl: './enterprise-grid.component.html',
  styleUrl: './enterprise-grid.component.css',
})
export class EnterpriseGridComponent {
  readonly columns: MiTableColumn[] = [
    { key: 'name', label: 'Service / Module', pin: 'left', minWidth: '210px', sortable: true },
    { key: 'region', label: 'Region', minWidth: '130px' },
    { key: 'trend', label: '7-Day Trend', type: 'sparkline', sparklineAutoColor: true, minWidth: '160px' },
    { key: 'latency', label: 'P95 Latency', type: 'number', suffix: ' ms', align: 'right', minWidth: '120px' },
    { key: 'status', label: 'Status', type: 'badge', pin: 'right', minWidth: '110px' },
  ];

  readonly treeRows = [
    {
      id: 'core',
      name: '@mimas-ui Platform',
      region: 'Global Edge',
      trend: [42, 48, 52, 61, 68, 76],
      latency: 28,
      status: 'stable',
      children: [
        { id: 'elements', name: '@mimas-ui/elements', region: 'US-East', trend: [22, 26, 29, 34, 38, 44], latency: 18, status: 'stable' },
        { id: 'charts', name: '@mimas-ui/charts', region: 'EU-West', trend: [18, 22, 20, 27, 31, 39], latency: 24, status: 'stable' },
      ],
    },
  ];
}`,
    angularCss: `mi-table::part(base) { border-radius: 14px; }`,
    reactTsx: `import { MiTable, type MiTableColumn } from '@mimas-ui/react';

const COLUMNS: MiTableColumn[] = [
  { key: 'name', label: 'Service / Module', pin: 'left', minWidth: '210px', sortable: true },
  { key: 'region', label: 'Region', minWidth: '130px' },
  { key: 'trend', label: '7-Day Trend', type: 'sparkline', sparklineAutoColor: true, minWidth: '160px' },
  { key: 'latency', label: 'P95 Latency', type: 'number', suffix: ' ms', align: 'right', minWidth: '120px' },
  { key: 'status', label: 'Status', type: 'badge', pin: 'right', minWidth: '110px' },
];

const ROWS = [
  {
    id: 'core',
    name: '@mimas-ui Platform',
    region: 'Global Edge',
    trend: [42, 48, 52, 61, 68, 76],
    latency: 28,
    status: 'stable',
    children: [
      { id: 'elements', name: '@mimas-ui/elements', region: 'US-East', trend: [22, 26, 29, 34, 38, 44], latency: 18, status: 'stable' },
      { id: 'charts', name: '@mimas-ui/charts', region: 'EU-West', trend: [18, 22, 20, 27, 31, 39], latency: 24, status: 'stable' },
    ],
  },
];

export function EnterpriseGrid() {
  return (
    <MiTable
      columns={COLUMNS}
      rows={ROWS}
      childrenKey="children"
      defaultExpandAll
      stickyHeader
      maxHeight="340px"
      responsive="scroll"
      columnToggle
      exportable
      striped
    />
  );
}`,
    reactCss: `mi-table::part(base) { border-radius: 14px; }`,
    vueSfc: `<script setup lang="ts">
import { MiTable, type MiTableColumn } from '@mimas-ui/vue';

const columns: MiTableColumn[] = [
  { key: 'name', label: 'Service / Module', pin: 'left', minWidth: '210px', sortable: true },
  { key: 'region', label: 'Region', minWidth: '130px' },
  { key: 'trend', label: '7-Day Trend', type: 'sparkline', sparklineAutoColor: true, minWidth: '160px' },
  { key: 'latency', label: 'P95 Latency', type: 'number', suffix: ' ms', align: 'right', minWidth: '120px' },
  { key: 'status', label: 'Status', type: 'badge', pin: 'right', minWidth: '110px' },
];

const rows = [
  {
    id: 'core',
    name: '@mimas-ui Platform',
    region: 'Global Edge',
    trend: [42, 48, 52, 61, 68, 76],
    latency: 28,
    status: 'stable',
    children: [
      { id: 'elements', name: '@mimas-ui/elements', region: 'US-East', trend: [22, 26, 29, 34, 38, 44], latency: 18, status: 'stable' },
      { id: 'charts', name: '@mimas-ui/charts', region: 'EU-West', trend: [18, 22, 20, 27, 31, 39], latency: 24, status: 'stable' },
    ],
  },
];
</script>

<template>
    <MiTable
    :columns="columns"
    :rows="rows"
    children-key="children"
    default-expand-all
    sticky-header
    max-height="340px"
    responsive="scroll"
    column-toggle
    exportable
    striped
  />
</template>`,
  },

  menusPopover: {
    angularHtml: `<div class="toolbar">
  <mi-popover [open]="filterOpen()" title="Filter Frameworks" width="320px" closable (miOpenChange)="filterOpen.set($event.detail.open)">
    <mi-button slot="trigger" variant="secondary">Filters ({{ frameworks().length }})</mi-button>
    <mi-select
      label="Frameworks"
      multiple
      searchable
      selectAll
      [options]="options"
      [values]="frameworks()"
      (miValuesChange)="frameworks.set($event.detail.values)"
    />
    <div slot="footer" class="actions">
      <mi-button size="sm" variant="primary" (miClick)="apply()">Apply</mi-button>
    </div>
  </mi-popover>

  <mi-dropdown-menu [items]="menuItems" (miSelect)="onAction($event.detail.id)">
    <mi-button slot="trigger" variant="primary">Actions ▾</mi-button>
  </mi-dropdown-menu>
</div>`,
    angularTs: `import { Component, signal } from '@angular/core';
import {
  MiButton,
  MiDropdownMenu,
  MiPopover,
  MiSelect,
  miToast,
  type MiMenuItem,
  type MiSelectOption,
} from '@mimas-ui/angular';

@Component({
  selector: 'app-filter-bar',
  standalone: true,
  imports: [MiPopover, MiDropdownMenu, MiSelect, MiButton],
  templateUrl: './filter-bar.component.html',
  styleUrl: './filter-bar.component.css',
})
export class FilterBarComponent {
  readonly filterOpen = signal(false);
  readonly frameworks = signal<string[]>(['angular', 'react']);
  readonly options: MiSelectOption[] = [
    { value: 'angular', label: 'Angular 19' },
    { value: 'react', label: 'React 19' },
    { value: 'vue', label: 'Vue 3' },
  ];
  readonly menuItems: MiMenuItem[] = [
    { id: 'new', label: 'New Spec', shortcut: '⌘N' },
    { id: 'sync', type: 'checkbox', label: 'Auto-sync', checked: true },
    { id: 'sep', type: 'separator' },
    { id: 'archive', label: 'Archive', danger: true },
  ];

  apply(): void {
    this.filterOpen.set(false);
    void miToast.promise(
      new Promise((r) => setTimeout(r, 800)),
      { loading: 'Applying filters...', success: 'Filters synced!', error: 'Sync failed' },
      { sound: true }
    );
  }

  onAction(id: string): void {
    miToast.info('Action Triggered', id);
  }
}`,
    angularCss: `.toolbar { display: flex; gap: 12px; align-items: center; }\n.actions { display: flex; justify-content: flex-end; }`,
    reactTsx: `import { useState } from 'react';
import {
  MiButton,
  MiDropdownMenu,
  MiPopover,
  MiSelect,
  miToast,
  type MiMenuItem,
  type MiSelectOption,
} from '@mimas-ui/react';

const OPTIONS: MiSelectOption[] = [
  { value: 'angular', label: 'Angular 19' },
  { value: 'react', label: 'React 19' },
  { value: 'vue', label: 'Vue 3' },
];

const MENU_ITEMS: MiMenuItem[] = [
  { id: 'new', label: 'New Spec', shortcut: '⌘N' },
  { id: 'sync', type: 'checkbox', label: 'Auto-sync', checked: true },
  { id: 'sep', type: 'separator' },
  { id: 'archive', label: 'Archive', danger: true },
];

export function SmartFilterBar() {
  const [open, setOpen] = useState(false);
  const [frameworks, setFrameworks] = useState(['angular', 'react']);

  function apply() {
    setOpen(false);
    void miToast.promise(
      new Promise((r) => setTimeout(r, 800)),
      { loading: 'Applying filters...', success: 'Filters synced!', error: 'Sync failed' },
      { sound: true }
    );
  }

  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <MiPopover open={open} title="Filter Frameworks" width="320px" closable onOpenChange={setOpen}>
        <MiButton slot="trigger" variant="secondary">Filters ({frameworks.length})</MiButton>
        <MiSelect
          label="Frameworks"
          multiple
          searchable
          selectAll
          options={OPTIONS}
          values={frameworks}
          onValuesChange={setFrameworks}
        />
        <div slot="footer" style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <MiButton size="sm" variant="primary" onClick={apply}>Apply</MiButton>
        </div>
      </MiPopover>

      <MiDropdownMenu items={MENU_ITEMS} onSelect={(d) => miToast.info('Selected', d.id)}>
        <MiButton slot="trigger" variant="primary">Actions ▾</MiButton>
      </MiDropdownMenu>
    </div>
  );
}`,
    reactCss: `:root {\n  --mi-z-popover: 1300;\n}`,
    vueSfc: `<script setup lang="ts">
import { ref } from 'vue';
import { MiButton, MiDropdownMenu, MiPopover, MiSelect, miToast, type MiMenuItem } from '@mimas-ui/vue';

const open = ref(false);
const frameworks = ref<string[]>(['angular', 'react', 'vue']);
const options = [
  { value: 'angular', label: 'Angular 19' },
  { value: 'react', label: 'React 19' },
  { value: 'vue', label: 'Vue 3' },
];
const menuItems: MiMenuItem[] = [
  { id: 'new', label: 'New Spec', shortcut: '⌘N' },
  { id: 'sync', type: 'checkbox', label: 'Auto-sync', checked: true },
  { id: 'sep', type: 'separator' },
  { id: 'archive', label: 'Archive', danger: true },
];

function apply() {
  open.value = false;
  void miToast.promise(
    new Promise((r) => setTimeout(r, 800)),
    { loading: 'Applying filters...', success: 'Filters synced!', error: 'Sync failed' },
    { sound: true }
  );
}
</script>

<template>
  <div style="display: flex; gap: 12px; align-items: center;">
    <MiPopover v-model="open" title="Filter Frameworks" width="320px" closable>
      <template #trigger>
        <MiButton variant="secondary">Filters ({{ frameworks.length }})</MiButton>
      </template>
      <MiSelect v-model:values="frameworks" label="Frameworks" multiple searchable select-all :options="options" />
      <template #footer>
        <MiButton size="sm" variant="primary" @click="apply">Apply</MiButton>
      </template>
    </MiPopover>

    <MiDropdownMenu :items="menuItems" @select="(d) => miToast.info('Selected', d.id)">
      <template #trigger>
        <MiButton variant="primary">Actions ▾</MiButton>
      </template>
    </MiDropdownMenu>
  </div>
</template>`,
  },

  navigationCommand: {
    angularHtml: `<mi-nav-menu [sections]="sections" (miNavigate)="onNavigate($event)">
  <div slot="brand" class="brand">
    <span>Mimas</span>
    <mi-badge variant="primary" size="sm">Cloud</mi-badge>
  </div>
  <div slot="actions" class="actions">
    <mi-button size="sm" variant="secondary" (miClick)="paletteOpen.set(true)">⌘K Search</mi-button>
    <mi-avatar name="Rohit Nair" size="sm" status="online" />
  </div>
</mi-nav-menu>

<mi-breadcrumb [items]="crumbs" separator="chevron" [maxItems]="3" (miNavigate)="onCrumb($event)" />

<mi-stepper [steps]="steps" [active]="activeStep()" clickable (miStepClick)="activeStep.set($event.detail.index)" />
<mi-progress label="Onboarding" [value]="(activeStep() + 1) * 25" showValue />
<mi-progress variant="ring" [value]="(activeStep() + 1) * 25" showValue />

<mi-command-palette
  [open]="paletteOpen()"
  [items]="commands"
  (miOpenChange)="paletteOpen.set($event.detail.open)"
  (miSelect)="onCommand($event)"
/>`,
    angularTs: `import { Component, signal } from '@angular/core';
import {
  MiAvatar,
  MiBadge,
  MiBreadcrumb,
  MiButton,
  MiCommandPalette,
  MiNavMenu,
  MiProgress,
  MiStepper,
  miToast,
  type MiBreadcrumbItem,
  type MiCommandItem,
  type MiNavSection,
  type MiStepItem,
} from '@mimas-ui/angular';

@Component({
  selector: 'app-orbital-shell',
  standalone: true,
  imports: [MiNavMenu, MiBreadcrumb, MiStepper, MiProgress, MiCommandPalette, MiButton, MiBadge, MiAvatar],
  templateUrl: './orbital-shell.component.html',
  styleUrl: './orbital-shell.component.css',
})
export class OrbitalShellComponent {
  readonly paletteOpen = signal(false);
  readonly activeStep = signal(1);

  readonly sections: MiNavSection[] = [
    {
      id: 'developers',
      label: 'Developers',
      featured: [{ id: 'docs', label: 'Documentation', description: 'API guides & snippets' }],
      gridTitle: 'Guides by Product',
      gridItems: [{ id: 'fn', label: 'Functions' }, { id: 'db', label: 'Databases' }],
    },
    { id: 'pricing', label: 'Pricing' },
  ];

  readonly crumbs: MiBreadcrumbItem[] = [
    { label: 'Mimas Cloud' },
    { label: 'Developers' },
    { label: 'Guides' },
    { label: 'Functions' },
  ];

  readonly steps: MiStepItem[] = [
    { id: 'install', label: 'Install' },
    { id: 'tokens', label: 'Tokens' },
    { id: 'compose', label: 'Compose' },
    { id: 'launch', label: 'Launch' },
  ];

  readonly commands: MiCommandItem[] = [
    { id: 'new', label: 'Create Workspace', group: 'Actions', shortcut: ['⌘', 'N'] },
    {
      id: 'theme',
      label: 'Switch Theme',
      group: 'Preferences',
      children: [
        { id: 'light', label: 'Light Mode' },
        { id: 'dark', label: 'Dark Mode' },
      ],
    },
  ];

  onNavigate(e: CustomEvent<{ label: string }>): void {
    e.preventDefault();
    miToast.info('Navigated', e.detail.label);
  }

  onCrumb(e: CustomEvent<{ item: MiBreadcrumbItem }>): void {
    e.preventDefault();
    miToast.neutral('Breadcrumb', e.detail.item.label);
  }

  onCommand(e: CustomEvent<{ id: string }>): void {
    miToast.success('Command', e.detail.id);
  }
}`,
    angularCss: `.brand, .actions { display: inline-flex; align-items: center; gap: 8px; }`,
    reactTsx: `import { useState } from 'react';
import {
  MiAvatar,
  MiBadge,
  MiBreadcrumb,
  MiButton,
  MiCommandPalette,
  MiNavMenu,
  MiProgress,
  MiStepper,
  miToast,
  type MiCommandItem,
  type MiNavSection,
} from '@mimas-ui/react';

const SECTIONS: MiNavSection[] = [
  {
    id: 'developers',
    label: 'Developers',
    featured: [{ id: 'docs', label: 'Documentation', description: 'API guides & snippets' }],
    gridTitle: 'Guides by Product',
    gridItems: [{ id: 'fn', label: 'Functions' }, { id: 'db', label: 'Databases' }],
  },
  { id: 'pricing', label: 'Pricing' },
];

const COMMANDS: MiCommandItem[] = [
  { id: 'new', label: 'Create Workspace', group: 'Actions', shortcut: ['⌘', 'N'] },
  {
    id: 'theme',
    label: 'Switch Theme',
    group: 'Preferences',
    children: [{ id: 'light', label: 'Light Mode' }, { id: 'dark', label: 'Dark Mode' }],
  },
];

export function OrbitalShell() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [step, setStep] = useState(1);

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <MiNavMenu sections={SECTIONS} onNavigate={(d, e) => { e.preventDefault(); miToast.info('Nav', d.label); }}>
        <div slot="brand" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <strong>Mimas</strong>
          <MiBadge variant="primary" size="sm">Cloud</MiBadge>
        </div>
        <div slot="actions" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <MiButton size="sm" variant="secondary" onClick={() => setPaletteOpen(true)}>⌘K Search</MiButton>
          <MiAvatar name="Rohit Nair" size="sm" status="online" />
        </div>
      </MiNavMenu>

      <MiBreadcrumb
        separator="chevron"
        maxItems={3}
        items={[{ label: 'Cloud' }, { label: 'Developers' }, { label: 'Guides' }, { label: 'Functions' }]}
      />

      <MiStepper
        clickable
        active={step}
        steps={[{ id: '1', label: 'Install' }, { id: '2', label: 'Tokens' }, { id: '3', label: 'Ship' }]}
        onStepClick={(d) => setStep(d.index)}
      />

      <MiProgress label="Onboarding" value={Math.round(((step + 1) / 3) * 100)} showValue />
      <MiProgress variant="ring" value={Math.round(((step + 1) / 3) * 100)} showValue />

      <MiCommandPalette
        open={paletteOpen}
        items={COMMANDS}
        onOpenChange={setPaletteOpen}
        onSelect={(d) => miToast.success('Executed', d.item.label)}
      />
    </div>
  );
}`,
    reactCss: `mi-nav-menu::part(base) { border-radius: 14px; }`,
    vueSfc: `<script setup lang="ts">
import { ref } from 'vue';
import {
  MiAvatar,
  MiBadge,
  MiBreadcrumb,
  MiButton,
  MiCommandPalette,
  MiNavMenu,
  MiProgress,
  MiStepper,
  miToast,
  type MiCommandItem,
  type MiNavSection,
} from '@mimas-ui/vue';

const paletteOpen = ref(false);
const activeStep = ref(1);

const sections: MiNavSection[] = [
  {
    id: 'developers',
    label: 'Developers',
    featured: [{ id: 'docs', label: 'Documentation', description: 'API guides & snippets' }],
    gridTitle: 'Guides by Product',
    gridItems: [{ id: 'fn', label: 'Functions' }, { id: 'db', label: 'Databases' }],
  },
  { id: 'pricing', label: 'Pricing' },
];

const commands: MiCommandItem[] = [
  { id: 'new', label: 'Create Workspace', group: 'Actions', shortcut: ['⌘', 'N'] },
  {
    id: 'theme',
    label: 'Switch Theme',
    group: 'Preferences',
    children: [{ id: 'light', label: 'Light Mode' }, { id: 'dark', label: 'Dark Mode' }],
  },
];
</script>

<template>
  <div style="display: grid; gap: 16px;">
    <MiNavMenu :sections="sections" @navigate="(d, e) => { e.preventDefault(); miToast.info('Nav', d.label); }">
      <template #brand><strong>Mimas</strong> <MiBadge variant="primary" size="sm">Cloud</MiBadge></template>
      <template #actions>
        <MiButton size="sm" variant="secondary" @click="paletteOpen = true">⌘K Search</MiButton>
        <MiAvatar name="Rohit Nair" size="sm" status="online" />
      </template>
    </MiNavMenu>

    <MiBreadcrumb separator="chevron" :max-items="3" :items="[{ label: 'Cloud' }, { label: 'Developers' }, { label: 'Guides' }, { label: 'Functions' }]" />
    <MiStepper v-model:active="activeStep" clickable :steps="[{ id: '1', label: 'Install' }, { id: '2', label: 'Tokens' }, { id: '3', label: 'Ship' }]" />
    <MiProgress label="Onboarding" :value="Math.round(((activeStep + 1) / 3) * 100)" show-value />
    <MiProgress variant="ring" :value="Math.round(((activeStep + 1) / 3) * 100)" show-value />

    <MiCommandPalette v-model="paletteOpen" :items="commands" @select="(d) => miToast.success('Executed', d.item.label)" />
  </div>
</template>`,
  },

  calendarCrmTable: {
    angularHtml: `<div class="crm-stack">
  <mi-date-picker
    label="Filter Close Window"
    mode="range"
    [months]="2"
    [rangeStart]="start()"
    [rangeEnd]="end()"
    showPresets
    clearable
    (miChange)="onRangeChange($event)"
  />

  <mi-table
    [columns]="columns"
    [rows]="deals"
    [rowActions]="actions"
    groupBy="stage"
    showSummary
    selectable
    exportable
    (miRowAction)="onRowAction($event)"
  />
</div>`,
    angularTs: `import { Component, signal } from '@angular/core';
import {
  MiDatePicker,
  MiTable,
  miToast,
  type MiDatePickerChangeDetail,
  type MiTableColumn,
  type MiTableRowAction,
  type MiTableRowActionDetail,
} from '@mimas-ui/angular';

@Component({
  selector: 'app-crm-pipeline',
  standalone: true,
  imports: [MiDatePicker, MiTable],
  templateUrl: './crm-pipeline.component.html',
  styleUrl: './crm-pipeline.component.css',
})
export class CrmPipelineComponent {
  readonly start = signal('2026-12-01');
  readonly end = signal('2026-12-31');

  readonly columns: MiTableColumn[] = [
    { key: 'account', label: 'Account', sortable: true, aggregate: 'count' },
    { key: 'owner', label: 'Owner', type: 'avatar' },
    { key: 'value', label: 'ARR', type: 'currency', currency: 'USD', align: 'right', aggregate: 'sum' },
    { key: 'probability', label: 'Win Prob.', type: 'segmented', aggregate: 'avg' },
    { key: 'priority', label: 'Priority', type: 'priority' },
  ];

  readonly deals = [
    { id: '1', stage: 'Negotiation', account: 'Aether Cloud', owner: { name: 'Maya Lin', subtitle: 'Enterprise AE' }, value: 148000, probability: 85, priority: 'urgent' },
    { id: '2', stage: 'Won', account: 'Helios Robotics', owner: { name: 'Rohit Nair', subtitle: 'Founder' }, value: 92000, probability: 100, priority: 'high' },
  ];

  readonly actions: MiTableRowAction[] = [
    { id: 'edit', label: 'Edit Deal', shortcut: 'E' },
    { id: 'archive', label: 'Archive', danger: true },
  ];

  onRangeChange(e: CustomEvent<MiDatePickerChangeDetail>): void {
    this.start.set(e.detail.rangeStart);
    this.end.set(e.detail.rangeEnd);
  }

  onRowAction(e: CustomEvent<MiTableRowActionDetail>): void {
    miToast.info(e.detail.action.label, String(e.detail.row['account']));
  }
}`,
    angularCss: `.crm-stack { display: grid; gap: 16px; }`,
    reactTsx: `import { useState } from 'react';
import {
  MiDatePicker,
  MiTable,
  miToast,
  type MiTableColumn,
  type MiTableRowAction,
} from '@mimas-ui/react';

const COLUMNS: MiTableColumn[] = [
  { key: 'account', label: 'Account', sortable: true, aggregate: 'count' },
  { key: 'owner', label: 'Owner', type: 'avatar' },
  { key: 'value', label: 'ARR', type: 'currency', currency: 'USD', align: 'right', aggregate: 'sum' },
  { key: 'probability', label: 'Win Prob.', type: 'segmented', aggregate: 'avg' },
  { key: 'priority', label: 'Priority', type: 'priority' },
];

const DEALS = [
  { id: '1', stage: 'Negotiation', account: 'Aether Cloud', owner: { name: 'Maya Lin', subtitle: 'Enterprise AE' }, value: 148000, probability: 85, priority: 'urgent' },
  { id: '2', stage: 'Won', account: 'Helios Robotics', owner: { name: 'Rohit Nair', subtitle: 'Founder' }, value: 92000, probability: 100, priority: 'high' },
];

const ACTIONS: MiTableRowAction[] = [
  { id: 'edit', label: 'Edit Deal', shortcut: 'E' },
  { id: 'archive', label: 'Archive', danger: true },
];

export function CrmPipeline() {
  const [range, setRange] = useState({ start: '2026-12-01', end: '2026-12-31' });

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <MiDatePicker
        label="Filter Close Window"
        mode="range"
        months={2}
        rangeStart={range.start}
        rangeEnd={range.end}
        showPresets
        clearable
        onChange={(d) => setRange({ start: d.rangeStart, end: d.rangeEnd })}
      />
      <MiTable
        columns={COLUMNS}
        rows={DEALS}
        rowActions={ACTIONS}
        groupBy="stage"
        showSummary
        selectable
        exportable
        onRowAction={(d) => miToast.info(d.action.label, String(d.row.account))}
      />
    </div>
  );
}`,
    reactCss: `mi-table::part(tfoot) { font-weight: 600; }`,
    vueSfc: `<script setup lang="ts">
import { ref } from 'vue';
import { MiDatePicker, MiTable, miToast, type MiTableColumn, type MiTableRowAction } from '@mimas-ui/vue';

const start = ref('2026-12-01');
const end = ref('2026-12-31');

const columns: MiTableColumn[] = [
  { key: 'account', label: 'Account', sortable: true, aggregate: 'count' },
  { key: 'owner', label: 'Owner', type: 'avatar' },
  { key: 'value', label: 'ARR', type: 'currency', currency: 'USD', align: 'right', aggregate: 'sum' },
  { key: 'probability', label: 'Win Prob.', type: 'segmented', aggregate: 'avg' },
  { key: 'priority', label: 'Priority', type: 'priority' },
];

const deals = [
  { id: '1', stage: 'Negotiation', account: 'Aether Cloud', owner: { name: 'Maya Lin', subtitle: 'Enterprise AE' }, value: 148000, probability: 85, priority: 'urgent' },
  { id: '2', stage: 'Won', account: 'Helios Robotics', owner: { name: 'Rohit Nair', subtitle: 'Founder' }, value: 92000, probability: 100, priority: 'high' },
];

const actions: MiTableRowAction[] = [
  { id: 'edit', label: 'Edit Deal', shortcut: 'E' },
  { id: 'archive', label: 'Archive', danger: true },
];
</script>

<template>
  <div style="display: grid; gap: 16px;">
    <MiDatePicker v-model:range-start="start" v-model:range-end="end" mode="range" :months="2" label="Filter Close Window" show-presets clearable />
    <MiTable :columns="columns" :rows="deals" :row-actions="actions" group-by="stage" show-summary selectable exportable @row-action="(d) => miToast.info(d.action.label, String(d.row.account))" />
  </div>
</template>`,
  },

  aiStudio: {
    angularHtml: `<div class="ai-studio">
  <mi-task-list heading="Agent Pipeline" [tasks]="tasks()" />
  <mi-conversation [messages]="messages()" maxHeight="320px" />
  <mi-ai-composer
    [models]="models"
    [slashCommands]="slashCommands"
    [streaming]="streaming()"
    (miSubmit)="onSubmit($event)"
    (miStop)="streaming.set(false)"
  />
  <mi-question-card
    stepLabel="Step 1"
    question="Choose deployment target"
    [options]="questionOptions"
    (miSubmit)="onAnswer($event)"
  />
  <mi-ai-editor
    #editor
    label="Draft Spec"
    [value]="draft()"
    (miAiRequest)="onAiRewrite($event, editor)"
  />
</div>`,
    angularTs: `import { Component, signal } from '@angular/core';
import {
  MiAiComposer,
  MiAiEditor,
  MiConversation,
  MiQuestionCard,
  MiTaskList,
  miToast,
  type MiAiComposerSubmitDetail,
  type MiAiEditorRequestDetail,
  type MiConversationMessage,
  type MiQuestionChangeDetail,
  type MiTaskItem,
} from '@mimas-ui/angular';

@Component({
  selector: 'app-ai-studio',
  standalone: true,
  imports: [MiTaskList, MiConversation, MiAiComposer, MiQuestionCard, MiAiEditor],
  templateUrl: './ai-studio.component.html',
  styleUrl: './ai-studio.component.css',
})
export class AiStudioComponent {
  readonly streaming = signal(false);
  readonly draft = signal('<p>Select any text to launch <strong>Ask AI</strong>.</p>');

  readonly tasks = signal<MiTaskItem[]>([
    { id: '1', label: 'Parse tokens', status: 'completed' },
    { id: '2', label: 'Audit WCAG AA', status: 'active', progress: 80 },
  ]);

  readonly messages = signal<MiConversationMessage[]>([
    { id: 'm1', role: 'assistant', content: 'Ready in orbit! Type `/` for slash skills.' },
  ]);

  readonly models = [{ id: 'gemini', label: 'Gemini 3.5 Flash-Lite' }];
  readonly slashCommands = [{ id: 'review', label: 'review', description: 'Run PR review' }];
  readonly questionOptions = [
    { id: 'render', label: 'Render Cloud' },
    { id: 'vercel', label: 'Vercel Edge' },
  ];

  onSubmit(e: CustomEvent<MiAiComposerSubmitDetail>): void {
    this.messages.update((list) => [...list, { id: String(Date.now()), role: 'user', content: e.detail.value }]);
  }

  onAnswer(e: CustomEvent<MiQuestionChangeDetail>): void {
    miToast.success('Saved', e.detail.customText || e.detail.selectedIds.join(', '));
  }

  onAiRewrite(e: CustomEvent<MiAiEditorRequestDetail>, editor: MiAiEditor): void {
    editor.replaceSelection(\`\${e.detail.selectedText} (polished)\`);
  }
}`,
    angularCss: `.ai-studio { display: grid; gap: 16px; }`,
    reactTsx: `import { useRef, useState } from 'react';
import {
  MiAiComposer,
  MiAiEditor,
  MiConversation,
  MiQuestionCard,
  MiTaskList,
  miToast,
  type MiAiEditorElement,
  type MiConversationMessage,
  type MiTaskItem,
} from '@mimas-ui/react';

const TASKS: MiTaskItem[] = [
  { id: '1', label: 'Parse tokens', status: 'completed' },
  { id: '2', label: 'Audit WCAG AA', status: 'active', progress: 80 },
];

export function AiStudio() {
  const editorRef = useRef<MiAiEditorElement | null>(null);
  const [messages, setMessages] = useState<MiConversationMessage[]>([
    { id: 'm1', role: 'assistant', content: 'Ready in orbit! Type \`/\` for slash skills.' },
  ]);

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <MiTaskList heading="Agent Pipeline" tasks={TASKS} />
      <MiConversation messages={messages} maxHeight="320px" />
      <MiAiComposer
        models={[{ id: 'gemini', label: 'Gemini 3.5 Flash-Lite' }]}
        slashCommands={[{ id: 'review', label: 'review', description: 'Run PR audit' }]}
        onSubmit={(d) => setMessages((m) => [...m, { id: String(Date.now()), role: 'user', content: d.value }])}
      />
      <MiQuestionCard
        stepLabel="Step 1"
        question="Choose deployment target"
        options={[{ id: 'render', label: 'Render Cloud' }, { id: 'vercel', label: 'Vercel Edge' }]}
        onSubmit={(d) => miToast.success('Saved', d.customText || d.selectedIds.join(', '))}
      />
      <MiAiEditor
        ref={editorRef}
        label="Draft Spec"
        value="<p>Select any text to launch <strong>Ask AI</strong>.</p>"
        onAiRequest={(d) => editorRef.current?.replaceSelection(\`\${d.selectedText} (polished)\`)}
      />
    </div>
  );
}`,
    reactCss: `mi-conversation::part(base) { border-radius: 16px; }`,
    vueSfc: `<script setup lang="ts">
import { ref } from 'vue';
import { MiAiComposer, MiAiEditor, MiConversation, MiQuestionCard, MiTaskList, miToast, type MiConversationMessage, type MiTaskItem } from '@mimas-ui/vue';

const tasks = ref<MiTaskItem[]>([
  { id: '1', label: 'Parse tokens', status: 'completed' },
  { id: '2', label: 'Audit WCAG AA', status: 'active', progress: 80 },
]);
const messages = ref<MiConversationMessage[]>([
  { id: 'm1', role: 'assistant', content: 'Ready in orbit! Type \`/\` for slash skills.' },
]);
const draft = ref('<p>Select any text to launch <strong>Ask AI</strong>.</p>');
const editorRef = ref<InstanceType<typeof MiAiEditor> | null>(null);
</script>

<template>
  <div style="display: grid; gap: 16px;">
    <MiTaskList heading="Agent Pipeline" :tasks="tasks" />
    <MiConversation :messages="messages" max-height="320px" />
    <MiAiComposer
      :models="[{ id: 'gemini', label: 'Gemini 3.5 Flash-Lite' }]"
      :slash-commands="[{ id: 'review', label: 'review', description: 'Run PR audit' }]"
      @submit="(d) => (messages = [...messages, { id: String(Date.now()), role: 'user', content: d.value }])"
    />
    <MiQuestionCard
      step-label="Step 1"
      question="Choose deployment target"
      :options="[{ id: 'render', label: 'Render Cloud' }, { id: 'vercel', label: 'Vercel Edge' }]"
      @submit="(d) => miToast.success('Saved', d.customText || d.selectedIds.join(', '))"
    />
    <MiAiEditor
      ref="editorRef"
      v-model="draft"
      label="Draft Spec"
      @ai-request="(d) => editorRef?.replaceSelection(\`\${d.selectedText} (polished)\`)"
    />
  </div>
</template>`,
  },

  specialists: {
    angularHtml: `<div class="m5-stack">
  <mi-qr-code
    #qr
    [value]="shareUrl"
    variant="rounded"
    [size]="200"
    downloadable
    caption="Scan in Light or Dark mode"
  />

  <mi-signature-pad
    [formControl]="signatureCtrl"
    label="Authorized Signature"
    approveLabel="Sign & Approve"
    (miApprove)="onApprove($event)"
  />

  <mi-kanban
    [columns]="columns"
    [cards]="cards"
    mobileView="tabs"
    (cardsChange)="cards = $event"
    (miCardClick)="onInspect($event)"
  />
</div>`,
    angularTs: `import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import {
  MiKanban,
  MiQrCode,
  MiSignaturePad,
  miToast,
  type MiKanbanCard,
  type MiKanbanColumn,
  type MiSignatureApproveDetail,
} from '@mimas-ui/angular';

@Component({
  selector: 'app-specialists-demo',
  standalone: true,
  imports: [ReactiveFormsModule, MiQrCode, MiSignaturePad, MiKanban],
  templateUrl: './specialists-demo.component.html',
})
export class SpecialistsDemoComponent {
  shareUrl = 'https://mimasui.dev/components/specialists';
  signatureCtrl = new FormControl('');

  columns: MiKanbanColumn[] = [
    { id: 'todo', title: 'To Do', accent: '#64748B' },
    { id: 'doing', title: 'In Progress', accent: '#7C3AED', limit: 2 },
    { id: 'done', title: 'Shipped', accent: '#10B981' },
  ];

  cards: MiKanbanCard[] = [
    { id: 'c1', columnId: 'todo', title: 'Ship ISO QR Generator', priority: 'high', tags: [{ label: 'QR', tone: 'primary' }] },
    { id: 'c2', columnId: 'doing', title: 'Test Retina Signature Pad', priority: 'medium', dueDate: '2026-12-25' },
  ];

  onApprove(e: CustomEvent<MiSignatureApproveDetail>) {
    miToast.success('Signature Saved', \`Captured via \${e.detail.mode} mode.\`);
  }

  onInspect(e: CustomEvent<{ card: MiKanbanCard }>) {
    miToast.info('Selected Card', e.detail.card.title);
  }
}`,
    angularCss: `.m5-stack { display: grid; gap: 18px; }`,
    reactTsx: `import { useState } from 'react';
import {
  MiKanban,
  MiQrCode,
  MiSignaturePad,
  miToast,
  type MiKanbanCard,
  type MiKanbanColumn,
} from '@mimas-ui/react';

const COLUMNS: MiKanbanColumn[] = [
  { id: 'todo', title: 'To Do', accent: '#64748B' },
  { id: 'doing', title: 'In Progress', accent: '#7C3AED', limit: 2 },
  { id: 'done', title: 'Shipped', accent: '#10B981' },
];

export function SpecialistsDemo() {
  const [cards, setCards] = useState<MiKanbanCard[]>([
    { id: 'c1', columnId: 'todo', title: 'Ship ISO QR Generator', priority: 'high', tags: [{ label: 'QR', tone: 'primary' }] },
    { id: 'c2', columnId: 'doing', title: 'Test Retina Signature Pad', priority: 'medium', dueDate: '2026-12-25' },
  ]);

  return (
    <div style={{ display: 'grid', gap: 18 }}>
      <MiQrCode
        value="https://mimasui.dev/components/specialists"
        variant="rounded"
        size={200}
        downloadable
        caption="Scan in Light or Dark mode"
      />
      <MiSignaturePad
        label="Authorized Signature"
        approveLabel="Sign & Approve"
        onApprove={(d) => miToast.success('Signature Saved', \`Captured via \${d.mode} mode.\`)}
      />
      <MiKanban
        columns={COLUMNS}
        cards={cards}
        mobileView="tabs"
        onCardMove={(d) => setCards(d.cards)}
        onCardClick={(d) => miToast.info('Selected Card', d.card.title)}
      />
    </div>
  );
}`,
    reactCss: `mi-qr-code::part(frame) { border-radius: 16px; }`,
    vueSfc: `<script setup lang="ts">
import { ref } from 'vue';
import {
  MiKanban,
  MiQrCode,
  MiSignaturePad,
  miToast,
  type MiKanbanCard,
  type MiKanbanColumn,
} from '@mimas-ui/vue';

const signature = ref('');
const columns: MiKanbanColumn[] = [
  { id: 'todo', title: 'To Do', accent: '#64748B' },
  { id: 'doing', title: 'In Progress', accent: '#7C3AED', limit: 2 },
  { id: 'done', title: 'Shipped', accent: '#10B981' },
];
const cards = ref<MiKanbanCard[]>([
  { id: 'c1', columnId: 'todo', title: 'Ship ISO QR Generator', priority: 'high', tags: [{ label: 'QR', tone: 'primary' }] },
  { id: 'c2', columnId: 'doing', title: 'Test Retina Signature Pad', priority: 'medium', dueDate: '2026-12-25' },
]);
</script>

<template>
  <div style="display: grid; gap: 18px;">
    <MiQrCode
      value="https://mimasui.dev/components/specialists"
      variant="rounded"
      :size="200"
      downloadable
      caption="Scan in Light or Dark mode"
    />
    <MiSignaturePad
      v-model="signature"
      label="Authorized Signature"
      approve-label="Sign & Approve"
      @approve="(d) => miToast.success('Signature Saved', \`Captured via \${d.mode} mode.\`)"
    />
    <MiKanban
      v-model:cards="cards"
      :columns="columns"
      mobile-view="tabs"
      @card-click="(d) => miToast.info('Selected Card', d.card.title)"
    />
  </div>
</template>`,
  },

  saasAiBlocks: {
    angularHtml: `<div class="m6-grid">
  <div class="m6-kpi-row">
    <mi-stat-card label="ATS Readiness" value="92%" delta="+14.2%" trend="up" comparison="vs baseline" variant="elevated">
      <mi-badge slot="icon" variant="success" size="sm">Ready</mi-badge>
      <mi-sparkline-chart slot="chart" variant="area" [data]="[62, 71, 79, 85, 92]" autoTrendColor height="48px" />
    </mi-stat-card>
    <div class="m6-copy-bar">
      <code>npm install @mimas-ui/angular @mimas-ui/tokens</code>
      <mi-copy-button value="npm install @mimas-ui/angular @mimas-ui/tokens" label="Copy" sound />
      <mi-kbd [keys]="['⌘', 'K']" />
    </div>
  </div>

  <mi-split-pane [(position)]="splitPos" height="420px">
    <div slot="start" class="pane">
      <mi-timeline [items]="roadmap" clickable (miItemClick)="onStep($event)" />
    </div>
    <div slot="end" class="pane">
      <mi-diff-viewer
        filename="resume.md"
        originalLabel="Original"
        modifiedLabel="AI Rewrite"
        [original]="beforeText"
        [modified]="afterText"
      />
    </div>
  </mi-split-pane>

  <mi-empty-state icon="sparkles" title="No analyses yet" description="Upload a PDF resume to generate your 4-week prep plan.">
    <mi-button slot="actions" variant="primary" size="sm">Upload Resume</mi-button>
  </mi-empty-state>
</div>`,
    angularTs: `import { Component, signal } from '@angular/core';
import {
  MiBadge,
  MiButton,
  MiCopyButton,
  MiDiffViewer,
  MiEmptyState,
  MiKbd,
  MiSparklineChart,
  MiSplitPane,
  MiStatCard,
  MiTimeline,
  type MiTimelineItem,
} from '@mimas-ui/angular';

@Component({
  selector: 'app-saas-workbench',
  standalone: true,
  imports: [
    MiStatCard,
    MiSparklineChart,
    MiBadge,
    MiCopyButton,
    MiKbd,
    MiSplitPane,
    MiTimeline,
    MiDiffViewer,
    MiEmptyState,
    MiButton,
  ],
  templateUrl: './saas-workbench.component.html',
  styleUrl: './saas-workbench.component.css',
})
export class SaasWorkbenchComponent {
  readonly splitPos = signal(42);
  readonly beforeText = '• Worked on frontend UI components';
  readonly afterText = '• Engineered 65 zero-override Web Components across Angular 19, React 19 & Vue 3';
  readonly roadmap: MiTimelineItem[] = [
    { id: 'w1', title: 'Week 1 — ATS Audit', status: 'completed', timestamp: 'Done' },
    { id: 'w2', title: 'Week 2 — System Design', status: 'active', timestamp: 'Active' },
  ];

  onStep(e: CustomEvent<{ item: MiTimelineItem }>): void {
    console.log('Selected milestone:', e.detail.item.title);
  }
}`,
    angularCss: `.m6-grid { display: grid; gap: 18px; }
.m6-kpi-row { display: grid; gap: 12px; }
.m6-copy-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.pane { padding: 16px; }`,
    reactTsx: `import { useState } from 'react';
import {
  MiBadge,
  MiButton,
  MiCopyButton,
  MiDiffViewer,
  MiEmptyState,
  MiKbd,
  MiSplitPane,
  MiStatCard,
  MiTimeline,
} from '@mimas-ui/react';

export function SaasWorkbench() {
  const [pos, setPos] = useState(42);

  return (
    <div style={{ display: 'grid', gap: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
        <MiCopyButton value="npm install @mimas-ui/react @mimas-ui/tokens" label="Copy Install" sound />
        <MiKbd keys={['⌘', 'K']} />
      </div>

      <MiStatCard label="ATS Readiness" value="92%" delta="+14.2%" trend="up" comparison="vs baseline" variant="elevated">
        <MiBadge slot="icon" variant="success" size="sm">Ready</MiBadge>
      </MiStatCard>

      <MiSplitPane position={pos} height="400px" onResize={(p) => setPos(p)}>
        <div slot="start" style={{ padding: 16 }}>
          <MiTimeline
            clickable
            items={[
              { id: 'w1', title: 'Week 1 — ATS Audit', status: 'completed', timestamp: 'Done' },
              { id: 'w2', title: 'Week 2 — System Design', status: 'active', timestamp: 'Active' },
            ]}
          />
        </div>
        <div slot="end" style={{ padding: 16 }}>
          <MiDiffViewer
            filename="resume.md"
            original="• Worked on frontend UI components"
            modified="• Engineered 65 cross-framework components with 0px mobile overflow"
          />
        </div>
      </MiSplitPane>

      <MiEmptyState icon="sparkles" title="No analyses yet" description="Upload a resume to start.">
        <MiButton slot="actions" size="sm" variant="primary">Upload Resume</MiButton>
      </MiEmptyState>
    </div>
  );
}`,
    reactCss: `mi-split-pane { width: 100%; }`,
    vueSfc: `<script setup lang="ts">
import { ref } from 'vue';
import {
  MiBadge,
  MiButton,
  MiCopyButton,
  MiDiffViewer,
  MiEmptyState,
  MiKbd,
  MiSplitPane,
  MiStatCard,
  MiTimeline,
} from '@mimas-ui/vue';

const splitPos = ref(42);
const roadmap = [
  { id: 'w1', title: 'Week 1 — ATS Audit', status: 'completed' as const, timestamp: 'Done' },
  { id: 'w2', title: 'Week 2 — System Design', status: 'active' as const, timestamp: 'Active' },
];
</script>

<template>
  <div style="display: grid; gap: 18px;">
    <div style="display: flex; flex-wrap: wrap; gap: 10px; align-items: center;">
      <MiCopyButton value="npm install @mimas-ui/vue @mimas-ui/tokens" label="Copy Install" sound />
      <MiKbd :keys="['⌘', 'K']" />
    </div>

    <MiStatCard label="ATS Readiness" value="92%" delta="+14.2%" trend="up" comparison="vs baseline" variant="elevated">
      <template #icon><MiBadge variant="success" size="sm">Ready</MiBadge></template>
    </MiStatCard>

    <MiSplitPane v-model="splitPos" height="400px">
      <template #start>
        <div style="padding: 16px;">
          <MiTimeline :items="roadmap" clickable />
        </div>
      </template>
      <template #end>
        <div style="padding: 16px;">
          <MiDiffViewer
            filename="resume.md"
            original="• Worked on frontend UI components"
            modified="• Engineered 65 cross-framework components with 0px mobile overflow"
          />
        </div>
      </template>
    </MiSplitPane>

    <MiEmptyState icon="sparkles" title="No analyses yet" description="Upload a resume to start.">
      <template #actions><MiButton size="sm" variant="primary">Upload Resume</MiButton></template>
    </MiEmptyState>
  </div>
</template>`,
  },

  sessionAppShell: {
    angularHtml: `<div class="session-layout">
  <mi-sidebar
    brandName="PrepAI"
    [sections]="sections"
    [activeId]="activeNav()"
    [collapsed]="collapsed()"
    (activeIdChange)="activeNav.set($event)"
    (collapsedChange)="collapsed.set($event)"
  >
    <span slot="brand-icon" class="brand-mark"><mi-icon name="sparkles" [size]="16" /></span>
  </mi-sidebar>

  <section class="session-main">
    <header class="session-top">
      <mi-timer variant="pill" tone="success" [duration]="3589" showReset (miComplete)="onTimeUp()" />
      <mi-indicator [count]="unread()" variant="danger" pulse>
        <mi-button variant="ghost" size="sm" iconOnly pill aria-label="Notifications" (miClick)="unread.set(0)">
          <mi-icon name="bell" [size]="18" />
        </mi-button>
      </mi-indicator>
    </header>

    <mi-pagination
      shape="circle"
      scrollable
      [showArrows]="false"
      [showEdges]="false"
      infoFormat="page"
      infoPosition="end"
      [siblings]="7"
      [page]="question()"
      [total]="14"
      [pageSize]="1"
      [itemStatuses]="statuses"
      (pageChange)="question.set($event)"
    />

    <footer class="session-footer">
      <mi-progress [value]="(question() / 14) * 100" tone="success" size="xs" flush />
    </footer>
  </section>
</div>`,
    angularTs: `import { Component, signal } from '@angular/core';
import {
  MiButton,
  MiIcon,
  MiIndicator,
  MiPagination,
  MiProgress,
  MiSidebar,
  MiTimer,
  type MiPaginationItemStatus,
  type MiSidebarSection,
} from '@mimas-ui/angular';

@Component({
  selector: 'app-session-shell',
  standalone: true,
  imports: [MiButton, MiIcon, MiIndicator, MiPagination, MiProgress, MiSidebar, MiTimer],
  templateUrl: './session-shell.component.html',
  styleUrl: './session-shell.component.css',
})
export class SessionShellComponent {
  readonly activeNav = signal('mock');
  readonly collapsed = signal(false);
  readonly unread = signal(4);
  readonly question = signal(1);
  readonly statuses: Record<number, MiPaginationItemStatus> = { 1: 'completed', 3: 'flagged' };
  readonly sections: MiSidebarSection[] = [
    {
      title: 'Workspace',
      items: [
        { id: 'home', label: 'Core Analysis', icon: 'home' },
        { id: 'mock', label: 'Mock Interview', icon: 'flame', badge: 'Live', badgeVariant: 'success' },
      ],
    },
  ];
  onTimeUp(): void {
    console.log('Session complete');
  }
}`,
    angularCss: `.session-layout { display: flex; min-height: 460px; border: 1px solid var(--mi-border); border-radius: 14px; overflow: hidden; }
.session-main { flex: 1; min-width: 0; display: flex; flex-direction: column; justify-content: space-between; }
.session-top { display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; border-bottom: 1px solid var(--mi-border); }`,
    reactTsx: `import { useState } from 'react';
import {
  MiButton,
  MiIcon,
  MiIndicator,
  MiPagination,
  MiProgress,
  MiSidebar,
  MiTimer,
  type MiSidebarSection,
} from '@mimas-ui/react';

const SECTIONS: MiSidebarSection[] = [
  {
    title: 'Workspace',
    items: [
      { id: 'home', label: 'Core Analysis', icon: 'home' },
      { id: 'mock', label: 'Mock Interview', icon: 'flame', badge: 'Live', badgeVariant: 'success' },
    ],
  },
];

export function SessionShell() {
  const [activeNav, setActiveNav] = useState('mock');
  const [question, setQuestion] = useState(1);
  const [unread, setUnread] = useState(4);

  return (
    <div style={{ display: 'flex', border: '1px solid var(--mi-border)', borderRadius: 14, overflow: 'hidden' }}>
      <MiSidebar
        brandName="PrepAI"
        sections={SECTIONS}
        activeId={activeNav}
        onSelect={(d) => setActiveNav(d.id)}
      />
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 16, padding: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <MiTimer variant="pill" tone="success" duration={3589} showReset />
          <MiIndicator count={unread} variant="danger" pulse>
            <MiButton variant="ghost" size="sm" iconOnly pill aria-label="Notifications" onClick={() => setUnread(0)}>
              <MiIcon name="bell" size={18} />
            </MiButton>
          </MiIndicator>
        </div>

        <MiPagination
          shape="circle"
          scrollable
          showArrows={false}
          showEdges={false}
          infoFormat="page"
          infoPosition="end"
          siblings={7}
          page={question}
          total={14}
          pageSize={1}
          itemStatuses={{ 1: 'completed', 3: 'flagged' }}
          onPageChange={(d) => setQuestion(d.page)}
        />

        <MiProgress value={(question / 14) * 100} tone="success" size="xs" flush />
      </div>
    </div>
  );
}`,
    reactCss: `mi-timer { --mi-timer-border: var(--mi-border); }`,
    vueSfc: `<script setup lang="ts">
import { ref } from 'vue';
import {
  MiButton,
  MiIcon,
  MiIndicator,
  MiPagination,
  MiProgress,
  MiSidebar,
  MiTimer,
} from '@mimas-ui/vue';

const activeNav = ref('mock');
const question = ref(1);
const unread = ref(4);
const sections = [
  {
    title: 'Workspace',
    items: [
      { id: 'home', label: 'Core Analysis', icon: 'home' as const },
      { id: 'mock', label: 'Mock Interview', icon: 'flame' as const, badge: 'Live', badgeVariant: 'success' as const },
    ],
  },
];
</script>

<template>
  <div style="display: flex; border: 1px solid var(--mi-border); border-radius: 14px; overflow: hidden;">
    <MiSidebar v-model:activeId="activeNav" brand-name="PrepAI" :sections="sections" />
    <div style="flex: 1; min-width: 0; padding: 16px; display: flex; flex-direction: column; gap: 16px;">
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <MiTimer variant="pill" tone="success" :duration="3589" show-reset />
        <MiIndicator :count="unread" variant="danger" pulse>
          <MiButton variant="ghost" size="sm" icon-only pill aria-label="Notifications" @click="unread = 0">
            <MiIcon name="bell" :size="18" />
          </MiButton>
        </MiIndicator>
      </div>

      <MiPagination
        v-model="question"
        shape="circle"
        scrollable
        :show-arrows="false"
        :show-edges="false"
        info-format="page"
        info-position="end"
        :siblings="7"
        :total="14"
        :page-size="1"
        :item-statuses="{ 1: 'completed', 3: 'flagged' }"
      />

      <MiProgress :value="(question / 14) * 100" tone="success" size="xs" flush />
    </div>
  </div>
</template>`,
  },
} satisfies Record<string, ComponentSnippetSet>;
