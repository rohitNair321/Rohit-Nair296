const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/chunks/dist.2cMSpIVq.js","assets/chunks/framework.DAZ2eGZJ.js"])))=>i.map(i=>d[i]);
import{d as z,c as y,r as $,n as Y,o as g,a as ge,t as R,b as V,w as S,T as ka,e as _,_ as j,u as Hs,i as js,f as qs,g as $a,h as H,j as p,k as x,l as gt,m as ba,p as O,q as Pe,s as Zi,v as Le,x as ea,y as Ca,z as Ks,A as Ws,F as Z,B as ae,C as bt,D as ta,E as N,G as yr,H as Ie,I as xr,J as ia,K as rt,L as aa,M as Gs,N as Oi,O as Ys,P as wr,Q as kr,R as ra,S as Qs,U as $r,V as Cr,W as Xs,X as Js,Y as Mr,Z as Zs,$ as eo,a0 as Te,a1 as Ki,a2 as Ha,a3 as Mt,a4 as Vi,a5 as ja}from"./framework.DAZ2eGZJ.js";const to={angular:`import { MiButton, MiBarBlocksChart, miToast } from '@mimas-ui/angular';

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
}`,react:`import { MiButton, MiBarBlocksChart, miToast } from '@mimas-ui/react';

export function OrbitWidget({ metrics }) {
  return (
    <>
      <MiBarBlocksChart data={metrics} unit="k" />
      <MiButton variant="primary" sound onClick={() => miToast.success('Launched', 'Running in React 19', { sound: true })}>
        Launch
      </MiButton>
    </>
  );
}`,vue:`<script setup lang="ts">
import { MiButton, MiBarBlocksChart, miToast } from '@mimas-ui/vue';
const notify = () => miToast.success('Launched', 'Running in Vue 3', { sound: true });
<\/script>

<template>
  <MiBarBlocksChart :data="metrics" unit="k" />
  <MiButton variant="primary" sound @click="notify">Launch</MiButton>
</template>`},th={dialog:{angularHtml:`<mi-button variant="primary" (miClick)="open.set(true)">Open Dialog</mi-button>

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
</mi-dialog>`,angularTs:`import { Component, signal } from '@angular/core';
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
}`,angularCss:`/* Override z-index or panel radius with zero !important */
:root {
  --mi-z-dialog: 1500;
}
mi-dialog::part(base) {
  border-radius: 16px;
}`,reactTsx:`import { useState } from 'react';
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
}`,reactCss:`:root {
  --mi-z-dialog: 1500;
}`,vueSfc:`<script setup lang="ts">
import { ref } from 'vue';
import { MiButton, MiDialog } from '@mimas-ui/vue';

const open = ref(false);
<\/script>

<template>
  <MiButton variant="primary" @click="open = true">Open Dialog</MiButton>
  <MiDialog v-model="open" title="Deploy Release">
    <p>Ready to launch into orbit.</p>
    <template #footer>
      <MiButton variant="primary" @click="open = false">Done</MiButton>
    </template>
  </MiDialog>
</template>`},alert:{angularHtml:`<mi-button variant="danger" (miClick)="confirmDelete()">
  Delete Item (Sound Alert)
</mi-button>`,angularTs:`import { Component } from '@angular/core';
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
}`,angularCss:`:root {
  --mi-z-alert: 1600;
}
mi-alert::part(base) {
  border-radius: 18px;
}`,reactTsx:`import { MiButton, miAlert } from '@mimas-ui/react';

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
}`,reactCss:`:root {
  --mi-z-alert: 1600;
}`,vueSfc:`<script setup lang="ts">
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
<\/script>

<template>
  <MiButton variant="danger" @click="onDelete">Delete Item</MiButton>
</template>`},toast:{angularHtml:'<mi-button variant="primary" (miClick)="notify()">Show Success Toast</mi-button>',angularTs:`import { Component } from '@angular/core';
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
}`,angularCss:`:root {
  --mi-z-toast: 1700;
}`,reactTsx:`import { MiButton, miToast } from '@mimas-ui/react';

export function ToastDemo() {
  return (
    <MiButton
      variant="primary"
      onClick={() => miToast.success('Saved!', 'Your changes are live.', { sound: true })}
    >
      Show Success Toast
    </MiButton>
  );
}`,reactCss:`:root {
  --mi-z-toast: 1700;
}`,vueSfc:`<script setup lang="ts">
import { MiButton, miToast } from '@mimas-ui/vue';
<\/script>

<template>
  <MiButton @click="miToast.success('Saved!', 'Changes synced.', { sound: true })">
    Show Toast
  </MiButton>
</template>`},loading:{angularHtml:`<!-- 5 Spinner Types: ring | orbit | dots | bars | pulse -->
<mi-spinner type="orbit" size="md" label="Syncing orbit..." />
<mi-spinner type="bars" size="md" variant="accent" />
<mi-spinner type="dots" size="md" />

<!-- Auto-Responsive Layout Skeleton Presets (Container-Query Mobile Ready!) -->
<mi-skeleton preset="table" [rows]="4" />
<mi-skeleton preset="card" />
<mi-skeleton preset="list" [rows]="3" />
<mi-skeleton preset="profile" />`,angularTs:`import { Component } from '@angular/core';
import { MiSpinner, MiSkeleton } from '@mimas-ui/angular';

@Component({
  selector: 'app-loading-demo',
  standalone: true,
  imports: [MiSpinner, MiSkeleton],
  templateUrl: './loading-demo.component.html',
  styleUrl: './loading-demo.component.css',
})
export class LoadingDemoComponent {}`,angularCss:`/* Customize spinner accent or skeleton shimmer base cleanly */
mi-spinner {
  --mi-primary: #7C3AED;
  --mi-accent: #38BDF8;
}
mi-skeleton {
  --mi-surface-alt: #E2E8F0;
}`,reactTsx:`import { MiSpinner, MiSkeleton } from '@mimas-ui/react';

export function LoadingDemo() {
  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <MiSpinner type="orbit" size="md" label="Syncing orbit..." />
      <MiSkeleton preset="table" rows={4} />
      <MiSkeleton preset="card" />
    </div>
  );
}`,reactCss:`mi-spinner {
  --mi-primary: #7C3AED;
}`,vueSfc:`<script setup lang="ts">
import { MiSkeleton, MiSpinner } from '@mimas-ui/vue';
<\/script>

<template>
  <MiSpinner type="orbit" size="md" label="Syncing orbit..." />
  <MiSkeleton preset="table" :rows="4" />
</template>`},select:{angularHtml:`<mi-select
  formControlName="resumeId"
  label="Saved Resume"
  placeholder="Pick a saved resume..."
  [options]="resumeOptions"
  searchable
  clearable
  (miChange)="onResumeChange($event)"
/>`,angularTs:`import { Component } from '@angular/core';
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
}`,angularCss:`/* Control z-index, radius, or dropdown panel styling with zero !important */
:root {
  --mi-z-dropdown: 1100;
}

mi-select::part(base) {
  border-radius: 10px;
}

mi-select::part(panel) {
  border-radius: 12px;
}`,reactTsx:`import { useState } from 'react';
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
}`,reactCss:`:root {
  --mi-z-dropdown: 1100;
}`,vueSfc:`<script setup lang="ts">
import { ref } from 'vue';
import { MiSelect, type MiSelectOption } from '@mimas-ui/vue';

const resumeId = ref('res-2');
const resumeOptions: MiSelectOption[] = [
  { value: 'res-1', label: 'Fullstack_Engineer_2026.pdf', description: 'Angular 19 · .NET 8', badge: '14 skills' },
  { value: 'res-2', label: 'Frontend_Architect_CV.pdf', description: 'Lit · React 19', badge: '11 skills' },
];
<\/script>

<template>
  <MiSelect
    v-model="resumeId"
    label="Saved Resume"
    searchable
    clearable
    :options="resumeOptions"
  />
</template>`},accordion:{angularHtml:`<mi-accordion
  variant="separated"
  [items]="faqItems"
  [value]="openIds()"
  (miChange)="openIds.set($event.detail.openIds)"
/>`,angularTs:`import { Component, signal } from '@angular/core';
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
}`,angularCss:`mi-accordion::part(item) {
  border-radius: 12px;
}
mi-accordion::part(trigger) {
  padding: 16px 18px;
}`,reactTsx:`import { useState } from 'react';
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
}`,reactCss:`mi-accordion::part(item) {
  border-radius: 12px;
}`,vueSfc:`<script setup lang="ts">
import { ref } from 'vue';
import { MiAccordion, type MiAccordionItem } from '@mimas-ui/vue';

const openIds = ref<string[]>(['why-mimas']);
const items: MiAccordionItem[] = [
  { id: 'why-mimas', title: 'Why Mimas UI?', subtitle: 'Cross-framework core', badge: 'Core', content: 'One core for Angular, React, and Vue.' },
];
<\/script>

<template>
  <MiAccordion variant="separated" :items="items" @change="(d) => (openIds = d.openIds)" />
</template>`},tabs:{angularHtml:`<mi-tabs
  variant="pill"
  [tabs]="tabs"
  [value]="active()"
  (miChange)="active.set($event.detail.value)"
>
  <div slot="panel-overview">Rich Angular component inside Overview tab!</div>
</mi-tabs>`,angularTs:`import { Component, signal } from '@angular/core';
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
}`,angularCss:`mi-tabs::part(tablist) {
  border-radius: 12px;
}
mi-tabs::part(indicator) {
  border-radius: 8px;
}`,reactTsx:`import { useState } from 'react';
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
}`,reactCss:`mi-tabs::part(tablist) {
  border-radius: 12px;
}`,vueSfc:`<script setup lang="ts">
import { ref } from 'vue';
import { MiTabs, type MiTabItem } from '@mimas-ui/vue';

const active = ref('overview');
const tabs: MiTabItem[] = [
  { id: 'overview', label: 'Overview', content: 'Sliding indicator synced via ResizeObserver.' },
  { id: 'tokens', label: 'Tokens', badge: 'WCAG AA', content: 'Auto adapts to Light & Dark mode.' },
];
<\/script>

<template>
  <MiTabs v-model="active" variant="pill" :tabs="tabs" />
</template>`},card:{angularHtml:`<mi-card variant="glass" padding="md">
  <div slot="header">Orbital Summary</div>
  Frosted translucent glass surface adapting automatically to Light & Dark themes.
  <div slot="footer" class="card-actions">
    <mi-button size="sm" variant="soft">Inspect</mi-button>
  </div>
</mi-card>`,angularTs:`import { Component } from '@angular/core';
import { MiButton, MiCard } from '@mimas-ui/angular';

@Component({
  selector: 'app-summary-card',
  standalone: true,
  imports: [MiCard, MiButton],
  templateUrl: './summary-card.component.html',
  styleUrl: './summary-card.component.css',
})
export class SummaryCardComponent {}`,angularCss:`.card-actions {
  display: flex;
  justify-content: flex-end;
}
mi-card::part(base) {
  border-radius: 14px;
}`,reactTsx:`import { MiButton, MiCard } from '@mimas-ui/react';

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
}`,reactCss:`mi-card::part(base) {
  border-radius: 14px;
}`,vueSfc:`<script setup lang="ts">
import { MiButton, MiCard } from '@mimas-ui/vue';
<\/script>

<template>
  <MiCard variant="glass" padding="md">
    <div slot="header">Orbital Summary</div>
    Frosted translucent glass surface.
    <div slot="footer" style="display: flex; justify-content: flex-end;">
      <MiButton size="sm" variant="soft">Inspect</MiButton>
    </div>
  </MiCard>
</template>`},charts:{angularHtml:`<div class="charts-grid">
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
</div>`,angularTs:`import { Component, signal } from '@angular/core';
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
}`,angularCss:`.charts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}
mi-bar-blocks-chart::part(base) {
  padding: 4px;
}`,reactTsx:`import {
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
}`,reactCss:`.charts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}`,vueSfc:`<script setup lang="ts">
import { MiBarBlocksChart, MiRadialScoreChart, type MiBarBlockDatum } from '@mimas-ui/vue';

const barData: MiBarBlockDatum[] = [
  { label: 'Mon', value: 42 },
  { label: 'Tue', value: 68 },
  { label: 'Wed', value: 55 },
  { label: 'Thu', value: 91 },
  { label: 'Fri', value: 78 },
];
<\/script>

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
</style>`},table:{angularHtml:`<mi-table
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
/>`,angularTs:`import { Component, signal } from '@angular/core';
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
}`,angularCss:`mi-table::part(base) {
  border-radius: 14px;
}
mi-table::part(toolbar) {
  padding: 12px 16px;
}`,reactTsx:`import { useState } from 'react';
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
}`,reactCss:`mi-table::part(base) {
  border-radius: 14px;
}`,vueSfc:`<script setup lang="ts">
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
<\/script>

<template>
  <MiTable
    :columns="columns"
    :rows="rows"
    :selected-keys="selected"
    selectable
    striped
    @selection-change="(d) => (selected = d.selectedKeys)"
  />
</template>`},button:{angularHtml:`<div class="action-bar">
  <mi-button variant="primary" [loading]="saving()" sound (miClick)="onSave()">
    {{ saving() ? 'Saving...' : 'Save Changes' }}
  </mi-button>
  <mi-button variant="cancel" (miClick)="onCancel()">Cancel</mi-button>
  <mi-button variant="danger" (miClick)="onDelete()">Delete</mi-button>
</div>`,angularTs:`import { Component, signal } from '@angular/core';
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
}`,angularCss:`.action-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
mi-button.brand-pill::part(base) {
  border-radius: 999px;
}`,reactTsx:`import { useState } from 'react';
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
}`,reactCss:`.action-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}`,vueSfc:`<script setup lang="ts">
import { ref } from 'vue';
import { MiButton } from '@mimas-ui/vue';

const saving = ref(false);
function onSave() {
  saving.value = true;
  setTimeout(() => (saving.value = false), 1200);
}
<\/script>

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
</style>`},input:{angularHtml:`<form [formGroup]="form" class="form-stack">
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
</form>`,angularTs:`import { Component } from '@angular/core';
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
}`,angularCss:`.form-stack {
  display: grid;
  gap: 16px;
  max-width: 420px;
}`,reactTsx:`import { useState } from 'react';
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
}`,reactCss:`.form-stack {
  display: grid;
  gap: 16px;
  max-width: 420px;
}`,vueSfc:`<script setup lang="ts">
import { ref } from 'vue';
import { MiInput } from '@mimas-ui/vue';

const email = ref('developer@mimasui.dev');
const password = ref('');
<\/script>

<template>
  <div class="form-stack">
    <MiInput v-model="email" type="email" label="Email address" clearable required />
    <MiInput v-model="password" type="password" label="Password" />
  </div>
</template>

<style scoped>
.form-stack { display: grid; gap: 16px; max-width: 420px; }
</style>`},textarea:{angularHtml:`<mi-textarea
  [formControl]="summary"
  label="Project summary"
  placeholder="Describe your interface..."
  hint="Expands automatically as you type"
  [maxLength]="200"
  autoResize
/>`,angularTs:`import { Component } from '@angular/core';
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
}`,angularCss:`mi-textarea::part(textarea) {
  min-height: 92px;
}`,reactTsx:`import { useState } from 'react';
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
}`,reactCss:`mi-textarea::part(textarea) {
  min-height: 92px;
}`,vueSfc:`<script setup lang="ts">
import { ref } from 'vue';
import { MiTextarea } from '@mimas-ui/vue';

const summary = ref('Building cross-framework design systems in orbit.');
<\/script>

<template>
  <MiTextarea v-model="summary" label="Project summary" :maxlength="200" auto-resize />
</template>`},checkbox:{angularHtml:`<mi-checkbox
  [formControl]="accepted"
  label="Accept Mimas UI release terms"
  description="Receive changelogs for Angular, React, and Vue packages."
/>`,angularTs:`import { Component } from '@angular/core';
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
}`,angularCss:`mi-checkbox {
  display: block;
}`,reactTsx:`import { useState } from 'react';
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
}`,reactCss:"mi-checkbox { display: block; }",vueSfc:`<script setup lang="ts">
import { ref } from 'vue';
import { MiCheckbox } from '@mimas-ui/vue';

const accepted = ref(true);
<\/script>

<template>
  <MiCheckbox v-model="accepted" hint="Receive release changelogs">
    Accept Mimas UI release terms
  </MiCheckbox>
</template>`},switch:{angularHtml:`<mi-switch
  [formControl]="chimes"
  label="Enable tactile UI chimes"
  description="Synthesizes Web Audio feedback in <2KB with zero MP3 files."
  sound
/>`,angularTs:`import { Component } from '@angular/core';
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
}`,angularCss:`mi-switch {
  display: block;
}`,reactTsx:`import { useState } from 'react';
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
}`,reactCss:"mi-switch { display: block; }",vueSfc:`<script setup lang="ts">
import { ref } from 'vue';
import { MiSwitch } from '@mimas-ui/vue';

const chimes = ref(true);
<\/script>

<template>
  <MiSwitch v-model="chimes" sound>Enable tactile UI chimes</MiSwitch>
</template>`},radioGroup:{angularHtml:`<mi-radio-group
  [formControl]="framework"
  label="Primary framework"
  variant="card"
  orientation="horizontal"
  [options]="options"
/>`,angularTs:`import { Component } from '@angular/core';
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
}`,angularCss:`mi-radio-group {
  display: block;
  width: 100%;
}`,reactTsx:`import { useState } from 'react';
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
}`,reactCss:"mi-radio-group { display: block; width: 100%; }",vueSfc:`<script setup lang="ts">
import { ref } from 'vue';
import { MiRadioGroup, type MiRadioOption } from '@mimas-ui/vue';

const framework = ref('vue');
const options: MiRadioOption[] = [
  { value: 'angular', label: 'Angular 19+', description: 'ControlValueAccessor parity' },
  { value: 'react', label: 'React 18 / 19', description: 'Typed forwardRef JSX' },
  { value: 'vue', label: 'Vue 3', description: 'Native v-model wrappers' },
];
<\/script>

<template>
  <MiRadioGroup v-model="framework" label="Primary framework" variant="card" orientation="horizontal" :options="options" />
</template>`},badge:{angularHtml:`<div class="badge-row">
  <mi-badge variant="success" pulse>API Online</mi-badge>
  <mi-badge appearance="solid" variant="primary">v0.2.0</mi-badge>
  @for (tag of tags(); track tag) {
    <mi-badge variant="primary" dismissible (miDismiss)="remove(tag)">{{ tag }}</mi-badge>
  }
</div>`,angularTs:`import { Component, signal } from '@angular/core';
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
}`,angularCss:`.badge-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}`,reactTsx:`import { useState } from 'react';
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
}`,reactCss:".badge-row { display: flex; flex-wrap: wrap; gap: 8px; }",vueSfc:`<script setup lang="ts">
import { ref } from 'vue';
import { MiBadge } from '@mimas-ui/vue';

const tags = ref(['Angular 19', 'React 19', 'Vue 3']);
<\/script>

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
</style>`},tooltip:{angularHtml:`<mi-tooltip content="Save draft (Ctrl+S)" placement="top">
  <mi-button variant="primary">Save Draft</mi-button>
</mi-tooltip>`,angularTs:`import { Component } from '@angular/core';
import { MiButton, MiTooltip } from '@mimas-ui/angular';

@Component({
  selector: 'app-tooltip-demo',
  standalone: true,
  imports: [MiTooltip, MiButton],
  templateUrl: './tooltip-demo.component.html',
  styleUrl: './tooltip-demo.component.css',
})
export class TooltipDemoComponent {}`,angularCss:`:root {
  --mi-z-tooltip: 1200;
}`,reactTsx:`import { MiButton, MiTooltip } from '@mimas-ui/react';

export function TooltipDemo() {
  return (
    <MiTooltip content="Save draft (Ctrl+S)" placement="top">
      <MiButton variant="primary">Save Draft</MiButton>
    </MiTooltip>
  );
}`,reactCss:":root { --mi-z-tooltip: 1200; }",vueSfc:`<script setup lang="ts">
import { MiButton, MiTooltip } from '@mimas-ui/vue';
<\/script>

<template>
  <MiTooltip content="Save draft (Ctrl+S)" placement="top">
    <MiButton variant="primary">Save Draft</MiButton>
  </MiTooltip>
</template>`},drawer:{angularHtml:`<div class="drawer-actions">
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
</mi-drawer>`,angularTs:`import { Component, signal } from '@angular/core';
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
}`,angularCss:`.drawer-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
:root {
  --mi-z-drawer: 1400;
}`,reactTsx:`import { useState } from 'react';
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
}`,reactCss:".drawer-actions { display: flex; flex-wrap: wrap; gap: 10px; }",vueSfc:`<script setup lang="ts">
import { ref } from 'vue';
import { MiButton, MiDrawer, type MiDrawerSide } from '@mimas-ui/vue';

const open = ref(false);
const side = ref<MiDrawerSide>('right');
function openFrom(edge: MiDrawerSide) {
  side.value = edge;
  open.value = true;
}
<\/script>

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
</template>`},hoverCard:{angularHtml:`<mi-hover-card placement="bottom" width="300px">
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
</mi-hover-card>`,angularTs:`import { Component } from '@angular/core';
import { MiAvatar, MiHoverCard } from '@mimas-ui/angular';

@Component({
  selector: 'app-hover-card-demo',
  standalone: true,
  imports: [MiHoverCard, MiAvatar],
  templateUrl: './hover-card-demo.component.html',
  styleUrl: './hover-card-demo.component.css',
})
export class HoverCardDemoComponent {}`,angularCss:`.profile-trigger { display: inline-flex; align-items: center; gap: 8px; }
.profile-popup__head { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
.profile-popup__name { font-weight: 700; }
.profile-popup__role { font-size: 0.78rem; color: var(--mi-text-muted); }`,reactTsx:`import { MiAvatar, MiHoverCard } from '@mimas-ui/react';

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
}`,reactCss:".profile-trigger { display: inline-flex; align-items: center; gap: 8px; }",vueSfc:`<script setup lang="ts">
import { MiAvatar, MiHoverCard } from '@mimas-ui/vue';
<\/script>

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
</template>`},bannerAlert:{angularHtml:`<div class="alerts-stack">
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
</div>`,angularTs:`import { Component } from '@angular/core';
import { MiBannerAlert, MiButton } from '@mimas-ui/angular';

@Component({
  selector: 'app-alerts-demo',
  standalone: true,
  imports: [MiBannerAlert, MiButton],
  templateUrl: './alerts-demo.component.html',
  styleUrl: './alerts-demo.component.css',
})
export class AlertsDemoComponent {}`,angularCss:".alerts-stack { display: grid; gap: 12px; }",reactTsx:`import { MiBannerAlert, MiButton } from '@mimas-ui/react';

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
}`,reactCss:"mi-banner-alert::part(base) { border-radius: 12px; }",vueSfc:`<script setup lang="ts">
import { MiBannerAlert, MiButton } from '@mimas-ui/vue';
<\/script>

<template>
  <MiBannerAlert variant="info" appearance="accent" title="Sync Complete" message="All 28 components verified." dismissible>
    <template #action>
      <MiButton size="sm" variant="outline">Details</MiButton>
    </template>
  </MiBannerAlert>
</template>`},pagination:{angularHtml:`<mi-pagination
  [page]="page()"
  [total]="128"
  [pageSize]="pageSize()"
  showPageSize
  (miPageChange)="onPage($event.detail)"
/>`,angularTs:`import { Component, signal } from '@angular/core';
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
}`,angularCss:"mi-pagination { margin-top: 16px; }",reactTsx:`import { useState } from 'react';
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
}`,reactCss:"mi-pagination { margin-top: 16px; }",vueSfc:`<script setup lang="ts">
import { ref } from 'vue';
import { MiPagination } from '@mimas-ui/vue';

const page = ref(1);
const pageSize = ref(10);
<\/script>

<template>
  <MiPagination
    v-model="page"
    :total="128"
    :page-size="pageSize"
    show-page-size
    @page-change="(d) => (pageSize = d.pageSize)"
  />
</template>`},iconAvatar:{angularHtml:`<div class="identity-bar">
  <mi-avatar name="Rohit Nair" size="md" status="online" />
  <mi-button variant="primary">
    <mi-icon slot="prefix" name="login" [size]="16" />
    Sign In
  </mi-button>
  <mi-button variant="secondary">
    <mi-icon slot="prefix" name="settings" [size]="16" />
    Settings
  </mi-button>
</div>`,angularTs:`import { Component } from '@angular/core';
import { MiAvatar, MiButton, MiIcon } from '@mimas-ui/angular';

@Component({
  selector: 'app-user-header',
  standalone: true,
  imports: [MiAvatar, MiButton, MiIcon],
  templateUrl: './user-header.component.html',
  styleUrl: './user-header.component.css',
})
export class UserHeaderComponent {}`,angularCss:".identity-bar { display: flex; align-items: center; gap: 12px; }",reactTsx:`import { MiAvatar, MiButton, MiIcon } from '@mimas-ui/react';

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
}`,reactCss:"mi-icon { color: currentColor; }",vueSfc:`<script setup lang="ts">
import { MiAvatar, MiButton, MiIcon } from '@mimas-ui/vue';
<\/script>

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
</template>`},authInputs:{angularHtml:`<form [formGroup]="authForm" class="auth-stack">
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
</form>`,angularTs:`import { Component } from '@angular/core';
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
}`,angularCss:".auth-stack { display: grid; gap: 20px; max-width: 420px; }",reactTsx:`import { useState } from 'react';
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
}`,reactCss:".auth-stack { display: grid; gap: 20px; max-width: 420px; }",vueSfc:`<script setup lang="ts">
import { ref } from 'vue';
import { MiOtpInput, MiPasswordInput } from '@mimas-ui/vue';

const password = ref('');
const otp = ref('');
<\/script>

<template>
  <div style="display:grid;gap:20px;max-width:420px;">
    <MiPasswordInput v-model="password" label="Create Password" generatable />
    <MiOtpInput v-model="otp" label="2FA Verification Code" :length="6" />
  </div>
</template>`},sliderUpload:{angularHtml:`<div class="controls-stack">
  <mi-slider [formControl]="threshold" label="ATS Score Threshold" [min]="40" [max]="100" unit="%" />
  <mi-file-upload
    label="Upload Resume (PDF / DOCX)"
    accept=".pdf,.docx"
    [maxSizeMb]="5"
    multiple
    (miFilesChange)="onFiles($event.detail.files)"
  />
</div>`,angularTs:`import { Component } from '@angular/core';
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
}`,angularCss:".controls-stack { display: grid; gap: 20px; max-width: 480px; }",reactTsx:`import { useState } from 'react';
import { MiFileUpload, MiSlider } from '@mimas-ui/react';

export function UploadPanel() {
  const [threshold, setThreshold] = useState(80);
  return (
    <div style={{ display: 'grid', gap: 20, maxWidth: 480 }}>
      <MiSlider label="ATS Score Threshold" min={40} max={100} value={threshold} unit="%" onChange={setThreshold} />
      <MiFileUpload label="Upload Resume" accept=".pdf,.docx" maxSizeMb={5} multiple onFilesChange={(files) => console.log(files)} />
    </div>
  );
}`,reactCss:"mi-file-upload::part(dropzone) { border-radius: 14px; }",vueSfc:`<script setup lang="ts">
import { ref } from 'vue';
import { MiFileUpload, MiSlider } from '@mimas-ui/vue';

const threshold = ref(80);
<\/script>

<template>
  <div style="display:grid;gap:20px;max-width:480px;">
    <MiSlider v-model="threshold" label="ATS Score Threshold" :min="40" :max="100" unit="%" />
    <MiFileUpload label="Upload Resume" accept=".pdf,.docx" :max-size-mb="5" multiple />
  </div>
</template>`},tagsButtonGroup:{angularHtml:`<div class="stack">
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
</div>`,angularTs:`import { Component } from '@angular/core';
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
}`,angularCss:".stack { display: grid; gap: 18px; max-width: 480px; }",reactTsx:`import { useState } from 'react';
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
}`,reactCss:"mi-button-group { width: fit-content; }",vueSfc:`<script setup lang="ts">
import { ref } from 'vue';
import { MiButton, MiButtonGroup, MiTagInput } from '@mimas-ui/vue';

const skills = ref(['TypeScript', 'Vue 3']);
const range = ref('week');
<\/script>

<template>
  <div style="display:grid;gap:18px;max-width:480px;">
    <MiTagInput v-model="skills" label="Target Skills" :suggestions="['Angular', 'React', 'Node.js']" />
    <MiButtonGroup attached>
      <MiButton :variant="range === 'day' ? 'primary' : 'secondary'" @click="range = 'day'">Day</MiButton>
      <MiButton :variant="range === 'week' ? 'primary' : 'secondary'" @click="range = 'week'">Week</MiButton>
      <MiButton :variant="range === 'month' ? 'primary' : 'secondary'" @click="range = 'month'">Month</MiButton>
    </MiButtonGroup>
  </div>
</template>`},chartsAdvanced:{angularHtml:`<div class="charts-grid">
  <mi-pie-chart chartTitle="Traffic Split" variant="donut" centerLabel="Total" unit="%" [data]="pieData" />
  <mi-activity-rings-chart chartTitle="Daily Activity Rings" [rings]="rings" />
  <mi-candlestick-chart chartTitle="MIMAS / USD (OHLC)" [data]="stockData" showMa zoomable />
  <mi-bar-chart chartTitle="Revenue by Quarter" [labels]="['Q1','Q2','Q3','Q4']" [series]="barSeries" stacked unit="k" />
</div>`,angularTs:`import { Component } from '@angular/core';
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
}`,angularCss:`.charts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 20px;
}`,reactTsx:`import {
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
}`,reactCss:"mi-sparkline-chart { max-width: 140px; }",vueSfc:`<script setup lang="ts">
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
<\/script>

<template>
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(300px, 1fr));gap:20px;">
    <MiPieChart chart-title="Framework Adoption" variant="donut" center-label="Total" unit="%" :data="pieData" />
    <MiActivityRingsChart chart-title="System Rings" :rings="rings" />
    <MiCandlestickChart chart-title="MIMAS / USD" :data="stock" show-ma zoomable />
    <MiSparklineChart :data="[12, 18, 15, 24, 29, 34]" auto-trend-color />
  </div>
</template>`},tableEnterprise:{angularHtml:`<mi-table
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
/>`,angularTs:`import { Component } from '@angular/core';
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
}`,angularCss:"mi-table::part(base) { border-radius: 14px; }",reactTsx:`import { MiTable, type MiTableColumn } from '@mimas-ui/react';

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
}`,reactCss:"mi-table::part(base) { border-radius: 14px; }",vueSfc:`<script setup lang="ts">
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
<\/script>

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
</template>`},menusPopover:{angularHtml:`<div class="toolbar">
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
</div>`,angularTs:`import { Component, signal } from '@angular/core';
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
}`,angularCss:`.toolbar { display: flex; gap: 12px; align-items: center; }
.actions { display: flex; justify-content: flex-end; }`,reactTsx:`import { useState } from 'react';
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
}`,reactCss:`:root {
  --mi-z-popover: 1300;
}`,vueSfc:`<script setup lang="ts">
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
<\/script>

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
</template>`},navigationCommand:{angularHtml:`<mi-nav-menu [sections]="sections" (miNavigate)="onNavigate($event)">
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
/>`,angularTs:`import { Component, signal } from '@angular/core';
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
}`,angularCss:".brand, .actions { display: inline-flex; align-items: center; gap: 8px; }",reactTsx:`import { useState } from 'react';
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
}`,reactCss:"mi-nav-menu::part(base) { border-radius: 14px; }",vueSfc:`<script setup lang="ts">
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
<\/script>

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
</template>`},calendarCrmTable:{angularHtml:`<div class="crm-stack">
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
</div>`,angularTs:`import { Component, signal } from '@angular/core';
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
}`,angularCss:".crm-stack { display: grid; gap: 16px; }",reactTsx:`import { useState } from 'react';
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
}`,reactCss:"mi-table::part(tfoot) { font-weight: 600; }",vueSfc:`<script setup lang="ts">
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
<\/script>

<template>
  <div style="display: grid; gap: 16px;">
    <MiDatePicker v-model:range-start="start" v-model:range-end="end" mode="range" :months="2" label="Filter Close Window" show-presets clearable />
    <MiTable :columns="columns" :rows="deals" :row-actions="actions" group-by="stage" show-summary selectable exportable @row-action="(d) => miToast.info(d.action.label, String(d.row.account))" />
  </div>
</template>`},aiStudio:{angularHtml:`<div class="ai-studio">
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
</div>`,angularTs:`import { Component, signal } from '@angular/core';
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
}`,angularCss:".ai-studio { display: grid; gap: 16px; }",reactTsx:`import { useRef, useState } from 'react';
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
}`,reactCss:"mi-conversation::part(base) { border-radius: 16px; }",vueSfc:`<script setup lang="ts">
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
<\/script>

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
</template>`},specialists:{angularHtml:`<div class="m5-stack">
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
</div>`,angularTs:`import { Component } from '@angular/core';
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
}`,angularCss:".m5-stack { display: grid; gap: 18px; }",reactTsx:`import { useState } from 'react';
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
}`,reactCss:"mi-qr-code::part(frame) { border-radius: 16px; }",vueSfc:`<script setup lang="ts">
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
<\/script>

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
</template>`}};var io=Object.defineProperty,l=(r,e,t,i)=>{for(var a=void 0,s=r.length-1,o;s>=0;s--)(o=r[s])&&(a=o(e,t,a)||a);return a&&io(e,t,a),a};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Wi=globalThis,Ma=Wi.ShadowRoot&&(Wi.ShadyCSS===void 0||Wi.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Sa=Symbol(),qa=new WeakMap;let Sr=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==Sa)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(Ma&&e===void 0){const i=t!==void 0&&t.length===1;i&&(e=qa.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&qa.set(t,e))}return e}toString(){return this.cssText}};const ao=r=>new Sr(typeof r=="string"?r:r+"",void 0,Sa),K=(r,...e)=>{const t=r.length===1?r[0]:e.reduce((i,a,s)=>i+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(a)+r[s+1],r[0]);return new Sr(t,r,Sa)},ro=(r,e)=>{if(Ma)r.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const t of e){const i=document.createElement("style"),a=Wi.litNonce;a!==void 0&&i.setAttribute("nonce",a),i.textContent=t.cssText,r.appendChild(i)}},Ka=Ma?r=>r:r=>r instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return ao(t)})(r):r;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:so,defineProperty:oo,getOwnPropertyDescriptor:no,getOwnPropertyNames:lo,getOwnPropertySymbols:co,getPrototypeOf:mo}=Object,st=globalThis,Wa=st.trustedTypes,po=Wa?Wa.emptyScript:"",la=st.reactiveElementPolyfillSupport,_i=(r,e)=>r,Qi={toAttribute(r,e){switch(e){case Boolean:r=r?po:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,e){let t=r;switch(e){case Boolean:t=r!==null;break;case Number:t=r===null?null:Number(r);break;case Object:case Array:try{t=JSON.parse(r)}catch{t=null}}return t}},Fa=(r,e)=>!so(r,e),Ga={attribute:!0,type:String,converter:Qi,reflect:!1,useDefault:!1,hasChanged:Fa};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),st.litPropertyMetadata??(st.litPropertyMetadata=new WeakMap);let St=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??(this.l=[])).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Ga){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),a=this.getPropertyDescriptor(e,i,t);a!==void 0&&oo(this.prototype,e,a)}}static getPropertyDescriptor(e,t,i){const{get:a,set:s}=no(this.prototype,e)??{get(){return this[t]},set(o){this[t]=o}};return{get:a,set(o){const n=a==null?void 0:a.call(this);s==null||s.call(this,o),this.requestUpdate(e,n,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Ga}static _$Ei(){if(this.hasOwnProperty(_i("elementProperties")))return;const e=mo(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(_i("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(_i("properties"))){const t=this.properties,i=[...lo(t),...co(t)];for(const a of i)this.createProperty(a,t[a])}const e=this[Symbol.metadata];if(e!==null){const t=litPropertyMetadata.get(e);if(t!==void 0)for(const[i,a]of t)this.elementProperties.set(i,a)}this._$Eh=new Map;for(const[t,i]of this.elementProperties){const a=this._$Eu(t,i);a!==void 0&&this._$Eh.set(a,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const a of i)t.unshift(Ka(a))}else e!==void 0&&t.push(Ka(e));return t}static _$Eu(e,t){const i=t.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){var e;this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),(e=this.constructor.l)==null||e.forEach(t=>t(this))}addController(e){var t;(this._$EO??(this._$EO=new Set)).add(e),this.renderRoot!==void 0&&this.isConnected&&((t=e.hostConnected)==null||t.call(e))}removeController(e){var t;(t=this._$EO)==null||t.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ro(e,this.constructor.elementStyles),e}connectedCallback(){var e;this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(e=this._$EO)==null||e.forEach(t=>{var i;return(i=t.hostConnected)==null?void 0:i.call(t)})}enableUpdating(e){}disconnectedCallback(){var e;(e=this._$EO)==null||e.forEach(t=>{var i;return(i=t.hostDisconnected)==null?void 0:i.call(t)})}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){var s;const i=this.constructor.elementProperties.get(e),a=this.constructor._$Eu(e,i);if(a!==void 0&&i.reflect===!0){const o=(((s=i.converter)==null?void 0:s.toAttribute)!==void 0?i.converter:Qi).toAttribute(t,i.type);this._$Em=e,o==null?this.removeAttribute(a):this.setAttribute(a,o),this._$Em=null}}_$AK(e,t){var s,o;const i=this.constructor,a=i._$Eh.get(e);if(a!==void 0&&this._$Em!==a){const n=i.getPropertyOptions(a),d=typeof n.converter=="function"?{fromAttribute:n.converter}:((s=n.converter)==null?void 0:s.fromAttribute)!==void 0?n.converter:Qi;this._$Em=a;const u=d.fromAttribute(t,n.type);this[a]=u??((o=this._$Ej)==null?void 0:o.get(a))??u,this._$Em=null}}requestUpdate(e,t,i,a=!1,s){var o;if(e!==void 0){const n=this.constructor;if(a===!1&&(s=this[e]),i??(i=n.getPropertyOptions(e)),!((i.hasChanged??Fa)(s,t)||i.useDefault&&i.reflect&&s===((o=this._$Ej)==null?void 0:o.get(e))&&!this.hasAttribute(n._$Eu(e,i))))return;this.C(e,t,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:a,wrapped:s},o){i&&!(this._$Ej??(this._$Ej=new Map)).has(e)&&(this._$Ej.set(e,o??t??this[e]),s!==!0||o!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),a===!0&&this._$Em!==e&&(this._$Eq??(this._$Eq=new Set)).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var i;if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(const[s,o]of this._$Ep)this[s]=o;this._$Ep=void 0}const a=this.constructor.elementProperties;if(a.size>0)for(const[s,o]of a){const{wrapped:n}=o,d=this[s];n!==!0||this._$AL.has(s)||d===void 0||this.C(s,void 0,o,d)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),(i=this._$EO)==null||i.forEach(a=>{var s;return(s=a.hostUpdate)==null?void 0:s.call(a)}),this.update(t)):this._$EM()}catch(a){throw e=!1,this._$EM(),a}e&&this._$AE(t)}willUpdate(e){}_$AE(e){var t;(t=this._$EO)==null||t.forEach(i=>{var a;return(a=i.hostUpdated)==null?void 0:a.call(i)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&(this._$Eq=this._$Eq.forEach(t=>this._$ET(t,this[t]))),this._$EM()}updated(e){}firstUpdated(e){}};St.elementStyles=[],St.shadowRootOptions={mode:"open"},St[_i("elementProperties")]=new Map,St[_i("finalized")]=new Map,la==null||la({ReactiveElement:St}),(st.reactiveElementVersions??(st.reactiveElementVersions=[])).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ti=globalThis,Ya=r=>r,Xi=Ti.trustedTypes,Qa=Xi?Xi.createPolicy("lit-html",{createHTML:r=>r}):void 0,Fr="$lit$",it=`lit$${Math.random().toFixed(9).slice(2)}$`,Er="?"+it,uo=`<${Er}>`,ft=document,Ii=()=>ft.createComment(""),zi=r=>r===null||typeof r!="object"&&typeof r!="function",Ea=Array.isArray,ho=r=>Ea(r)||typeof(r==null?void 0:r[Symbol.iterator])=="function",da=`[ 	
\f\r]`,Fi=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Xa=/-->/g,Ja=/>/g,dt=RegExp(`>|${da}(?:([^\\s"'>=/]+)(${da}*=${da}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Za=/'/g,er=/"/g,Ar=/^(?:script|style|textarea|title)$/i,Br=r=>(e,...t)=>({_$litType$:r,strings:e,values:t}),c=Br(1),Q=Br(2),xi=Symbol.for("lit-noChange"),k=Symbol.for("lit-nothing"),tr=new WeakMap,mt=ft.createTreeWalker(ft,129);function _r(r,e){if(!Ea(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return Qa!==void 0?Qa.createHTML(e):e}const go=(r,e)=>{const t=r.length-1,i=[];let a,s=e===2?"<svg>":e===3?"<math>":"",o=Fi;for(let n=0;n<t;n++){const d=r[n];let u,h,f=-1,v=0;for(;v<d.length&&(o.lastIndex=v,h=o.exec(d),h!==null);)v=o.lastIndex,o===Fi?h[1]==="!--"?o=Xa:h[1]!==void 0?o=Ja:h[2]!==void 0?(Ar.test(h[2])&&(a=RegExp("</"+h[2],"g")),o=dt):h[3]!==void 0&&(o=dt):o===dt?h[0]===">"?(o=a??Fi,f=-1):h[1]===void 0?f=-2:(f=o.lastIndex-h[2].length,u=h[1],o=h[3]===void 0?dt:h[3]==='"'?er:Za):o===er||o===Za?o=dt:o===Xa||o===Ja?o=Fi:(o=dt,a=void 0);const w=o===dt&&r[n+1].startsWith("/>")?" ":"";s+=o===Fi?d+uo:f>=0?(i.push(u),d.slice(0,f)+Fr+d.slice(f)+it+w):d+it+(f===-2?n:w)}return[_r(r,s+(r[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]};class Pi{constructor({strings:e,_$litType$:t},i){let a;this.parts=[];let s=0,o=0;const n=e.length-1,d=this.parts,[u,h]=go(e,t);if(this.el=Pi.createElement(u,i),mt.currentNode=this.el.content,t===2||t===3){const f=this.el.content.firstChild;f.replaceWith(...f.childNodes)}for(;(a=mt.nextNode())!==null&&d.length<n;){if(a.nodeType===1){if(a.hasAttributes())for(const f of a.getAttributeNames())if(f.endsWith(Fr)){const v=h[o++],w=a.getAttribute(f).split(it),C=/([.?@])?(.*)/.exec(v);d.push({type:1,index:s,name:C[2],strings:w,ctor:C[1]==="."?bo:C[1]==="?"?vo:C[1]==="@"?yo:sa}),a.removeAttribute(f)}else f.startsWith(it)&&(d.push({type:6,index:s}),a.removeAttribute(f));if(Ar.test(a.tagName)){const f=a.textContent.split(it),v=f.length-1;if(v>0){a.textContent=Xi?Xi.emptyScript:"";for(let w=0;w<v;w++)a.append(f[w],Ii()),mt.nextNode(),d.push({type:2,index:++s});a.append(f[v],Ii())}}}else if(a.nodeType===8)if(a.data===Er)d.push({type:2,index:s});else{let f=-1;for(;(f=a.data.indexOf(it,f+1))!==-1;)d.push({type:7,index:s}),f+=it.length-1}s++}}static createElement(e,t){const i=ft.createElement("template");return i.innerHTML=e,i}}function wi(r,e,t=r,i){var o,n;if(e===xi)return e;let a=i!==void 0?(o=t._$Co)==null?void 0:o[i]:t._$Cl;const s=zi(e)?void 0:e._$litDirective$;return(a==null?void 0:a.constructor)!==s&&((n=a==null?void 0:a._$AO)==null||n.call(a,!1),s===void 0?a=void 0:(a=new s(r),a._$AT(r,t,i)),i!==void 0?(t._$Co??(t._$Co=[]))[i]=a:t._$Cl=a),a!==void 0&&(e=wi(r,a._$AS(r,e.values),a,i)),e}class fo{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,a=((e==null?void 0:e.creationScope)??ft).importNode(t,!0);mt.currentNode=a;let s=mt.nextNode(),o=0,n=0,d=i[0];for(;d!==void 0;){if(o===d.index){let u;d.type===2?u=new Li(s,s.nextSibling,this,e):d.type===1?u=new d.ctor(s,d.name,d.strings,this,e):d.type===6&&(u=new xo(s,this,e)),this._$AV.push(u),d=i[++n]}o!==(d==null?void 0:d.index)&&(s=mt.nextNode(),o++)}return mt.currentNode=ft,a}p(e){let t=0;for(const i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class Li{get _$AU(){var e;return((e=this._$AM)==null?void 0:e._$AU)??this._$Cv}constructor(e,t,i,a){this.type=2,this._$AH=k,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=a,this._$Cv=(a==null?void 0:a.isConnected)??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return t!==void 0&&(e==null?void 0:e.nodeType)===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=wi(this,e,t),zi(e)?e===k||e==null||e===""?(this._$AH!==k&&this._$AR(),this._$AH=k):e!==this._$AH&&e!==xi&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):ho(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==k&&zi(this._$AH)?this._$AA.nextSibling.data=e:this.T(ft.createTextNode(e)),this._$AH=e}$(e){var s;const{values:t,_$litType$:i}=e,a=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=Pi.createElement(_r(i.h,i.h[0]),this.options)),i);if(((s=this._$AH)==null?void 0:s._$AD)===a)this._$AH.p(t);else{const o=new fo(a,this),n=o.u(this.options);o.p(t),this.T(n),this._$AH=o}}_$AC(e){let t=tr.get(e.strings);return t===void 0&&tr.set(e.strings,t=new Pi(e)),t}k(e){Ea(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,a=0;for(const s of e)a===t.length?t.push(i=new Li(this.O(Ii()),this.O(Ii()),this,this.options)):i=t[a],i._$AI(s),a++;a<t.length&&(this._$AR(i&&i._$AB.nextSibling,a),t.length=a)}_$AR(e=this._$AA.nextSibling,t){var i;for((i=this._$AP)==null?void 0:i.call(this,!1,!0,t);e!==this._$AB;){const a=Ya(e).nextSibling;Ya(e).remove(),e=a}}setConnected(e){var t;this._$AM===void 0&&(this._$Cv=e,(t=this._$AP)==null||t.call(this,e))}}class sa{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,a,s){this.type=1,this._$AH=k,this._$AN=void 0,this.element=e,this.name=t,this._$AM=a,this.options=s,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=k}_$AI(e,t=this,i,a){const s=this.strings;let o=!1;if(s===void 0)e=wi(this,e,t,0),o=!zi(e)||e!==this._$AH&&e!==xi,o&&(this._$AH=e);else{const n=e;let d,u;for(e=s[0],d=0;d<s.length-1;d++)u=wi(this,n[i+d],t,d),u===xi&&(u=this._$AH[d]),o||(o=!zi(u)||u!==this._$AH[d]),u===k?e=k:e!==k&&(e+=(u??"")+s[d+1]),this._$AH[d]=u}o&&!a&&this.j(e)}j(e){e===k?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class bo extends sa{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===k?void 0:e}}class vo extends sa{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==k)}}class yo extends sa{constructor(e,t,i,a,s){super(e,t,i,a,s),this.type=5}_$AI(e,t=this){if((e=wi(this,e,t,0)??k)===xi)return;const i=this._$AH,a=e===k&&i!==k||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,s=e!==k&&(i===k||a);a&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){var t;typeof this._$AH=="function"?this._$AH.call(((t=this.options)==null?void 0:t.host)??this.element,e):this._$AH.handleEvent(e)}}class xo{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){wi(this,e)}}const ca=Ti.litHtmlPolyfillSupport;ca==null||ca(Pi,Li),(Ti.litHtmlVersions??(Ti.litHtmlVersions=[])).push("3.3.3");const wo=(r,e,t)=>{const i=(t==null?void 0:t.renderBefore)??e;let a=i._$litPart$;if(a===void 0){const s=(t==null?void 0:t.renderBefore)??null;i._$litPart$=a=new Li(e.insertBefore(Ii(),s),s,void 0,t??{})}return a._$AI(r),a};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ut=globalThis;class U extends St{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var t;const e=super.createRenderRoot();return(t=this.renderOptions).renderBefore??(t.renderBefore=e.firstChild),e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=wo(t,this.renderRoot,this.renderOptions)}connectedCallback(){var e;super.connectedCallback(),(e=this._$Do)==null||e.setConnected(!0)}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this._$Do)==null||e.setConnected(!1)}render(){return xi}}var vr;U._$litElement$=!0,U.finalized=!0,(vr=ut.litElementHydrateSupport)==null||vr.call(ut,{LitElement:U});const ma=ut.litElementPolyfillSupport;ma==null||ma({LitElement:U});(ut.litElementVersions??(ut.litElementVersions=[])).push("4.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ko={attribute:!0,type:String,converter:Qi,reflect:!1,hasChanged:Fa},$o=(r=ko,e,t)=>{const{kind:i,metadata:a}=t;let s=globalThis.litPropertyMetadata.get(a);if(s===void 0&&globalThis.litPropertyMetadata.set(a,s=new Map),i==="setter"&&((r=Object.create(r)).wrapped=!0),s.set(t.name,r),i==="accessor"){const{name:o}=t;return{set(n){const d=e.get.call(this);e.set.call(this,n),this.requestUpdate(o,d,r,!0,n)},init(n){return n!==void 0&&this.C(o,void 0,r,n),n}}}if(i==="setter"){const{name:o}=t;return function(n){const d=this[o];e.call(this,n),this.requestUpdate(o,d,r,!0,n)}}throw Error("Unsupported decorator location: "+i)};function m(r){return(e,t)=>typeof t=="object"?$o(r,e,t):((i,a,s)=>{const o=a.hasOwnProperty(s);return a.constructor.createProperty(s,i),o?Object.getOwnPropertyDescriptor(a,s):void 0})(r,e,t)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function P(r){return m({...r,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Co=(r,e,t)=>(t.configurable=!0,t.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(r,e,t),t);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Tr(r,e){return(t,i,a)=>{const s=o=>{var n;return((n=o.renderRoot)==null?void 0:n.querySelector(r))??null};return Co(t,i,{get(){return s(this)}})}}var Ft,vt=(Ft=class extends U{constructor(){super(...arguments),this.tipId=`mi-tip-${Math.random().toString(36).slice(2,9)}`,this.content="",this.placement="top",this.delay=120,this.disabled=!1,this.visible=!1}disconnectedCallback(){this.timer&&clearTimeout(this.timer),super.disconnectedCallback()}show(){this.disabled||!this.content||(this.timer&&clearTimeout(this.timer),this.timer=setTimeout(()=>{this.visible=!0},this.delay))}hide(){this.timer&&clearTimeout(this.timer),this.visible=!1}onKeyDown(e){e.key==="Escape"&&this.hide()}render(){const e=["mi-tip",`mi-tip--${this.placement}`,this.visible?"mi-tip--visible":""].filter(Boolean).join(" ");return c`
      <span
        class="mi-trigger"
        aria-describedby=${this.visible?this.tipId:""}
        @mouseenter=${this.show}
        @mouseleave=${this.hide}
        @focusin=${this.show}
        @focusout=${this.hide}
        @keydown=${this.onKeyDown}
      >
        <slot></slot>
      </span>
      ${this.content?c`<span part="base" id=${this.tipId} role="tooltip" class=${e}>${this.content}</span>`:null}
    `}},Ft.styles=K`
    :host {
      display: inline-flex;
      position: relative;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    .mi-trigger {
      display: inline-flex;
    }

    .mi-tip {
      position: absolute;
      z-index: var(--mi-z-tooltip, 1200);
      padding: 6px 10px;
      border-radius: 8px;
      background: #0F172A;
      color: #F8FAFC;
      border: 1px solid rgba(148, 163, 184, 0.24);
      font-size: 0.75rem;
      font-weight: 500;
      line-height: 1.35;
      white-space: nowrap;
      pointer-events: none;
      box-shadow: 0 8px 24px rgba(15, 23, 42, 0.28);
      opacity: 0;
      transition: opacity 140ms ease, transform 140ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    .mi-tip--visible {
      opacity: 1;
    }

    .mi-tip--top {
      bottom: calc(100% + 8px);
      left: 50%;
      transform: translateX(-50%) translateY(3px);
    }
    .mi-tip--top.mi-tip--visible {
      transform: translateX(-50%) translateY(0);
    }

    .mi-tip--bottom {
      top: calc(100% + 8px);
      left: 50%;
      transform: translateX(-50%) translateY(-3px);
    }
    .mi-tip--bottom.mi-tip--visible {
      transform: translateX(-50%) translateY(0);
    }

    .mi-tip--left {
      right: calc(100% + 8px);
      top: 50%;
      transform: translateY(-50%) translateX(3px);
    }
    .mi-tip--left.mi-tip--visible {
      transform: translateY(-50%) translateX(0);
    }

    .mi-tip--right {
      left: calc(100% + 8px);
      top: 50%;
      transform: translateY(-50%) translateX(-3px);
    }
    .mi-tip--right.mi-tip--visible {
      transform: translateY(-50%) translateX(0);
    }
  `,Ft);l([m({type:String})],vt.prototype,"content");l([m({type:String,reflect:!0})],vt.prototype,"placement");l([m({type:Number})],vt.prototype,"delay");l([m({type:Boolean,reflect:!0})],vt.prototype,"disabled");l([P()],vt.prototype,"visible");function Dr(r="mi-tooltip"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,vt)}var Et,ki=(Et=class extends U{constructor(){super(...arguments),this.steps=[],this.active=0,this.orientation="horizontal",this.clickable=!1}resolveStatus(e,t){return e.status?e.status:t<this.active?"completed":t===this.active?"active":"pending"}handleStepClick(e,t){!this.clickable||e.disabled||(this.active=t,this.dispatchEvent(new CustomEvent("mi-step-click",{bubbles:!0,composed:!0,detail:{index:t,step:e}})))}renderIndicator(e,t){return e==="completed"?c`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`:e==="error"?c`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>`:c`${t+1}`}render(){const e=this.steps??[];return e.length===0?null:c`
      <ol part="base" class=${`mi-stepper mi-stepper--${this.orientation}`}>
        ${e.map((t,i)=>{const a=this.resolveStatus(t,i),s=i===e.length-1,o=`mi-node mi-node--${a}`;return c`
            <li
              part="step"
              class="mi-step"
              aria-current=${a==="active"?"step":k}
            >
              <div class="mi-step-head">
                ${this.clickable?c`
                      <button
                        type="button"
                        class=${o}
                        ?disabled=${!!t.disabled}
                        aria-label=${`Step ${i+1}: ${t.label} (${a})`}
                        @click=${()=>this.handleStepClick(t,i)}
                      >
                        ${this.renderIndicator(a,i)}
                      </button>
                    `:c`<span class=${o} aria-hidden="true">${this.renderIndicator(a,i)}</span>`}
                ${s?null:c`<span class=${`mi-connector ${a==="completed"?"mi-connector--done":""}`} aria-hidden="true"></span>`}
              </div>
              <div class="mi-step-body">
                <span class=${`mi-step-label ${a==="pending"?"mi-step-label--pending":""}`}>
                  ${t.label}
                  ${!this.clickable&&(a==="completed"||a==="error")?c`<span class="mi-sr-only"> (${a})</span>`:null}
                </span>
                ${t.description?c`<span class="mi-step-desc">${t.description}</span>`:null}
              </div>
            </li>
          `})}
      </ol>
    `}},Et.styles=K`
    :host {
      display: block;
      container-type: inline-size;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    .mi-stepper {
      display: flex;
      gap: 8px;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    .mi-stepper--horizontal {
      flex-direction: row;
      align-items: flex-start;
    }

    .mi-stepper--vertical {
      flex-direction: column;
      gap: 0;
    }

    .mi-step {
      position: relative;
      display: flex;
      flex: 1;
      min-width: 0;
    }

    .mi-stepper--horizontal .mi-step {
      flex-direction: column;
      align-items: flex-start;
      gap: 8px;
    }

    .mi-stepper--vertical .mi-step {
      flex-direction: row;
      align-items: flex-start;
      gap: 12px;
      padding-bottom: 20px;
    }

    .mi-stepper--vertical .mi-step:last-child {
      padding-bottom: 0;
    }

    .mi-step-head {
      display: flex;
      align-items: center;
      width: 100%;
      gap: 10px;
    }

    .mi-stepper--vertical .mi-step-head {
      width: auto;
      flex-direction: column;
      align-self: stretch;
    }

    .mi-node {
      width: 32px;
      height: 32px;
      border-radius: 999px;
      border: 2px solid var(--mi-border-strong, #CBD5E1);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text-muted, #475569);
      font-size: 0.82rem;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      padding: 0;
      font-family: inherit;
      transition: border-color 150ms ease, background-color 150ms ease, color 150ms ease, box-shadow 150ms ease;
    }

    button.mi-node {
      cursor: pointer;
    }

    button.mi-node:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    button.mi-node:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-node--active {
      border-color: var(--mi-primary, #7C3AED);
      background: var(--mi-primary, #7C3AED);
      color: var(--mi-primary-fg, #FFFFFF);
      box-shadow: 0 0 0 4px var(--mi-primary-glow, rgba(124, 58, 237, 0.22));
    }

    .mi-node--completed {
      border-color: var(--mi-success, #16A34A);
      background: var(--mi-success-bg, #DCFCE7);
      color: var(--mi-success-text, #15803D);
    }

    .mi-node--error {
      border-color: var(--mi-danger, #DC2626);
      background: var(--mi-danger-bg, #FEE2E2);
      color: var(--mi-danger-text, #B91C1C);
    }

    .mi-connector {
      flex: 1;
      height: 2px;
      border-radius: 999px;
      background: var(--mi-border, #E2E8F0);
      transition: background-color 200ms ease;
    }

    .mi-connector--done {
      background: var(--mi-success, #16A34A);
    }

    .mi-stepper--vertical .mi-connector {
      width: 2px;
      height: auto;
      min-height: 24px;
      flex: 1;
    }

    .mi-step-body {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
      padding-right: 12px;
    }

    .mi-step-label {
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--mi-text, #0F172A);
    }

    .mi-step-label--pending {
      color: var(--mi-text-muted, #475569);
    }

    .mi-step-desc {
      font-size: 0.78rem;
      color: var(--mi-text-muted, #475569);
      line-height: 1.4;
    }

    .mi-sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    @media (pointer: coarse) {
      button.mi-node {
        width: 44px;
        height: 44px;
      }
    }

    /* Auto-collapse horizontal stepper to vertical on narrow containers/mobile */
    @container (max-width: 560px) {
      .mi-stepper--horizontal {
        flex-direction: column;
        gap: 0;
      }
      .mi-stepper--horizontal .mi-step {
        flex-direction: row;
        gap: 12px;
        padding-bottom: 18px;
      }
      .mi-stepper--horizontal .mi-step:last-child {
        padding-bottom: 0;
      }
      .mi-stepper--horizontal .mi-step-head {
        width: auto;
        flex-direction: column;
        align-self: stretch;
      }
      .mi-stepper--horizontal .mi-connector {
        width: 2px;
        height: auto;
        min-height: 22px;
      }
    }
  `,Et);l([m({type:Array})],ki.prototype,"steps");l([m({type:Number})],ki.prototype,"active");l([m({type:String,reflect:!0})],ki.prototype,"orientation");l([m({type:Boolean})],ki.prototype,"clickable");function Ir(r="mi-stepper"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,ki)}var Ui=()=>typeof window<"u"&&typeof document<"u",Mo=class{constructor(r={}){this.listeners=new Set;const e=r.storagePrefix??"mimas-ui";this.presetKey=`${e}-preset`,this.modeKey=`${e}-mode`,this.target=r.target??(Ui()?document.documentElement:null);const t=this.readStorage(this.presetKey)??r.defaultPreset??"mimas",i=this.readStorage(this.modeKey)??r.defaultMode??"light";this.state={preset:t,mode:i,resolvedMode:this.resolveMode(i)},this.applyToDom()}getState(){return{...this.state}}setPreset(r){this.state={...this.state,preset:r},this.writeStorage(this.presetKey,r),this.applyToDom(),this.emit()}setMode(r){this.state={...this.state,mode:r,resolvedMode:this.resolveMode(r)},this.writeStorage(this.modeKey,r),this.applyToDom(),this.emit()}toggleMode(){const r=this.state.resolvedMode==="dark"?"light":"dark";return this.setMode(r),r}applyTokens(r){if(this.target)for(const[e,t]of Object.entries(r)){const i=e.startsWith("--")?e:`--mi-${e.replace(/_/g,"-")}`;this.target.style.setProperty(i,t)}}subscribe(r){return this.listeners.add(r),r(this.getState()),()=>{this.listeners.delete(r)}}resolveMode(r){return r!=="system"?r:!Ui()||typeof window.matchMedia!="function"?"light":window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}applyToDom(){this.target&&(this.target.setAttribute("data-mi-mode",this.state.resolvedMode),this.state.preset==="mimas"?this.target.removeAttribute("data-mi-preset"):this.target.setAttribute("data-mi-preset",this.state.preset))}emit(){const r=this.getState();for(const e of this.listeners)e(r)}readStorage(r){if(!Ui())return null;try{return window.localStorage.getItem(r)}catch{return null}}writeStorage(r,e){if(Ui())try{window.localStorage.setItem(r,e)}catch{}}},pa=null;function ir(){return pa||(pa=new Mo),pa}function So(){return typeof window>"u"||typeof window.matchMedia!="function"?!1:window.matchMedia("(prefers-reduced-motion: reduce)").matches}var Fo=["a[href]","button:not([disabled])","input:not([disabled])","select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(", ");function Aa(r){const e=document.activeElement,t=()=>Array.from(r.querySelectorAll(Fo)).filter(s=>!s.hasAttribute("aria-hidden")&&s.offsetParent!==null),i=s=>{if(s.key!=="Tab")return;const o=t();if(o.length===0)return;const n=o[0],d=o[o.length-1];s.shiftKey&&document.activeElement===n?(s.preventDefault(),d.focus()):!s.shiftKey&&document.activeElement===d&&(s.preventDefault(),n.focus())};r.addEventListener("keydown",i);const a=t()[0];return a==null||a.focus(),()=>{r.removeEventListener("keydown",i),e==null||e.focus()}}var Ei=null,Ba=!1;function Eo(){if(typeof window>"u")return null;const r=window.AudioContext||window.webkitAudioContext;return r?(Ei||(Ei=new r),Ei.state==="suspended"&&Ei.resume().catch(()=>{}),Ei):null}function tt(r,e,t,i,a,s){const o=r.currentTime+t,n=r.createOscillator(),d=r.createGain();n.type=a,n.frequency.setValueAtTime(e,o),d.gain.setValueAtTime(1e-4,o),d.gain.exponentialRampToValueAtTime(Math.max(2e-4,s),o+.012),d.gain.exponentialRampToValueAtTime(1e-4,o+i),n.connect(d),d.connect(r.destination),n.start(o),n.stop(o+i+.01)}function Oe(r,e={}){if(Ba||(e.respectReducedMotion??!0)&&So())return;const t=Eo();if(!t)return;const i=Math.min(.4,Math.max(.01,e.volume??.14));switch(r){case"click":tt(t,560,0,.045,"sine",i*.55);break;case"success":tt(t,523.25,0,.11,"sine",i),tt(t,659.25,.075,.15,"sine",i);break;case"error":tt(t,210,0,.11,"triangle",i),tt(t,155,.095,.14,"triangle",i);break;case"warning":tt(t,440,0,.09,"sine",i*.9),tt(t,440,.11,.09,"sine",i*.9);break;case"info":tt(t,620,0,.11,"sine",i*.85);break}}function zr(r){Ba=r}function Ao(){return Ba}var Bo=new Set(["http:","https:","mailto:","tel:"]),_o=/^data:image\/(?:png|jpeg|jpg|gif|webp|avif);base64,[a-z0-9+/=\s]+$/i;function fe(r,e={}){const t=e.fallback??"";if(!r)return t;const i=r.replace(/[\u0000-\u001F\u007F]/g,"").trim();if(!i||i.startsWith("//")||i.startsWith("/\\")||i.startsWith("\\"))return t;if(i.startsWith("#")||i.startsWith("/")||i.startsWith("./")||i.startsWith("../")||e.allowDataImage&&_o.test(i))return i;try{const a=new URL(i,"https://mimas.local");if(Bo.has(a.protocol))return i}catch{return t}return t}var At,Ke=(At=class extends U{constructor(){super(...arguments),this.checked=!1,this.label="",this.description="",this.size="md",this.labelPosition="right",this.disabled=!1,this.sound=!1}toggle(){this.disabled||(this.checked=!this.checked,this.sound&&Oe("click"),this.dispatchEvent(new CustomEvent("mi-change",{bubbles:!0,composed:!0,detail:{checked:this.checked}})))}handleBlur(){this.dispatchEvent(new CustomEvent("mi-blur",{bubbles:!0,composed:!0}))}render(){const e=["mi-switch",this.labelPosition==="left"?"mi-switch--left":"",this.disabled?"mi-switch--disabled":""].filter(Boolean).join(" "),t=["mi-track",`mi-track--${this.size}`,this.checked?"mi-track--checked":""].filter(Boolean).join(" ");return c`
      <div class=${e} @click=${this.toggle}>
        <button
          part="base"
          type="button"
          role="switch"
          class=${t}
          aria-checked=${this.checked?"true":"false"}
          aria-label=${this.label||"Toggle switch"}
          ?disabled=${this.disabled}
          @click=${i=>{i.stopPropagation(),this.toggle()}}
          @blur=${this.handleBlur}
        >
          <span part="thumb" class="mi-thumb"></span>
        </button>

        ${this.label||this.description?c`
              <span class="mi-text">
                ${this.label?c`<span part="label" class="mi-label">${this.label}</span>`:null}
                ${this.description?c`<span class="mi-desc">${this.description}</span>`:null}
              </span>
            `:c`<slot></slot>`}
      </div>
    `}},At.styles=K`
    :host {
      display: inline-block;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      --mi-switch-transition: var(--mi-transition, 200ms cubic-bezier(0.2, 0.8, 0.2, 1));
    }

    .mi-switch {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      cursor: pointer;
      user-select: none;
    }

    .mi-switch--left {
      flex-direction: row-reverse;
    }

    .mi-switch--disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }

    .mi-track {
      position: relative;
      display: inline-flex;
      align-items: center;
      padding: 2px;
      border: none;
      border-radius: 9999px;
      background: var(--mi-border-strong, #CBD5E1);
      cursor: inherit;
      flex-shrink: 0;
      transition: background-color var(--mi-switch-transition), box-shadow var(--mi-switch-transition);
    }

    .mi-track--sm {
      width: 34px;
      height: 20px;
    }

    .mi-track--md {
      width: 42px;
      height: 24px;
    }

    .mi-track--lg {
      width: 50px;
      height: 28px;
    }

    .mi-track--checked {
      background: var(--mi-primary, #7C3AED);
      box-shadow: 0 2px 10px var(--mi-primary-glow, rgba(124, 58, 237, 0.3));
    }

    .mi-track:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-thumb {
      display: block;
      border-radius: 9999px;
      background: #FFFFFF;
      box-shadow: 0 1px 3px rgba(15, 23, 42, 0.25);
      transition: transform var(--mi-switch-transition);
    }

    .mi-track--sm .mi-thumb {
      width: 16px;
      height: 16px;
    }
    .mi-track--sm.mi-track--checked .mi-thumb {
      transform: translateX(14px);
    }

    .mi-track--md .mi-thumb {
      width: 20px;
      height: 20px;
    }
    .mi-track--md.mi-track--checked .mi-thumb {
      transform: translateX(18px);
    }

    .mi-track--lg .mi-thumb {
      width: 24px;
      height: 24px;
    }
    .mi-track--lg.mi-track--checked .mi-thumb {
      transform: translateX(22px);
    }

    .mi-text {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .mi-label {
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--mi-text, #0F172A);
      line-height: 1.3;
    }

    .mi-desc {
      font-size: 0.75rem;
      color: var(--mi-text-muted, #64748B);
    }
  `,At);l([m({type:Boolean,reflect:!0})],Ke.prototype,"checked");l([m({type:String})],Ke.prototype,"label");l([m({type:String})],Ke.prototype,"description");l([m({type:String,reflect:!0})],Ke.prototype,"size");l([m({type:String,attribute:"label-position"})],Ke.prototype,"labelPosition");l([m({type:Boolean,reflect:!0})],Ke.prototype,"disabled");l([m({type:Boolean,reflect:!0})],Ke.prototype,"sound");function Pr(r="mi-switch"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,Ke)}function To(r,e,t={}){const i=t.placement??"bottom-start",a=t.offset??6,s=t.viewportPadding??8,o=typeof window<"u"?window.innerWidth:1280,n=typeof window<"u"?window.innerHeight:800;let d=i.split("-")[0];const u=i.split("-")[1]??"center";d==="bottom"&&r.bottom+a+e.height+s>n&&r.top-a-e.height>=s?d="top":d==="top"&&r.top-a-e.height<s&&r.bottom+a+e.height+s<=n?d="bottom":d==="right"&&r.right+a+e.width+s>o&&r.left-a-e.width>=s?d="left":d==="left"&&r.left-a-e.width<s&&r.right+a+e.width+s<=o&&(d="right");let h=0,f=0;d==="bottom"||d==="top"?(h=d==="bottom"?r.bottom+a:r.top-e.height-a,u==="start"?f=r.left:u==="end"?f=r.right-e.width:f=r.left+(r.width-e.width)/2):(f=d==="right"?r.right+a:r.left-e.width-a,u==="start"?h=r.top:u==="end"?h=r.bottom-e.height:h=r.top+(r.height-e.height)/2),f=Math.max(s,Math.min(f,o-e.width-s)),h=Math.max(s,Math.min(h,n-e.height-s));const v=u==="center"?d:`${d}-${u}`;return{top:h,left:f,resolvedPlacement:v}}function ar(r,e,t=8){const i=typeof window<"u"?window.innerWidth:1280,a=typeof window<"u"?window.innerHeight:800,s=e.getBoundingClientRect(),o=Math.max(t,Math.min(r.x,i-s.width-t)),n=Math.max(t,Math.min(r.y,a-s.height-t));e.style.position="fixed",e.style.top=`${Math.round(n)}px`,e.style.left=`${Math.round(o)}px`}function yt(r,e,t={}){const i=()=>{if(!r.isConnected||!e.isConnected)return;const o=r.getBoundingClientRect();t.matchWidth&&(e.style.minWidth=`${Math.round(o.width)}px`);const n=e.getBoundingClientRect(),d=To(o,{width:n.width||220,height:n.height||120},t);e.style.position="fixed",e.style.top=`${Math.round(d.top)}px`,e.style.left=`${Math.round(d.left)}px`,e.dataset.placement=d.resolvedPlacement};i();const a=typeof requestAnimationFrame<"u"?requestAnimationFrame(i):0;if(typeof window>"u")return()=>{};window.addEventListener("scroll",i,!0),window.addEventListener("resize",i);let s;return typeof ResizeObserver<"u"&&(s=new ResizeObserver(i),s.observe(r),s.observe(e)),()=>{a&&typeof cancelAnimationFrame<"u"&&cancelAnimationFrame(a),window.removeEventListener("scroll",i,!0),window.removeEventListener("resize",i),s==null||s.disconnect()}}var ot=[],Hi=!1;function rr(r){if(r.key!=="Escape"||r.defaultPrevented||ot.length===0)return;const e=ot[ot.length-1];e&&(r.preventDefault(),r.stopPropagation(),e.onEscape())}function sr(){typeof document>"u"||(ot.length>0&&!Hi?(document.addEventListener("keydown",rr,!0),Hi=!0):ot.length===0&&Hi&&(document.removeEventListener("keydown",rr,!0),Hi=!1))}function ue(r){const e=Symbol("mi-overlay");return ot.push({id:e,onEscape:r}),sr(),()=>{const t=ot.findIndex(i=>i.id===e);t!==-1&&(ot.splice(t,1),sr())}}var Do=["sum","avg","count"],Io=["count"];function or(r){return Array.isArray(r.aggregateOps)&&r.aggregateOps.length>0?r.aggregateOps:r.type==="number"||r.type==="currency"||r.type==="progress"||r.type==="segmented"?Do:Io}function nr(r,e,t){if(e==="count")return`${t}`;if(r.type==="currency")try{return new Intl.NumberFormat(r.locale??"en-US",{style:"currency",currency:r.currency??"USD",maximumFractionDigits:Number.isInteger(t)?0:2}).format(t)}catch{return`${r.currency??"USD"} ${Math.round(t)}`}const i=Number.isInteger(t)?String(t):t.toFixed(1);return r.type==="progress"||r.type==="segmented"?`${Math.round(t)}%`:`${i}${r.suffix??""}`}function zo(r){return r==null||typeof r=="boolean"||typeof r=="string"&&r.trim()===""?!1:Number.isFinite(Number(r))}function Po(r,e,t,i){const a=t==="sum"?"Sum":t==="avg"?"Avg":t==="min"?"Min":t==="max"?"Max":t==="count"?"Count":"";if(i!==void 0)return{label:a,value:typeof i=="number"?nr(e,t==="none"?"sum":t,i):String(i)};if(t==="none")return null;if(t==="count")return{label:"Count",value:String(r.length)};const s=r.map(n=>n.row[e.key]).filter(n=>zo(n)).map(n=>Number(n));if(s.length===0)return{label:a,value:"—"};let o=0;return t==="sum"?o=s.reduce((n,d)=>n+d,0):t==="avg"?o=s.reduce((n,d)=>n+d,0)/s.length:t==="min"?o=Math.min(...s):t==="max"&&(o=Math.max(...s)),{label:a,value:nr(e,t,o)}}function Or(r){const e=r.trim().split(/\s+/).filter(Boolean);return e.length===0?"?":e.length===1?e[0].slice(0,2).toUpperCase():`${e[0][0]}${e[e.length-1][0]}`.toUpperCase()}function at(r,e){if(e==null)return"";if(r.type==="avatar"){if(typeof e=="string")return e;if(typeof e=="object"){const t=e;return[t.name,t.subtitle].filter(Boolean).join(" ")}}if(r.type==="avatars"&&Array.isArray(e))return e.map(t=>typeof t=="string"?t:(t==null?void 0:t.name)??"").filter(Boolean).join(", ");if(r.type==="currency"){if(typeof e=="boolean"||typeof e=="string"&&e.trim()==="")return"";const t=Number(e);if(Number.isFinite(t))try{return new Intl.NumberFormat(r.locale??"en-US",{style:"currency",currency:r.currency??"USD",maximumFractionDigits:Number.isInteger(t)?0:2}).format(t)}catch{return`${r.currency??"USD"} ${t}`}return""}if(Array.isArray(e))return e.join(";");if(typeof e=="object"){const t=e;return typeof t.label=="string"?t.label:typeof t.name=="string"?t.name:JSON.stringify(t)}return String(e)}function Oo(r,e){const t=Array.isArray(e)?e.map(F=>Number(F)).filter(F=>!Number.isNaN(F)):[];if(t.length<2)return c`<span class="mi-num-cell">—</span>`;const i=88,a=26,s=Math.min(...t),o=Math.max(...t),n=o-s||1,d=i/(t.length-1),u=t.map((F,L)=>{const J=Number((L*d).toFixed(1)),se=Number((a-3-(F-s)/n*(a-6)).toFixed(1));return{x:J,y:se}}),h=u.map(F=>`${F.x},${F.y}`).join(" "),f=`0,${a} ${h} ${i},${a}`,v=t[0],w=t[t.length-1],C=v!==0?Math.round((w-v)/Math.abs(v)*100):0,M=w>=v,E=r.sparklineAutoColor?M?"var(--mi-success, #16A34A)":"var(--mi-danger, #DC2626)":"var(--mi-primary, #7C3AED)",b=u[u.length-1];return c`
    <div class="mi-spark-wrap" title=${`Min: ${s} · Max: ${o} · Latest: ${w}`}>
      <svg class="mi-spark-svg" width=${i} height=${a} viewBox=${`0 0 ${i} ${a}`} aria-hidden="true">
        ${Q`
          <polygon points=${f} fill=${E} fill-opacity="0.14" />
          <polyline points=${h} fill="none" stroke=${E} stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          <circle cx=${b.x} cy=${b.y} r="2.6" fill=${E} />
        `}
      </svg>
      <span class=${`mi-spark-delta ${M?"mi-spark-delta--up":"mi-spark-delta--down"}`}>
        ${M?"+":""}${C}%
      </span>
    </div>
  `}function Lo(r){const e=typeof r=="string"?{name:r}:typeof r=="object"&&r!==null?{name:String(r.name??"Unknown"),subtitle:r.subtitle,src:r.src}:{name:"—"},t=e.src?fe(e.src):"";return c`
    <div class="mi-avatar-cell">
      <span class="mi-mini-avatar" aria-hidden="true">
        ${t?c`<img src=${t} alt="" />`:Or(e.name)}
      </span>
      <span class="mi-avatar-meta">
        <span class="mi-avatar-name">${e.name}</span>
        ${e.subtitle?c`<span class="mi-avatar-sub">${e.subtitle}</span>`:null}
      </span>
    </div>
  `}function Ro(r,e){const t=Array.isArray(e)?e:[];if(t.length===0)return c`<span class="mi-num-cell">—</span>`;const i=Math.max(1,r.maxAvatars??3),a=t.slice(0,i),s=t.length-a.length;return c`
    <div class="mi-avatar-stack" role="group" aria-label=${at(r,e)}>
      ${a.map(o=>{const n=typeof o=="string"?o:String((o==null?void 0:o.name)??"?"),d=typeof o=="object"&&o!==null?o.src:void 0,u=d?fe(d):"";return c`
          <span class="mi-mini-avatar mi-mini-avatar--stacked" title=${n}>
            ${u?c`<img src=${u} alt=${n} />`:Or(n)}
          </span>
        `})}
      ${s>0?c`<span class="mi-mini-avatar mi-mini-avatar--more">+${s}</span>`:null}
    </div>
  `}function No(r){const e=Math.max(0,Math.min(100,Number(r)||0)),t=Math.round(e/20),i=e>=75?"high":e>=40?"mid":"low";return c`
    <div class="mi-seg-wrap" title=${`${e}%`}>
      <div class="mi-seg-bars" aria-hidden="true">
        ${[1,2,3,4,5].map(a=>c`<span class=${`mi-seg-bar ${a<=t?`mi-seg-bar--${i}`:""}`}></span>`)}
      </div>
      <span class="mi-num-cell">${e}%</span>
    </div>
  `}function Vo(r){const e=String(r??"low").toLowerCase(),t=e==="urgent"||e==="high"||e==="medium"?e:"low",i=t==="urgent"?4:t==="high"?3:t==="medium"?2:1,a=t==="urgent"?"Urgent":t==="high"?"High":t==="medium"?"Medium":"Low";return c`
    <span class=${`mi-priority mi-priority--${t}`}>
      <span class="mi-prio-bars" aria-hidden="true">
        ${[1,2,3,4].map(s=>c`<span class=${`mi-prio-bar mi-prio-bar--${s} ${s<=i?"is-on":""}`}></span>`)}
      </span>
      <span>${a}</span>
    </span>
  `}function Uo(r,e){var a,s;const t=e[r.key];if(r.type==="sparkline")return Oo(r,t);if(r.type==="avatar")return Lo(t);if(r.type==="avatars")return Ro(r,t);if(r.type==="segmented")return No(t);if(r.type==="priority")return Vo(t);if(r.type==="currency"){const o=at(r,t);return c`<span class="mi-num-cell mi-currency-cell">${o||"—"}${r.suffix??""}</span>`}const i=t==null?"—":at(r,t)||"—";if(r.type==="code")return c`<span class="mi-code-cell">${i}${r.suffix??""}</span>`;if(r.type==="number")return c`<span class="mi-num-cell">${i}${r.suffix??""}</span>`;if(r.type==="badge"){const o=i.toLowerCase(),n=((a=r.badgeMap)==null?void 0:a[i])??((s=r.badgeMap)==null?void 0:s[o])??(o==="stable"||o==="active"||o==="won"||o==="done"?"success":o==="pro"||o==="beta"||o==="in progress"||o==="negotiation"?"primary":o==="planned"||o==="warning"||o==="proposal"||o==="review"?"warning":o==="lost"||o==="blocked"||o==="urgent"?"danger":"neutral");return c`<span class="mi-pill mi-pill--${n}">${i}</span>`}if(r.type==="progress"){const o=Math.max(0,Math.min(100,Number(t)||0));return c`
      <div class="mi-progress-wrap">
        <div class="mi-progress-track">
          <div class="mi-progress-bar" style="width: ${o}%;"></div>
        </div>
        <span class="mi-num-cell">${o}%</span>
      </div>
    `}return c`${i}${r.suffix??""}`}function Ho(r,e){if(r==null||r==="")return"Ungrouped";if(e)return at(e,r).trim()||"Ungrouped";if(typeof r=="object"){const t=r;if(typeof t.name=="string"&&t.name.trim())return t.name.trim();if(typeof t.label=="string"&&t.label.trim())return t.label.trim()}return String(r).trim()||"Ungrouped"}function jo(r,e,t,i){const a=new Map;for(const o of r){const n=Ho(o.row[e],i),d=a.get(n);d?d.push(o):a.set(n,[o])}const s=[];for(const[o,n]of a.entries()){const d=(t==null?void 0:t[o])??(t==null?void 0:t[o.toLowerCase()]),u=o.toLowerCase(),h=u==="done"||u==="won"||u==="completed"?"success":u==="in progress"||u==="active"||u==="negotiation"?"primary":u==="in review"||u==="proposal"||u==="todo"?"warning":u==="blocked"||u==="urgent"?"danger":"neutral";s.push({groupKey:o,label:(d==null?void 0:d.label)??o,tone:(d==null?void 0:d.tone)??h,description:d==null?void 0:d.description,items:n})}return s}var lr={urgent:4,high:3,medium:2,low:1},Bt,G=(Bt=class extends U{constructor(){super(...arguments),this.columns=[],this.rows=[],this.rowKey="id",this.mode="client",this.searchable=!0,this.searchPlaceholder="Search records...",this.search="",this.sortBy="",this.sortDir="asc",this.paginated=!0,this.page=1,this.pageSize=6,this.total=0,this.selectable=!1,this.selectedKeys=[],this.striped=!1,this.compact=!1,this.loading=!1,this.emptyText="No matching records found.",this.responsive="stack",this.stickyHeader=!1,this.maxHeight="",this.childrenKey="",this.defaultExpandAll=!1,this.columnToggle=!1,this.exportable=!1,this.exportFilename="mimas-table-export.csv",this.groupBy="",this.showSummary=!1,this.rowActions=[],this.internalSearch="",this.hiddenColumnKeys=[],this.columnMenuOpen=!1,this.expandedKeys=[],this.collapsedGroups=[],this.activeAggOps={},this.openActionRow=null,this.expandedInitialized=!1,this.searchTimer=null,this.actionTriggerBtn=null,this.onOutsidePointerDown=e=>{var t;if(this.openActionRow)if(!e.composedPath().includes(this))this.closeRowMenu();else{const i=(t=this.shadowRoot)==null?void 0:t.querySelector(".mi-action-menu"),a=e.composedPath(),s=this.actionTriggerBtn?a.includes(this.actionTriggerBtn):!1;!(i?a.includes(i):!1)&&!s&&this.closeRowMenu()}},this.handleActionMenuKeyDown=e=>{var o;const t=e.currentTarget;if(!t)return;const i=Array.from(t.querySelectorAll("button.mi-action-item:not(:disabled)"));if(i.length===0)return;const a=(o=this.shadowRoot)==null?void 0:o.activeElement,s=a?i.indexOf(a):-1;e.key==="ArrowDown"?(e.preventDefault(),i[(s+1)%i.length].focus()):e.key==="ArrowUp"?(e.preventDefault(),i[s<=0?i.length-1:s-1].focus()):e.key==="Home"?(e.preventDefault(),i[0].focus()):e.key==="End"?(e.preventDefault(),i[i.length-1].focus()):e.key==="Tab"&&this.closeRowMenu()}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&document.addEventListener("pointerdown",this.onOutsidePointerDown,!0)}willUpdate(e){if((e.has("rows")||e.has("groupBy"))&&this.openActionRow&&this.closeRowMenu(),e.has("search")&&this.search!==this.internalSearch&&(this.internalSearch=this.search),e.has("columns")){const t=(this.columns??[]).filter(i=>i.hidden).map(i=>i.key);t.length>0&&this.hiddenColumnKeys.length===0&&(this.hiddenColumnKeys=t)}if((e.has("rows")||e.has("defaultExpandAll"))&&this.defaultExpandAll&&this.childrenKey&&!this.expandedInitialized){this.expandedInitialized=!0;const t=[],i=(a,s)=>{a.forEach((o,n)=>{const d=this.getRowId(o,n,s),u=o[this.childrenKey];Array.isArray(u)&&u.length>0&&(t.push(d),i(u,`${d}-`))})};i(this.rows??[],""),this.expandedKeys=t}}disconnectedCallback(){var e,t;typeof document<"u"&&document.removeEventListener("pointerdown",this.onOutsidePointerDown,!0),(e=this.cleanupActionFloating)==null||e.call(this),this.cleanupActionFloating=void 0,(t=this.releaseActionOverlay)==null||t.call(this),this.releaseActionOverlay=void 0,this.searchTimer!==null&&(window.clearTimeout(this.searchTimer),this.searchTimer=null),super.disconnectedCallback()}get visibleColumns(){const e=new Set(this.hiddenColumnKeys),t=(this.columns??[]).filter(i=>!e.has(i.key));return t.length>0?t:(this.columns??[]).slice(0,1)}get hasRowActions(){return Array.isArray(this.rowActions)&&this.rowActions.length>0}get hasSummaryRow(){return this.showSummary?!0:this.visibleColumns.some(e=>e.aggregate&&e.aggregate!=="none")}getRowId(e,t,i=""){const a=e[this.rowKey];return a!=null?String(a):`${i}${t}`}matchesSearch(e,t){return t?this.columns.some(i=>at(i,e[i.key]).toLowerCase().includes(t)):!0}flattenTree(e,t,i=0,a=""){const s=[],o=new Set(this.expandedKeys);return e.forEach((n,d)=>{const u=this.getRowId(n,d,a),h=this.childrenKey?n[this.childrenKey]:void 0,f=Array.isArray(h)?h:[],v=f.length>0?this.flattenTree(f,t,i+1,`${u}-`):[],w=this.matchesSearch(n,t);if(t&&!w&&v.length===0)return;const C=!!(t&&v.length>0)||o.has(u);s.push({row:n,key:u,depth:i,hasChildren:f.length>0,childCount:f.length,isExpanded:C}),f.length>0&&C&&s.push(...v)}),s}get processedRows(){const e=this.rows??[];if(this.mode==="server"){const u=this.flattenTree(e,""),h=this.total||u.length,f=Math.max(1,Math.ceil(h/Math.max(1,this.pageSize)));return{visible:u,allMatched:u,totalCount:h,totalPages:f}}let t=[...e];if(this.sortBy){const u=this.sortBy,h=this.columns.find(v=>v.key===u),f=this.sortDir==="desc"?-1:1;t.sort((v,w)=>{const C=v[u],M=w[u];if((h==null?void 0:h.type)==="priority"){const F=lr[String(C??"").toLowerCase()]??0,L=lr[String(M??"").toLowerCase()]??0;return(F-L)*f}if(typeof C=="number"&&typeof M=="number")return(C-M)*f;const E=h?at(h,C):String(C??""),b=h?at(h,M):String(M??"");return E.localeCompare(b)*f})}const i=this.internalSearch.trim().toLowerCase(),a=this.flattenTree(t,i),s=a.length,o=Math.max(1,Math.ceil(s/Math.max(1,this.pageSize))),n=Math.min(Math.max(1,this.page),o);if(!this.paginated||this.groupBy)return{visible:a,allMatched:a,totalCount:s,totalPages:1};const d=(n-1)*this.pageSize;return{visible:a.slice(d,d+this.pageSize),allMatched:a,totalCount:s,totalPages:o}}toggleGroup(e){const t=new Set(this.collapsedGroups);t.has(e)?t.delete(e):t.add(e),this.collapsedGroups=Array.from(t)}cycleColumnAggregate(e){const t=or(e);if(t.length<=1)return;const i=this.activeAggOps[e.key]??e.aggregate??t[0],a=t.indexOf(i),s=t[(a+1)%t.length];this.activeAggOps={...this.activeAggOps,[e.key]:s}}openRowMenu(e,t,i,a){var s,o;if(a.stopPropagation(),((s=this.openActionRow)==null?void 0:s.key)===e.key){this.closeRowMenu();return}this.openActionRow={key:e.key,row:e.row,index:t},this.actionTriggerBtn=i,(o=this.releaseActionOverlay)==null||o.call(this),this.releaseActionOverlay=ue(()=>this.closeRowMenu(!0)),this.updateComplete.then(()=>{var d,u,h;if(!this.openActionRow||!this.isConnected)return;const n=(d=this.shadowRoot)==null?void 0:d.querySelector(".mi-action-menu");n&&this.actionTriggerBtn&&((u=this.cleanupActionFloating)==null||u.call(this),this.cleanupActionFloating=yt(this.actionTriggerBtn,n,{placement:"bottom-end",offset:4}),(h=n.querySelector("button.mi-action-item:not(:disabled)"))==null||h.focus())})}closeRowMenu(e=!1){var i,a;const t=this.actionTriggerBtn;this.openActionRow=null,this.actionTriggerBtn=null,(i=this.cleanupActionFloating)==null||i.call(this),this.cleanupActionFloating=void 0,(a=this.releaseActionOverlay)==null||a.call(this),this.releaseActionOverlay=void 0,e&&t&&this.updateComplete.then(()=>{var s;this.isConnected&&((s=t.focus)==null||s.call(t))})}triggerRowAction(e){if(e.disabled||!this.openActionRow)return;const{key:t,row:i,index:a}=this.openActionRow;this.closeRowMenu(!0),this.dispatchEvent(new CustomEvent("mi-row-action",{bubbles:!0,composed:!0,detail:{actionId:e.id,action:e,row:i,rowKey:t,index:a}}))}toggleExpand(e,t){t.stopPropagation();const i=new Set(this.expandedKeys);i.has(e)?i.delete(e):i.add(e),this.expandedKeys=Array.from(i),this.dispatchEvent(new CustomEvent("mi-expand-change",{bubbles:!0,composed:!0,detail:{expandedKeys:this.expandedKeys}}))}toggleColumnVisibility(e){const t=new Set(this.hiddenColumnKeys);t.has(e)?t.delete(e):this.columns.length-t.size>1&&t.add(e),this.hiddenColumnKeys=Array.from(t)}exportCsv(){const e=this.visibleColumns,{allMatched:t}=this.processedRows,i=n=>/[",\n\r]/.test(n)?`"${n.replace(/"/g,'""')}"`:n,a=e.map(n=>i(n.label)).join(","),s=t.map(n=>e.map(d=>i(at(d,n.row[d.key]))).join(",")).join(`
`),o=`${a}
${s}`;if(typeof window<"u"&&typeof Blob<"u"){const n=new Blob([o],{type:"text/csv;charset=utf-8;"}),d=URL.createObjectURL(n),u=document.createElement("a");u.href=d,u.download=this.exportFilename||"mimas-table-export.csv",u.click(),URL.revokeObjectURL(d)}this.dispatchEvent(new CustomEvent("mi-export",{bubbles:!0,composed:!0,detail:{csv:o,rowCount:t.length}}))}emitQuery(){const e={page:this.page,pageSize:this.pageSize,search:this.internalSearch,sortBy:this.sortBy,sortDir:this.sortDir};this.dispatchEvent(new CustomEvent("mi-query-change",{detail:e,bubbles:!0,composed:!0}))}handleSearchInput(e){const t=e.target.value;this.internalSearch=t,this.search=t,this.page=1,this.mode==="server"?(this.searchTimer!==null&&window.clearTimeout(this.searchTimer),this.searchTimer=window.setTimeout(()=>{this.searchTimer=null,this.emitQuery()},240)):this.emitQuery()}clearSearch(){this.internalSearch="",this.search="",this.page=1,this.emitQuery()}handleSort(e){e.sortable&&(this.sortBy===e.key?this.sortDir=this.sortDir==="asc"?"desc":"asc":(this.sortBy=e.key,this.sortDir="asc"),this.page=1,this.dispatchEvent(new CustomEvent("mi-sort-change",{detail:{sortBy:this.sortBy,sortDir:this.sortDir},bubbles:!0,composed:!0})),this.emitQuery())}goToPage(e,t){const i=Math.min(Math.max(1,e),t);i!==this.page&&(this.page=i,this.dispatchEvent(new CustomEvent("mi-page-change",{detail:{page:this.page,pageSize:this.pageSize},bubbles:!0,composed:!0})),this.emitQuery())}toggleRowSelection(e,t){const i=new Set(this.selectedKeys);i.has(e)?i.delete(e):i.add(e),this.updateSelection(Array.from(i),t)}toggleAllVisible(e,t){const i=new Set(this.selectedKeys);t.forEach(a=>{e?i.add(a.key):i.delete(a.key)}),this.updateSelection(Array.from(i),t)}updateSelection(e,t){this.selectedKeys=e;const i=new Set(e),a=t.filter(o=>i.has(o.key)).map(o=>o.row),s={selectedKeys:e,selectedRows:a};this.dispatchEvent(new CustomEvent("mi-selection-change",{detail:s,bubbles:!0,composed:!0}))}renderDataRow(e,t,i,a){var n;const s=this.selectedKeys.includes(e.key),o=((n=this.openActionRow)==null?void 0:n.key)===e.key;return c`
      <tr
        part="row"
        class="clickable ${s?"selected":""}"
        @click=${()=>this.dispatchEvent(new CustomEvent("mi-row-click",{detail:{row:e.row,index:t},bubbles:!0,composed:!0}))}
      >
        ${this.selectable?c`
              <td class="mi-check-cell" data-label="Select" @click=${d=>d.stopPropagation()}>
                <input
                  type="checkbox"
                  .checked=${s}
                  aria-label="Select row ${e.key}"
                  @change=${()=>this.toggleRowSelection(e.key,a)}
                />
              </td>
            `:k}
        ${i.map((d,u)=>{const h=d.pin==="left"?"mi-pin-left":d.pin==="right"?"mi-pin-right":"",f=[d.minWidth?`min-width:${d.minWidth};`:"",d.width?`width:${d.width};`:""].join(""),v=Uo(d,e.row);return c`
            <td
              class="${d.align?`align-${d.align}`:""} ${h}"
              style=${f}
              data-label=${d.label}
            >
              ${u===0&&this.childrenKey?c`
                    <div class="mi-tree-cell" style=${`padding-left: ${e.depth*22}px;`}>
                      ${e.hasChildren?c`
                            <button
                              type="button"
                              class=${`mi-tree-toggle ${e.isExpanded?"is-open":""}`}
                              aria-expanded=${e.isExpanded?"true":"false"}
                              aria-label=${e.isExpanded?"Collapse row":"Expand row"}
                              @click=${w=>this.toggleExpand(e.key,w)}
                            >
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">
                                <polyline points="9 18 15 12 9 6" />
                              </svg>
                            </button>
                          `:c`<span class="mi-tree-spacer"></span>`}
                      <span>${v}</span>
                      ${e.hasChildren?c`<span class="mi-tree-count">${e.childCount}</span>`:k}
                    </div>
                  `:v}
            </td>
          `})}
        ${this.hasRowActions?c`
              <td class="mi-actions-cell" data-label="Actions" @click=${d=>d.stopPropagation()}>
                <button
                  type="button"
                  class="mi-row-act-btn"
                  aria-label="Row actions for ${e.key}"
                  aria-haspopup="menu"
                  aria-expanded=${o?"true":"false"}
                  @click=${d=>this.openRowMenu(e,t,d.currentTarget,d)}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <circle cx="5" cy="12" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="19" cy="12" r="2" />
                  </svg>
                </button>
              </td>
            `:k}
      </tr>
    `}render(){const e=this.visibleColumns,{visible:t,allMatched:i,totalCount:a,totalPages:s}=this.processedRows,o=Math.min(Math.max(1,this.page),s),n=a===0?0:(o-1)*this.pageSize+1,d=Math.min(a,o*this.pageSize),u=t.length>0&&t.every(b=>this.selectedKeys.includes(b.key)),h=e.length+(this.selectable?1:0)+(this.hasRowActions?1:0),f=[];for(let b=1;b<=s;b++)(b===1||b===s||Math.abs(b-o)<=1)&&f.push(b);const v=this.searchable||this.selectable||this.columnToggle||this.exportable,w=this.maxHeight?`max-height: ${this.maxHeight};`:"",C=this.groupBy?this.columns.find(b=>b.key===this.groupBy):void 0,M=this.groupBy?jo(t,this.groupBy,this.groupMeta,C):null,E=new Map;return t.forEach((b,F)=>E.set(b,F)),c`
      <div class="mi-table-shell" part="base">
        ${v?c`
              <div class="mi-toolbar" part="toolbar">
                ${this.searchable?c`
                      <div class="mi-search-wrap">
                        <span class="mi-search-icon" aria-hidden="true">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="11" cy="11" r="8"></circle>
                            <path d="m21 21-4.3-4.3"></path>
                          </svg>
                        </span>
                        <input
                          class="mi-search-input"
                          type="text"
                          .value=${this.internalSearch}
                          placeholder=${this.searchPlaceholder}
                          aria-label=${this.searchPlaceholder}
                          @input=${this.handleSearchInput}
                        />
                        ${this.internalSearch?c`<button class="mi-search-clear" type="button" aria-label="Clear search" @click=${this.clearSearch}>×</button>`:k}
                      </div>
                    `:c`<div></div>`}

                <div class="mi-toolbar-right">
                  ${this.selectable&&this.selectedKeys.length>0?c`<span class="mi-selected-pill">${this.selectedKeys.length} selected</span>`:k}
                  <span>${a} ${a===1?"record":"records"}</span>

                  ${this.columnToggle?c`
                        <div class="mi-col-picker-wrap">
                          <button
                            type="button"
                            class="mi-tool-btn"
                            aria-expanded=${this.columnMenuOpen?"true":"false"}
                            @click=${()=>this.columnMenuOpen=!this.columnMenuOpen}
                          >
                            Columns (${e.length}/${this.columns.length})
                          </button>
                          ${this.columnMenuOpen?c`
                                <div class="mi-col-popover" role="menu">
                                  ${this.columns.map(b=>c`
                                      <label class="mi-col-opt">
                                        <input
                                          type="checkbox"
                                          .checked=${!this.hiddenColumnKeys.includes(b.key)}
                                          @change=${()=>this.toggleColumnVisibility(b.key)}
                                        />
                                        <span>${b.label}</span>
                                      </label>
                                    `)}
                                </div>
                              `:k}
                        </div>
                      `:k}

                  ${this.exportable?c`<button type="button" class="mi-tool-btn" @click=${this.exportCsv}>Export CSV</button>`:k}

                  <slot name="toolbar-actions"></slot>
                </div>
              </div>
            `:k}

        <div class=${`mi-table-scroll ${this.stickyHeader?"mi-sticky-header":""}`} style=${w}>
          <table part="table">
            <thead part="thead">
              <tr>
                ${this.selectable?c`
                      <th class="mi-check-cell">
                        <input
                          type="checkbox"
                          .checked=${u}
                          aria-label="Select all rows"
                          @change=${b=>this.toggleAllVisible(b.target.checked,t)}
                        />
                      </th>
                    `:k}
                ${e.map(b=>{const F=this.sortBy===b.key,L=b.sortable?F?this.sortDir==="asc"?"ascending":"descending":"none":k,J=b.pin==="left"?"mi-pin-left":b.pin==="right"?"mi-pin-right":"",se=[b.width?`width:${b.width};`:"",b.minWidth?`min-width:${b.minWidth};`:""].join("");return c`
                    <th
                      class="${b.sortable?"sortable":""} ${b.align?`align-${b.align}`:""} ${J}"
                      style=${se}
                      aria-sort=${L}
                      @click=${()=>this.handleSort(b)}
                    >
                      ${b.sortable?c`
                            <button class="mi-th-btn" type="button">
                              <span>${b.label}</span>
                              <span class="mi-sort-icon ${F?"active":""}" aria-hidden="true">
                                <span>${F&&this.sortDir==="desc"?"·":"▲"}</span>
                                <span>${F&&this.sortDir==="asc"?"·":"▼"}</span>
                              </span>
                            </button>
                          `:b.label}
                    </th>
                  `})}
                ${this.hasRowActions?c`<th class="mi-actions-cell"><span class="mi-sr-only">Actions</span></th>`:k}
              </tr>
            </thead>
            <tbody>
              ${this.loading?Array.from({length:Math.min(5,this.pageSize)}).map(()=>c`
                      <tr>
                        ${this.selectable?c`<td class="mi-check-cell"><div class="mi-skeleton-line"></div></td>`:k}
                        ${e.map(b=>c`<td data-label=${b.label}><div class="mi-skeleton-line"></div></td>`)}
                        ${this.hasRowActions?c`<td class="mi-actions-cell"></td>`:k}
                      </tr>
                    `):t.length===0?c`
                      <tr>
                        <td class="mi-empty" colspan=${h}>${this.emptyText}</td>
                      </tr>
                    `:M?M.map(b=>{const F=this.collapsedGroups.includes(b.groupKey);return c`
                          <tr class="mi-group-row">
                            <td colspan=${h}>
                              <button
                                type="button"
                                class="mi-group-btn"
                                aria-expanded=${F?"false":"true"}
                                @click=${()=>this.toggleGroup(b.groupKey)}
                              >
                                <span class=${`mi-group-chev ${F?"":"is-open"}`} aria-hidden="true">
                                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
                                    <polyline points="9 18 15 12 9 6" />
                                  </svg>
                                </span>
                                <span class=${`mi-group-dot mi-group-dot--${b.tone}`} aria-hidden="true"></span>
                                <span>${b.label}</span>
                                <span class="mi-group-count">${b.items.length}</span>
                                ${b.description?c`<span class="mi-group-desc">${b.description}</span>`:k}
                              </button>
                            </td>
                          </tr>
                          ${F?k:b.items.map(L=>this.renderDataRow(L,E.get(L)??0,e,t))}
                        `}):t.map((b,F)=>this.renderDataRow(b,F,e,t))}
            </tbody>

            ${this.hasSummaryRow&&!this.loading&&i.length>0?c`
                  <tfoot part="tfoot">
                    <tr>
                      ${this.selectable?c`<td class="mi-check-cell"></td>`:k}
                      ${e.map((b,F)=>{var B,D;const L=this.activeAggOps[b.key]??b.aggregate??(F===0?"count":"none"),J=Po(i,b,L,(B=this.summaryValues)==null?void 0:B[b.key]),et=or(b).length>1&&((D=this.summaryValues)==null?void 0:D[b.key])===void 0;return c`
                          <td class=${`${b.align?`align-${b.align}`:""} ${J?"":"mi-agg-empty"}`.trim()} data-label=${`${b.label} Summary`}>
                            ${J?et?c`
                                    <button
                                      type="button"
                                      class="mi-agg-btn"
                                      title="Click to switch aggregation (Sum / Avg / Count)"
                                      @click=${()=>this.cycleColumnAggregate(b)}
                                    >
                                      ${J.label?c`<span class="mi-agg-op">${J.label}</span>`:k}
                                      <span class="mi-agg-val">${J.value}</span>
                                    </button>
                                  `:c`
                                    ${J.label?c`<span class="mi-agg-op">${J.label}</span>`:k}
                                    <span class="mi-agg-val" style=${J.label?"margin-left: 6px;":""}>${J.value}</span>
                                  `:k}
                          </td>
                        `})}
                      ${this.hasRowActions?c`<td class="mi-actions-cell"></td>`:k}
                    </tr>
                  </tfoot>
                `:k}
          </table>
        </div>

        ${this.paginated&&!this.groupBy?c`
              <div class="mi-footer" part="pagination">
                <span>
                  Showing <strong>${n}–${d}</strong> of <strong>${a}</strong>
                </span>
                <div class="mi-pager">
                  <button
                    class="mi-page-btn"
                    type="button"
                    ?disabled=${o<=1}
                    @click=${()=>this.goToPage(o-1,s)}
                  >
                    Prev
                  </button>
                  ${f.map(b=>c`
                      <button
                        class="mi-page-btn ${b===o?"active":""}"
                        type="button"
                        aria-current=${b===o?"page":k}
                        @click=${()=>this.goToPage(b,s)}
                      >
                        ${b}
                      </button>
                    `)}
                  <button
                    class="mi-page-btn"
                    type="button"
                    ?disabled=${o>=s}
                    @click=${()=>this.goToPage(o+1,s)}
                  >
                    Next
                  </button>
                </div>
              </div>
            `:k}
      </div>

      ${this.openActionRow?c`
            <div class="mi-action-menu" role="menu" aria-label="Row actions" @keydown=${this.handleActionMenuKeyDown}>
              ${this.rowActions.map(b=>c`
                  <button
                    type="button"
                    role="menuitem"
                    class=${`mi-action-item ${b.danger?"mi-action-item--danger":""}`}
                    ?disabled=${!!b.disabled}
                    @click=${()=>this.triggerRowAction(b)}
                  >
                    <span>${b.label}</span>
                    ${b.shortcut?c`<span class="mi-action-kbd">${b.shortcut}</span>`:k}
                  </button>
                `)}
            </div>
          `:k}
    `}},Bt.styles=K`
    :host {
      display: block;
      width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0f172a);
    }

    .mi-table-shell {
      container-type: inline-size;
      border: 1px solid var(--mi-border, #e2e8f0);
      border-radius: var(--mi-radius-lg, 14px);
      background: var(--mi-surface, #ffffff);
      overflow: hidden;
      box-shadow: var(--mi-shadow-sm, 0 1px 2px rgba(15, 23, 42, 0.05));
    }

    .mi-toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
      padding: 12px 16px;
      border-bottom: 1px solid var(--mi-border, #e2e8f0);
      background: color-mix(in srgb, var(--mi-surface, #ffffff) 88%, var(--mi-primary, #7c3aed) 4%);
    }

    .mi-search-wrap {
      position: relative;
      flex: 1 1 220px;
      max-width: 340px;
    }

    .mi-search-icon {
      position: absolute;
      left: 11px;
      top: 50%;
      transform: translateY(-50%);
      color: var(--mi-text-muted, #475569);
      pointer-events: none;
      display: inline-flex;
    }

    .mi-search-input {
      width: 100%;
      box-sizing: border-box;
      height: 36px;
      padding: 0 32px 0 34px;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid var(--mi-border, #e2e8f0);
      background: var(--mi-background, #ffffff);
      color: var(--mi-text, #0f172a);
      font-family: inherit;
      font-size: 0.85rem;
      outline: none;
      transition: border-color 150ms ease, box-shadow 150ms ease;
    }

    .mi-search-input:focus {
      border-color: var(--mi-primary, #7c3aed);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--mi-primary, #7c3aed) 18%, transparent);
    }

    .mi-search-clear {
      position: absolute;
      right: 8px;
      top: 50%;
      transform: translateY(-50%);
      border: none;
      background: transparent;
      color: var(--mi-text-muted, #475569);
      cursor: pointer;
      font-size: 0.9rem;
      line-height: 1;
      padding: 4px;
      border-radius: 4px;
    }

    .mi-toolbar-right {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
      font-size: 0.8rem;
      color: var(--mi-text-muted, #475569);
    }

    .mi-tool-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      height: 32px;
      padding: 0 11px;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid var(--mi-border, #e2e8f0);
      background: var(--mi-background, #ffffff);
      color: var(--mi-text, #0f172a);
      font-family: inherit;
      font-size: 0.78rem;
      font-weight: 600;
      cursor: pointer;
      transition: border-color 140ms ease, color 140ms ease;
    }

    .mi-tool-btn:hover {
      border-color: var(--mi-primary, #7c3aed);
      color: var(--mi-primary-text, var(--mi-primary, #6d28d9));
    }

    .mi-col-picker-wrap { position: relative; }

    .mi-col-popover {
      position: absolute;
      right: 0;
      top: calc(100% + 6px);
      z-index: var(--mi-z-dropdown, 1100);
      min-width: 190px;
      padding: 8px;
      border-radius: var(--mi-radius-md, 10px);
      border: 1px solid var(--mi-border, #e2e8f0);
      background: var(--mi-background, #ffffff);
      box-shadow: var(--mi-shadow-lg, 0 12px 32px rgba(15, 23, 42, 0.2));
      display: grid;
      gap: 4px;
    }

    .mi-col-opt {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 8px;
      border-radius: 6px;
      font-size: 0.8rem;
      color: var(--mi-text, #0f172a);
      cursor: pointer;
    }

    .mi-col-opt:hover { background: var(--mi-surface-alt, #f1f5f9); }

    .mi-selected-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: 999px;
      font-weight: 600;
      font-size: 0.75rem;
      background: color-mix(in srgb, var(--mi-primary, #7c3aed) 14%, transparent);
      color: var(--mi-primary-text, var(--mi-primary, #7c3aed));
    }

    .mi-table-scroll {
      width: 100%;
      overflow-x: auto;
      overflow-y: auto;
    }

    table {
      width: 100%;
      border-collapse: separate;
      border-spacing: 0;
      font-size: 0.875rem;
      text-align: left;
    }

    thead th {
      background: var(--mi-surface-alt, #f1f5f9);
      border-bottom: 1px solid var(--mi-border, #e2e8f0);
    }

    .mi-sticky-header thead th {
      position: sticky;
      top: 0;
      z-index: 4;
      box-shadow: 0 1px 0 var(--mi-border, #e2e8f0);
    }

    th {
      padding: 11px 14px;
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--mi-text-muted, #475569);
      white-space: nowrap;
      user-select: none;
    }

    :host([compact]) th { padding: 8px 12px; }

    th.sortable { cursor: pointer; transition: color 150ms ease; }
    th.sortable:hover { color: var(--mi-text, #0f172a); }

    th.mi-pin-left,
    td.mi-pin-left {
      position: sticky;
      left: 0;
      z-index: 3;
      background: var(--mi-surface, #ffffff);
      box-shadow: 6px 0 10px -6px rgba(15, 23, 42, 0.22);
    }

    th.mi-pin-right,
    td.mi-pin-right {
      position: sticky;
      right: 0;
      z-index: 3;
      background: var(--mi-surface, #ffffff);
      box-shadow: -6px 0 10px -6px rgba(15, 23, 42, 0.22);
    }

    thead th.mi-pin-left,
    thead th.mi-pin-right {
      z-index: 6;
      background: var(--mi-surface-alt, #f1f5f9);
    }

    .mi-th-btn {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      border: none;
      background: transparent;
      padding: 0;
      font: inherit;
      color: inherit;
      text-transform: inherit;
      letter-spacing: inherit;
      cursor: pointer;
    }

    .mi-sort-icon {
      display: inline-flex;
      flex-direction: column;
      font-size: 9px;
      line-height: 7px;
      opacity: 0.45;
    }

    .mi-sort-icon.active {
      opacity: 1;
      color: var(--mi-primary-text, var(--mi-primary, #7c3aed));
    }

    tbody tr td {
      border-bottom: 1px solid color-mix(in srgb, var(--mi-border, #e2e8f0) 75%, transparent);
    }

    tbody tr:last-child td { border-bottom: none; }

    :host([striped]) tbody tr:not(.mi-group-row):nth-child(even) td {
      background: color-mix(in srgb, var(--mi-surface-alt, #f1f5f9) 42%, var(--mi-surface, #ffffff));
    }

    tbody tr.clickable { cursor: pointer; }

    tbody tr:not(.mi-group-row):hover td {
      background: color-mix(in srgb, var(--mi-primary, #7c3aed) 7%, var(--mi-surface, #ffffff));
    }

    tbody tr.selected td {
      background: color-mix(in srgb, var(--mi-primary, #7c3aed) 12%, var(--mi-surface, #ffffff));
    }

    td {
      padding: 12px 14px;
      color: var(--mi-text, #0f172a);
      vertical-align: middle;
      transition: background-color 140ms ease;
    }

    :host([compact]) td { padding: 8px 12px; }

    .align-center { text-align: center; }
    .align-right { text-align: right; }

    .mi-check-cell { width: 40px; text-align: center; }
    .mi-actions-cell { width: 48px; text-align: right; }

    .mi-sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    @media (pointer: coarse) {
      .mi-row-act-btn {
        width: 44px;
        height: 44px;
      }
    }

    input[type='checkbox'] {
      width: 16px;
      height: 16px;
      accent-color: var(--mi-primary, #7c3aed);
      cursor: pointer;
      vertical-align: middle;
    }

    /* Group Header Row (Grouped Table Mode) */
    .mi-group-row td {
      padding: 0;
      background: var(--mi-surface-alt, #f1f5f9);
      border-bottom: 1px solid var(--mi-border, #e2e8f0);
    }

    .mi-group-btn {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 9px 14px;
      border: none;
      background: transparent;
      color: var(--mi-text, #0f172a);
      font-family: inherit;
      font-size: 0.82rem;
      font-weight: 700;
      text-align: left;
      cursor: pointer;
    }

    .mi-group-btn:focus-visible,
    .mi-row-act-btn:focus-visible,
    .mi-agg-btn:focus-visible,
    .mi-action-item:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #a78bfa);
      outline-offset: -2px;
    }

    .mi-group-chev {
      display: inline-flex;
      transition: transform 140ms ease;
      color: var(--mi-text-muted, #475569);
    }

    .mi-group-chev.is-open { transform: rotate(90deg); }

    .mi-group-dot {
      width: 8px;
      height: 8px;
      border-radius: 999px;
      flex-shrink: 0;
    }

    .mi-group-dot--primary { background: var(--mi-primary, #7c3aed); }
    .mi-group-dot--success { background: var(--mi-success, #16a34a); }
    .mi-group-dot--warning { background: var(--mi-warning, #d97706); }
    .mi-group-dot--danger { background: var(--mi-danger, #dc2626); }
    .mi-group-dot--info { background: var(--mi-info, #0284c7); }
    .mi-group-dot--neutral { background: var(--mi-text-muted, #64748b); }

    .mi-group-count {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.72rem;
      font-weight: 600;
      padding: 1px 7px;
      border-radius: 999px;
      background: var(--mi-background, #ffffff);
      border: 1px solid var(--mi-border, #e2e8f0);
      color: var(--mi-text-muted, #475569);
    }

    .mi-group-desc {
      font-weight: 400;
      font-size: 0.76rem;
      color: var(--mi-text-muted, #475569);
    }

    /* Footer Summary / Aggregations Row */
    tfoot td {
      padding: 9px 14px;
      background: var(--mi-surface-alt, #f1f5f9);
      border-top: 1px solid var(--mi-border, #e2e8f0);
      font-size: 0.8rem;
      color: var(--mi-text, #0f172a);
    }

    .mi-agg-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 3px 8px;
      border-radius: 6px;
      border: 1px solid transparent;
      background: transparent;
      color: inherit;
      font-family: inherit;
      font-size: 0.78rem;
      cursor: pointer;
      transition: background-color 120ms ease, border-color 120ms ease;
    }

    .mi-agg-btn:hover {
      background: var(--mi-background, #ffffff);
      border-color: var(--mi-border, #e2e8f0);
    }

    .mi-agg-op {
      font-size: 0.68rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--mi-text-muted, #475569);
    }

    .mi-agg-val {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-weight: 700;
      font-variant-numeric: tabular-nums;
    }

    /* Row Actions Floating Menu */
    .mi-row-act-btn {
      width: 30px;
      height: 30px;
      border-radius: 7px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--mi-text-muted, #475569);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      padding: 0;
    }

    .mi-row-act-btn:hover {
      background: var(--mi-surface-alt, #f1f5f9);
      border-color: var(--mi-border, #e2e8f0);
      color: var(--mi-text, #0f172a);
    }

    .mi-action-menu {
      position: fixed;
      top: 0;
      left: 0;
      z-index: var(--mi-z-popover, 1300);
      min-width: 170px;
      padding: 6px;
      border-radius: var(--mi-radius-md, 10px);
      border: 1px solid var(--mi-border, #e2e8f0);
      background: var(--mi-background, #ffffff);
      box-shadow: var(--mi-shadow-lg, 0 16px 38px rgba(15, 23, 42, 0.2));
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .mi-action-item {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 8px 10px;
      border: none;
      border-radius: 7px;
      background: transparent;
      color: var(--mi-text, #0f172a);
      font-family: inherit;
      font-size: 0.82rem;
      font-weight: 500;
      text-align: left;
      cursor: pointer;
    }

    .mi-action-item:hover:not(:disabled) {
      background: var(--mi-surface-alt, #f1f5f9);
    }

    .mi-action-item--danger {
      color: var(--mi-danger-text, #b91c1c);
    }

    .mi-action-item:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    .mi-action-kbd {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.7rem;
      color: var(--mi-text-muted, #475569);
    }

    /* Rich CRM & Issue Cell Styles */
    .mi-avatar-cell {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }

    .mi-mini-avatar {
      width: 28px;
      height: 28px;
      border-radius: 999px;
      background: var(--mi-primary-soft, #ede9fe);
      color: var(--mi-primary-text, #6d28d9);
      font-size: 0.7rem;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      flex-shrink: 0;
    }

    .mi-mini-avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .mi-avatar-meta {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }

    .mi-avatar-name {
      font-weight: 600;
      font-size: 0.85rem;
      color: var(--mi-text, #0f172a);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .mi-avatar-sub {
      font-size: 0.74rem;
      color: var(--mi-text-muted, #475569);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .mi-avatar-stack {
      display: inline-flex;
      align-items: center;
    }

    .mi-mini-avatar--stacked {
      width: 26px;
      height: 26px;
      margin-left: -7px;
      border: 2px solid var(--mi-surface, #ffffff);
      box-sizing: border-box;
    }

    .mi-mini-avatar--stacked:first-child { margin-left: 0; }

    .mi-mini-avatar--more {
      width: 26px;
      height: 26px;
      margin-left: -7px;
      border: 2px solid var(--mi-surface, #ffffff);
      background: var(--mi-surface-alt, #e2e8f0);
      color: var(--mi-text-secondary, #334155);
      font-size: 0.66rem;
    }

    .mi-currency-cell {
      font-weight: 600;
    }

    .mi-seg-wrap {
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }

    .mi-seg-bars {
      display: inline-flex;
      align-items: center;
      gap: 3px;
    }

    .mi-seg-bar {
      width: 8px;
      height: 14px;
      border-radius: 3px;
      background: var(--mi-border, #e2e8f0);
    }

    .mi-seg-bar--high { background: var(--mi-success, #16a34a); }
    .mi-seg-bar--mid { background: var(--mi-warning, #d97706); }
    .mi-seg-bar--low { background: var(--mi-danger, #dc2626); }

    .mi-priority {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 0.8rem;
      font-weight: 600;
      white-space: nowrap;
    }

    .mi-priority--urgent { color: var(--mi-danger-text, #b91c1c); }
    .mi-priority--high { color: var(--mi-warning-text, #b45309); }
    .mi-priority--medium { color: var(--mi-primary-text, #6d28d9); }
    .mi-priority--low { color: var(--mi-text-muted, #475569); }

    .mi-prio-bars {
      display: inline-flex;
      align-items: flex-end;
      gap: 2px;
      height: 13px;
    }

    .mi-prio-bar {
      width: 3px;
      border-radius: 1px;
      background: var(--mi-border, #cbd5e1);
    }

    .mi-prio-bar--1 { height: 4px; }
    .mi-prio-bar--2 { height: 7px; }
    .mi-prio-bar--3 { height: 10px; }
    .mi-prio-bar--4 { height: 13px; }
    .mi-prio-bar.is-on { background: currentColor; }

    /* Tree / Hierarchy Cell */
    .mi-tree-cell {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    .mi-tree-toggle {
      width: 22px;
      height: 22px;
      border: 1px solid var(--mi-border, #e2e8f0);
      border-radius: 6px;
      background: var(--mi-background, #ffffff);
      color: var(--mi-text-secondary, #334155);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      padding: 0;
      flex-shrink: 0;
      transition: transform 150ms ease, border-color 150ms ease;
    }

    .mi-tree-toggle:hover {
      border-color: var(--mi-primary, #7c3aed);
      color: var(--mi-primary-text, var(--mi-primary, #6d28d9));
    }

    .mi-tree-toggle.is-open svg { transform: rotate(90deg); }
    .mi-tree-spacer { display: inline-block; width: 22px; flex-shrink: 0; }

    .mi-tree-count {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.68rem;
      padding: 1px 6px;
      border-radius: 999px;
      background: var(--mi-surface-alt, #f1f5f9);
      color: var(--mi-text-muted, #475569);
    }

    /* Inline SVG Sparkline */
    .mi-spark-wrap { display: inline-flex; align-items: center; gap: 8px; }
    .mi-spark-svg { display: block; overflow: visible; }
    .mi-spark-delta {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.72rem;
      font-weight: 600;
      white-space: nowrap;
    }
    .mi-spark-delta--up { color: var(--mi-success-text, #15803d); }
    .mi-spark-delta--down { color: var(--mi-danger-text, #b91c1c); }

    .mi-code-cell {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.78rem;
      padding: 2px 7px;
      border-radius: 6px;
      background: color-mix(in srgb, var(--mi-primary, #7c3aed) 10%, transparent);
      color: var(--mi-primary-text, var(--mi-primary, #7c3aed));
      white-space: nowrap;
    }

    .mi-num-cell {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-variant-numeric: tabular-nums;
      font-size: 0.82rem;
    }

    .mi-pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 2px 9px;
      border-radius: 999px;
      font-size: 0.74rem;
      font-weight: 600;
      text-transform: capitalize;
      white-space: nowrap;
    }

    .mi-pill--primary { background: var(--mi-primary-soft, #ede9fe); color: var(--mi-primary-text, var(--mi-primary, #6d28d9)); }
    .mi-pill--success { background: var(--mi-success-bg, #dcfce7); color: var(--mi-success-text, #15803d); }
    .mi-pill--warning { background: var(--mi-warning-bg, #fef3c7); color: var(--mi-warning-text, #b45309); }
    .mi-pill--danger { background: var(--mi-danger-bg, #fee2e2); color: var(--mi-danger-text, #b91c1c); }
    .mi-pill--info { background: var(--mi-info-bg, #e0f2fe); color: var(--mi-info-text, #075985); }
    .mi-pill--neutral { background: color-mix(in srgb, var(--mi-text-muted, #475569) 14%, transparent); color: var(--mi-text-secondary, #334155); }

    .mi-progress-wrap { display: inline-flex; align-items: center; gap: 8px; min-width: 110px; }
    .mi-progress-track {
      flex: 1;
      height: 6px;
      border-radius: 999px;
      background: color-mix(in srgb, var(--mi-border, #e2e8f0) 85%, transparent);
      overflow: hidden;
    }
    .mi-progress-bar {
      height: 100%;
      border-radius: 999px;
      background: linear-gradient(90deg, var(--mi-primary, #7c3aed), var(--mi-accent, #0ea5e9));
    }

    .mi-skeleton-line {
      height: 12px;
      border-radius: 6px;
      background: linear-gradient(
        90deg,
        color-mix(in srgb, var(--mi-border, #e2e8f0) 60%, transparent) 25%,
        color-mix(in srgb, var(--mi-border, #e2e8f0) 95%, transparent) 50%,
        color-mix(in srgb, var(--mi-border, #e2e8f0) 60%, transparent) 75%
      );
      background-size: 200% 100%;
      animation: mi-shimmer 1.4s infinite linear;
    }

    @keyframes mi-shimmer {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }

    .mi-empty {
      text-align: center;
      padding: 36px 16px;
      color: var(--mi-text-muted, #475569);
      font-size: 0.9rem;
    }

    .mi-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
      padding: 11px 16px;
      border-top: 1px solid var(--mi-border, #e2e8f0);
      font-size: 0.8rem;
      color: var(--mi-text-muted, #475569);
    }

    .mi-pager { display: inline-flex; align-items: center; gap: 6px; }

    .mi-page-btn {
      min-width: 30px;
      height: 30px;
      padding: 0 9px;
      border-radius: var(--mi-radius-sm, 6px);
      border: 1px solid var(--mi-border, #e2e8f0);
      background: var(--mi-background, #ffffff);
      color: var(--mi-text, #0f172a);
      font-family: inherit;
      font-size: 0.78rem;
      font-weight: 500;
      cursor: pointer;
    }

    .mi-page-btn:hover:not(:disabled) {
      border-color: var(--mi-primary, #7c3aed);
      color: var(--mi-primary-text, var(--mi-primary, #7c3aed));
    }

    .mi-page-btn.active {
      background: var(--mi-primary, #7c3aed);
      border-color: var(--mi-primary, #7c3aed);
      color: #ffffff;
    }

    .mi-page-btn:disabled { opacity: 0.45; cursor: not-allowed; }

    @container (max-width: 560px) {
      :host([responsive='stack']) thead { display: none; }
      :host([responsive='stack']) table,
      :host([responsive='stack']) tbody,
      :host([responsive='stack']) tfoot,
      :host([responsive='stack']) tr,
      :host([responsive='stack']) td {
        display: block;
        width: 100%;
        box-sizing: border-box;
      }
      :host([responsive='stack']) tbody tr:not(.mi-group-row) {
        padding: 10px 14px;
        border-bottom: 1px solid var(--mi-border, #e2e8f0);
      }
      :host([responsive='stack']) tr:not(.mi-group-row) td {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 5px 0;
        text-align: right;
        border-bottom: none;
        position: static;
        box-shadow: none;
      }
      :host([responsive='stack']) tr:not(.mi-group-row) td::before {
        content: attr(data-label);
        font-size: 0.72rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--mi-text-muted, #475569);
        text-align: left;
      }
      :host([responsive='stack']) tr.mi-group-row td::before { display: none; }
      :host([responsive='stack']) tfoot tr {
        padding: 10px 14px;
        background: var(--mi-surface-alt, #f1f5f9);
        border-top: 1px solid var(--mi-border, #e2e8f0);
      }
      :host([responsive='stack']) tfoot td {
        border-top: none;
        padding: 4px 0;
      }
      :host([responsive='stack']) tfoot td.mi-agg-empty,
      :host([responsive='stack']) tfoot td.mi-check-cell,
      :host([responsive='stack']) tfoot td.mi-actions-cell {
        display: none;
      }
      :host([responsive='stack']) td.mi-check-cell,
      :host([responsive='stack']) td.mi-actions-cell { width: 100%; }
    }
  `,Bt);l([m({attribute:!1})],G.prototype,"columns");l([m({attribute:!1})],G.prototype,"rows");l([m({type:String})],G.prototype,"rowKey");l([m({type:String})],G.prototype,"mode");l([m({type:Boolean})],G.prototype,"searchable");l([m({type:String})],G.prototype,"searchPlaceholder");l([m({type:String})],G.prototype,"search");l([m({type:String})],G.prototype,"sortBy");l([m({type:String})],G.prototype,"sortDir");l([m({type:Boolean})],G.prototype,"paginated");l([m({type:Number})],G.prototype,"page");l([m({type:Number})],G.prototype,"pageSize");l([m({type:Number})],G.prototype,"total");l([m({type:Boolean})],G.prototype,"selectable");l([m({attribute:!1})],G.prototype,"selectedKeys");l([m({type:Boolean,reflect:!0})],G.prototype,"striped");l([m({type:Boolean,reflect:!0})],G.prototype,"compact");l([m({type:Boolean})],G.prototype,"loading");l([m({type:String})],G.prototype,"emptyText");l([m({type:String,reflect:!0})],G.prototype,"responsive");l([m({type:Boolean,attribute:"sticky-header"})],G.prototype,"stickyHeader");l([m({type:String,attribute:"max-height"})],G.prototype,"maxHeight");l([m({type:String,attribute:"children-key"})],G.prototype,"childrenKey");l([m({type:Boolean,attribute:"default-expand-all"})],G.prototype,"defaultExpandAll");l([m({type:Boolean,attribute:"column-toggle"})],G.prototype,"columnToggle");l([m({type:Boolean})],G.prototype,"exportable");l([m({type:String,attribute:"export-filename"})],G.prototype,"exportFilename");l([m({type:String,attribute:"group-by"})],G.prototype,"groupBy");l([m({attribute:!1})],G.prototype,"groupMeta");l([m({type:Boolean,attribute:"show-summary"})],G.prototype,"showSummary");l([m({attribute:!1})],G.prototype,"summaryValues");l([m({attribute:!1})],G.prototype,"rowActions");l([P()],G.prototype,"internalSearch");l([P()],G.prototype,"hiddenColumnKeys");l([P()],G.prototype,"columnMenuOpen");l([P()],G.prototype,"expandedKeys");l([P()],G.prototype,"collapsedGroups");l([P()],G.prototype,"activeAggOps");l([P()],G.prototype,"openActionRow");function Lr(){typeof customElements<"u"&&!customElements.get("mi-table")&&customElements.define("mi-table",G)}var _t,We=(_t=class extends U{constructor(){super(...arguments),this.tabs=[],this.value="",this.variant="pill",this.sound=!1,this.indicatorX=0,this.indicatorW=0,this.indicatorReady=!1}get activeId(){var e;return this.value&&this.tabs.some(t=>t.id===this.value)?this.value:((e=this.tabs.find(t=>!t.disabled))==null?void 0:e.id)??""}firstUpdated(){var e;if(this.syncIndicator(),typeof ResizeObserver<"u"){const t=(e=this.shadowRoot)==null?void 0:e.querySelector(".mi-tablist");t&&(this.resizeObserver=new ResizeObserver(()=>this.syncIndicator()),this.resizeObserver.observe(t))}}updated(){this.syncIndicator()}disconnectedCallback(){var e;(e=this.resizeObserver)==null||e.disconnect(),super.disconnectedCallback()}syncIndicator(){var t;const e=(t=this.shadowRoot)==null?void 0:t.querySelector(".mi-tab--active");if(!e){this.indicatorReady=!1;return}this.indicatorX=e.offsetLeft,this.indicatorW=e.offsetWidth,this.indicatorReady=!0}selectTab(e){e.disabled||e.id===this.activeId||(this.value=e.id,this.sound&&Oe("click"),this.dispatchEvent(new CustomEvent("mi-change",{bubbles:!0,composed:!0,detail:{value:e.id,tab:e}})))}handleKeyDown(e,t){var d,u;const i=this.tabs.map((h,f)=>({tab:h,i:f})).filter(h=>!h.tab.disabled);if(i.length===0)return;const a=i.findIndex(h=>h.i===t);let s=a;if(e.key==="ArrowRight")s=(a+1)%i.length;else if(e.key==="ArrowLeft")s=(a-1+i.length)%i.length;else if(e.key==="Home")s=0;else if(e.key==="End")s=i.length-1;else return;e.preventDefault();const o=i[s];this.selectTab(o.tab);const n=(d=this.shadowRoot)==null?void 0:d.querySelectorAll('button[role="tab"]');(u=n==null?void 0:n[o.i])==null||u.focus()}render(){const e=this.activeId,t=this.tabs.find(i=>i.id===e);return c`
      <div class="mi-tabs">
        <div part="tablist" class=${`mi-tablist mi-tablist--${this.variant}`} role="tablist">
          <span
            part="indicator"
            class="mi-indicator"
            aria-hidden="true"
            style=${`transform: translateX(${this.indicatorX}px); width: ${this.indicatorW}px; opacity: ${this.indicatorReady?1:0};`}
          ></span>

          ${this.tabs.map((i,a)=>{const s=i.id===e;return c`
              <button
                part="tab"
                type="button"
                role="tab"
                class=${s?"mi-tab mi-tab--active":"mi-tab"}
                aria-selected=${s?"true":"false"}
                tabindex=${s?"0":"-1"}
                ?disabled=${i.disabled}
                @click=${()=>this.selectTab(i)}
                @keydown=${o=>this.handleKeyDown(o,a)}
              >
                <span>${i.label}</span>
                ${i.badge?c`<span class="mi-tab-badge">${i.badge}</span>`:null}
              </button>
            `})}
        </div>

        ${t?c`
              <div part="panel" class="mi-panel" role="tabpanel">
                ${t.content?c`<div>${t.content}</div>`:null}
                <slot name=${`panel-${t.id}`}></slot>
              </div>
            `:null}
      </div>
    `}},_t.styles=K`
    :host {
      display: block;
      width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      --mi-tabs-transition: 240ms cubic-bezier(0.2, 0.85, 0.25, 1);
    }

    .mi-tablist {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      max-width: 100%;
      overflow-x: auto;
      scrollbar-width: none;
    }

    .mi-tablist::-webkit-scrollbar {
      display: none;
    }

    .mi-tablist--pill {
      padding: 4px;
      border-radius: 12px;
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FBFF);
    }

    .mi-tablist--underline {
      display: flex;
      width: 100%;
      border-bottom: 1px solid var(--mi-border, #E2E8F0);
      gap: 8px;
    }

    .mi-indicator {
      position: absolute;
      pointer-events: none;
      transition:
        transform var(--mi-tabs-transition),
        width var(--mi-tabs-transition),
        opacity 150ms ease;
    }

    .mi-tablist--pill .mi-indicator {
      top: 4px;
      bottom: 4px;
      left: 0;
      border-radius: 8px;
      background: var(--mi-background, #FFFFFF);
      border: 1px solid var(--mi-border, #E2E8F0);
      box-shadow: var(--mi-shadow-sm, 0 1px 3px rgb(15 23 42 / 8%));
    }

    .mi-tablist--underline .mi-indicator {
      bottom: -1px;
      left: 0;
      height: 2.5px;
      border-radius: 9999px;
      background: linear-gradient(90deg, var(--mi-primary, #7C3AED), var(--mi-accent, #38BDF8));
    }

    .mi-tab {
      position: relative;
      z-index: 1;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      height: 34px;
      padding: 0 14px;
      border: none;
      border-radius: 8px;
      background: transparent;
      color: var(--mi-text-muted, #64748B);
      font-family: inherit;
      font-size: 0.875rem;
      font-weight: 500;
      white-space: nowrap;
      cursor: pointer;
      transition: color 150ms ease;
    }

    .mi-tablist--underline .mi-tab {
      height: 40px;
      padding: 0 12px;
      border-radius: 6px 6px 0 0;
    }

    .mi-tab:hover:not(:disabled) {
      color: var(--mi-text, #0F172A);
    }

    .mi-tab--active {
      color: var(--mi-primary-text, #6D28D9);
      font-weight: 600;
    }

    .mi-tab:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: -2px;
    }

    .mi-tab:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    .mi-tab-badge {
      padding: 1px 6px;
      border-radius: 9999px;
      font-size: 0.6875rem;
      font-weight: 600;
      background: var(--mi-surface-alt, #F1F5F9);
      color: var(--mi-text-secondary, #334155);
    }

    .mi-tab--active .mi-tab-badge {
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #6D28D9);
    }

    .mi-panel {
      margin-top: 16px;
      font-size: 0.875rem;
      line-height: 1.6;
      color: var(--mi-text-secondary, #334155);
      animation: mi-tab-fade 180ms ease;
    }

    @keyframes mi-tab-fade {
      from {
        opacity: 0;
        transform: translateY(3px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-indicator,
      .mi-panel {
        transition: none;
        animation: none;
      }
    }
  `,_t);l([m({type:Array})],We.prototype,"tabs");l([m({type:String})],We.prototype,"value");l([m({type:String,reflect:!0})],We.prototype,"variant");l([m({type:Boolean,reflect:!0})],We.prototype,"sound");l([P()],We.prototype,"indicatorX");l([P()],We.prototype,"indicatorW");l([P()],We.prototype,"indicatorReady");function Rr(r="mi-tabs"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,We)}var Tt,Re=(Tt=class extends U{constructor(){super(...arguments),this.value=[],this.suggestions=[],this.label="",this.placeholder="Type and press Enter...",this.hint="",this.maxTags=20,this.disabled=!1,this.draft=""}addTag(e){const t=e.trim();if(!t||this.disabled||this.value.length>=this.maxTags)return;if(this.value.some(a=>a.toLowerCase()===t.toLowerCase())){this.draft="";return}const i=[...this.value,t];this.value=i,this.draft="",this.emitChange(i)}removeTag(e){if(this.disabled)return;const t=this.value.filter(i=>i!==e);this.value=t,this.emitChange(t)}emitChange(e){this.dispatchEvent(new CustomEvent("mi-change",{bubbles:!0,composed:!0,detail:{value:e}}))}onKeyDown(e){e.key==="Enter"||e.key===","?(e.preventDefault(),this.addTag(this.draft)):e.key==="Backspace"&&!this.draft&&this.value.length>0&&this.removeTag(this.value[this.value.length-1])}render(){const e=(this.suggestions??[]).filter(t=>!this.value.some(i=>i.toLowerCase()===t.toLowerCase()));return c`
      <div part="base">
        ${this.label?c`<label class="mi-label" for="mi-tag-field">${this.label}</label>`:null}
        <div
          class="mi-box"
          part="input"
          @click=${()=>{var t,i;return(i=(t=this.shadowRoot)==null?void 0:t.querySelector(".mi-input"))==null?void 0:i.focus()}}
        >
          ${(this.value??[]).map(t=>c`
              <span class="mi-chip">
                <span>${t}</span>
                ${this.disabled?null:c`<button type="button" class="mi-chip-rm" aria-label=${`Remove ${t}`} @click=${i=>{i.stopPropagation(),this.removeTag(t)}}>×</button>`}
              </span>
            `)}
          <input
            id="mi-tag-field"
            class="mi-input"
            type="text"
            aria-label=${this.label||this.placeholder||"Add tags"}
            .value=${this.draft}
            placeholder=${this.value.length===0?this.placeholder:""}
            ?disabled=${this.disabled||this.value.length>=this.maxTags}
            @input=${t=>this.draft=t.target.value}
            @keydown=${this.onKeyDown}
          />
        </div>

        ${e.length>0&&!this.disabled?c`
              <div class="mi-suggestions">
                ${e.map(t=>c`<button type="button" class="mi-sug" @click=${()=>this.addTag(t)}>+ ${t}</button>`)}
              </div>
            `:null}

        ${this.hint?c`<p class="mi-hint">${this.hint}</p>`:null}
      </div>
    `}},Tt.styles=K`
    :host {
      display: block;
      width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
    }

    .mi-label {
      display: block;
      font-size: 0.8125rem;
      font-weight: 600;
      margin-bottom: 6px;
    }

    .mi-box {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      min-height: 42px;
      padding: 6px 10px;
      border-radius: var(--mi-radius-md, 10px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      cursor: text;
      transition: border-color 140ms ease, box-shadow 140ms ease;
    }

    .mi-box:focus-within {
      border-color: var(--mi-primary, #7C3AED);
      box-shadow: 0 0 0 3px var(--mi-primary-glow, rgba(124, 58, 237, 0.2));
    }

    .mi-chip {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 3px 9px;
      border-radius: 999px;
      font-size: 0.78rem;
      font-weight: 600;
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, var(--mi-primary, #6D28D9));
    }

    .mi-chip-rm {
      border: none;
      background: transparent;
      color: currentColor;
      cursor: pointer;
      padding: 0 2px;
      font-size: 0.9rem;
      line-height: 1;
      opacity: 0.75;
    }

    .mi-chip-rm:hover {
      opacity: 1;
    }

    .mi-input {
      flex: 1 1 110px;
      min-width: 90px;
      border: none;
      outline: none;
      background: transparent;
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.875rem;
      padding: 3px 2px;
    }

    .mi-suggestions {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 8px;
    }

    .mi-sug {
      border: 1px dashed var(--mi-border-strong, #CBD5E1);
      background: var(--mi-surface, #F8FBFF);
      color: var(--mi-text-secondary, #334155);
      border-radius: 999px;
      padding: 3px 10px;
      font-size: 0.75rem;
      cursor: pointer;
      transition: border-color 140ms ease, color 140ms ease;
    }

    .mi-sug:hover {
      border-color: var(--mi-primary, #7C3AED);
      color: var(--mi-primary-text, var(--mi-primary, #6D28D9));
    }

    .mi-hint {
      margin: 6px 0 0;
      font-size: 0.75rem;
      color: var(--mi-text-muted, #64748B);
    }
  `,Tt);l([m({attribute:!1})],Re.prototype,"value");l([m({attribute:!1})],Re.prototype,"suggestions");l([m({type:String})],Re.prototype,"label");l([m({type:String})],Re.prototype,"placeholder");l([m({type:String})],Re.prototype,"hint");l([m({type:Number,attribute:"max-tags"})],Re.prototype,"maxTags");l([m({type:Boolean})],Re.prototype,"disabled");l([P()],Re.prototype,"draft");function Nr(r="mi-tag-input"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,Re)}var Dt,ve=(Dt=class extends U{constructor(){super(...arguments),this.value=0,this.max=100,this.buffer=0,this.variant="linear",this.tone="primary",this.size="md",this.label="",this.showValue=!1,this.indeterminate=!1,this.striped=!1,this.ringSize=0}get safeMax(){return Number.isFinite(this.max)&&this.max>0?this.max:100}get safeValue(){const e=Number.isFinite(this.value)?this.value:0;return Math.max(0,Math.min(this.safeMax,e))}get percent(){return this.safeValue/this.safeMax*100}render(){const e=this.safeMax,t=this.safeValue,i=this.percent,a=Math.round(i),s=`mi-tone--${this.tone}`;if(this.variant==="ring"){const n=this.ringSize>0?this.ringSize:this.size==="sm"?24:this.size==="lg"?56:40,d=Math.max(16,n),u=d<=28?3:d>=50?5:4,h=Math.max(1,(d-u)/2),f=2*Math.PI*h,v=this.indeterminate?f*.72:f*(1-i/100);return c`
        <div
          part="base"
          class=${`mi-ring-wrap ${s}`}
          role="progressbar"
          aria-label=${this.label||"Progress"}
          aria-valuemin="0"
          aria-valuemax=${e}
          aria-valuenow=${this.indeterminate?k:Math.round(t)}
        >
          <svg class="mi-ring-svg" width=${d} height=${d} viewBox=${`0 0 ${d} ${d}`} fill="none">
            <circle class="mi-ring-track" cx=${d/2} cy=${d/2} r=${h} stroke-width=${u} />
            <circle
              class=${`mi-ring-arc ${this.indeterminate?"mi-ring-arc--indet":""}`}
              cx=${d/2}
              cy=${d/2}
              r=${h}
              stroke-width=${u}
              stroke-linecap="round"
              stroke-dasharray=${f}
              stroke-dashoffset=${v}
            />
          </svg>
          ${this.showValue&&d>=36&&!this.indeterminate?c`<span class="mi-ring-text">${a}%</span>`:null}
        </div>
        ${this.label?c`<span class="mi-label">${this.label}</span>`:null}
      `}const o=Math.max(0,Math.min(100,this.buffer/e*100));return c`
      <div part="base" class=${s}>
        ${this.label||this.showValue?c`
              <div class="mi-header">
                <span class="mi-label">${this.label}</span>
                ${this.showValue&&!this.indeterminate?c`<span class="mi-val">${a}%</span>`:null}
              </div>
            `:null}
        <div
          part="track"
          class=${`mi-track mi-track--${this.size}`}
          role="progressbar"
          aria-label=${this.label||"Progress"}
          aria-valuemin="0"
          aria-valuemax=${e}
          aria-valuenow=${this.indeterminate?k:Math.round(t)}
        >
          ${o>0&&!this.indeterminate?c`<div class="mi-buffer" style=${`width: ${o}%;`}></div>`:null}
          <div
            part="fill"
            class=${`mi-fill ${this.striped?"mi-fill--striped":""} ${this.indeterminate?"mi-fill--indeterminate":""}`}
            style=${this.indeterminate?k:`width: ${i}%;`}
          ></div>
        </div>
      </div>
    `}},Dt.styles=K`
    :host {
      display: block;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    :host([variant='ring']) {
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }

    .mi-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 6px;
      font-size: 0.8125rem;
    }

    .mi-label {
      font-weight: 500;
      color: var(--mi-text, #0F172A);
    }

    .mi-val {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.78rem;
      font-weight: 600;
      color: var(--mi-text-muted, #475569);
    }

    .mi-track {
      position: relative;
      width: 100%;
      border-radius: 999px;
      background: var(--mi-surface-alt, #E2E8F0);
      overflow: hidden;
    }

    .mi-track--sm { height: 5px; }
    .mi-track--md { height: 8px; }
    .mi-track--lg { height: 12px; }

    .mi-buffer {
      position: absolute;
      inset: 0 auto 0 0;
      border-radius: 999px;
      background: color-mix(in srgb, var(--mi-prog-color, var(--mi-primary, #7C3AED)) 24%, transparent);
      transition: width 220ms ease;
    }

    .mi-fill {
      position: relative;
      height: 100%;
      border-radius: 999px;
      transition: width 220ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    .mi-tone--primary { --mi-prog-color: var(--mi-primary, #7C3AED); }
    .mi-tone--success { --mi-prog-color: var(--mi-success, #16A34A); }
    .mi-tone--warning { --mi-prog-color: var(--mi-warning, #D97706); }
    .mi-tone--danger { --mi-prog-color: var(--mi-danger, #DC2626); }
    .mi-tone--info { --mi-prog-color: var(--mi-info, #0284C7); }

    .mi-fill {
      background: var(--mi-prog-color, var(--mi-primary, #7C3AED));
    }

    .mi-fill--striped {
      background-image: linear-gradient(
        45deg,
        rgba(255, 255, 255, 0.22) 25%,
        transparent 25%,
        transparent 50%,
        rgba(255, 255, 255, 0.22) 50%,
        rgba(255, 255, 255, 0.22) 75%,
        transparent 75%,
        transparent
      );
      background-size: 18px 18px;
      animation: mi-stripe 1s linear infinite;
    }

    .mi-fill--indeterminate {
      width: 38%;
      animation: mi-indet 1.3s ease-in-out infinite;
    }

    @keyframes mi-stripe {
      from { background-position: 18px 0; }
      to { background-position: 0 0; }
    }

    @keyframes mi-indet {
      0% { transform: translateX(-110%); }
      100% { transform: translateX(300%); }
    }

    .mi-ring-wrap {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .mi-ring-svg {
      transform: rotate(-90deg);
      display: block;
    }

    .mi-ring-track {
      stroke: var(--mi-border, #E2E8F0);
    }

    .mi-ring-arc {
      stroke: var(--mi-prog-color, var(--mi-primary, #7C3AED));
      transition: stroke-dashoffset 240ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    .mi-ring-arc--indet {
      transform-origin: center;
      animation: mi-ring-spin 1.1s linear infinite;
    }

    @keyframes mi-ring-spin {
      to { transform: rotate(360deg); }
    }

    .mi-ring-text {
      position: absolute;
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.68rem;
      font-weight: 700;
      color: var(--mi-text, #0F172A);
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-fill,
      .mi-buffer,
      .mi-ring-arc { transition: none; }
      .mi-fill--striped,
      .mi-fill--indeterminate,
      .mi-ring-arc--indet { animation: none; }
    }
  `,Dt);l([m({type:Number})],ve.prototype,"value");l([m({type:Number})],ve.prototype,"max");l([m({type:Number})],ve.prototype,"buffer");l([m({type:String,reflect:!0})],ve.prototype,"variant");l([m({type:String})],ve.prototype,"tone");l([m({type:String})],ve.prototype,"size");l([m({type:String})],ve.prototype,"label");l([m({type:Boolean,attribute:"show-value"})],ve.prototype,"showValue");l([m({type:Boolean})],ve.prototype,"indeterminate");l([m({type:Boolean})],ve.prototype,"striped");l([m({type:Number,attribute:"ring-size"})],ve.prototype,"ringSize");function _a(r="mi-progress"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,ve)}var It,xt=(It=class extends U{constructor(){super(...arguments),this.heading="Agent Tasks",this.subtitle="",this.tasks=[],this.collapsed=!1,this.clickable=!1,this.listId=`mi-tl-${Math.random().toString(36).slice(2,8)}`}connectedCallback(){super.connectedCallback(),_a()}toggleCollapsed(){this.collapsed=!this.collapsed,this.dispatchEvent(new CustomEvent("mi-toggle",{bubbles:!0,composed:!0,detail:{collapsed:this.collapsed}}))}handleTaskClick(e,t){this.clickable&&this.dispatchEvent(new CustomEvent("mi-task-click",{bubbles:!0,composed:!0,detail:{task:e,index:t}}))}renderStatusIcon(e){return e==="completed"?c`
        <span class="mi-status-icon mi-status-icon--completed" aria-hidden="true">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </span>
      `:e==="active"?c`
        <span class="mi-status-icon mi-status-icon--active" aria-hidden="true">
          <svg class="mi-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
          </svg>
        </span>
      `:e==="error"?c`
        <span class="mi-status-icon mi-status-icon--error" aria-hidden="true">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </span>
      `:c`<span class="mi-status-icon mi-status-icon--pending" aria-hidden="true"></span>`}render(){const e=Array.isArray(this.tasks)?this.tasks:[],t=e.length,i=e.filter(d=>d.status==="completed").length,a=e.some(d=>d.status==="error"),s=e.some(d=>d.status==="active"),o=t>0?Math.round(i/t*100):0,n=a?"danger":i===t&&t>0?"success":"primary";return c`
      <section part="base" class="mi-card" aria-label=${this.heading}>
        <button
          type="button"
          class="mi-header"
          aria-expanded=${this.collapsed?"false":"true"}
          aria-controls=${!this.collapsed&&t>0?this.listId:k}
          @click=${()=>this.toggleCollapsed()}
        >
          <div class="mi-header-left">
            <span aria-hidden="true" style="display:inline-flex;">
              <mi-progress
                variant="ring"
                .value=${o}
                .tone=${n}
                .ringSize=${26}
                .indeterminate=${s&&i===0&&t>0}
                label=""
              ></mi-progress>
            </span>
            <div class="mi-title-wrap">
              <span class="mi-title">${this.heading}</span>
              ${this.subtitle?c`<span class="mi-sub">${this.subtitle}</span>`:k}
            </div>
          </div>

          <div class="mi-header-right">
            <span class="mi-counter">${i}/${t}</span>
            <span class=${`mi-chev ${this.collapsed?"":"mi-chev--open"}`} aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </span>
          </div>
        </button>

        ${!this.collapsed&&t>0?c`
              <ul id=${this.listId} class="mi-list">
                ${e.map((d,u)=>{const h=d.status==="active"&&typeof d.progress=="number"&&Number.isFinite(d.progress)?Math.max(0,Math.min(100,Math.round(d.progress))):null,f=c`
                    <div class="mi-task-main">
                      ${this.renderStatusIcon(d.status)}
                      <div class="mi-task-text">
                        <span class=${`mi-task-label mi-task-label--${d.status}`}>
                          ${d.label}
                          <span class="mi-sr-only"> (${d.status})</span>
                        </span>
                        ${d.detail?c`<span class="mi-task-detail">${d.detail}</span>`:k}
                      </div>
                    </div>
                    ${h!==null?c`<span class="mi-pct-pill">${h}%</span>`:k}
                  `;return c`
                    <li>
                      ${this.clickable?c`
                            <button
                              type="button"
                              class=${`mi-task-btn ${d.status==="active"?"mi-row--active":""}`}
                              @click=${()=>this.handleTaskClick(d,u)}
                            >
                              ${f}
                            </button>
                          `:c`
                            <div class=${`mi-row ${d.status==="active"?"mi-row--active":""}`}>
                              ${f}
                            </div>
                          `}
                    </li>
                  `})}
              </ul>
            `:k}
      </section>
    `}},It.styles=K`
    :host {
      display: block;
      min-width: 0;
      max-width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
    }

    .mi-card {
      border-radius: var(--mi-radius-lg, 14px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      box-shadow: var(--mi-shadow-sm, 0 1px 3px rgba(15, 23, 42, 0.06));
      overflow: hidden;
    }

    .mi-header {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 14px;
      border: none;
      background: var(--mi-surface, #F8FAFC);
      color: inherit;
      font-family: inherit;
      text-align: left;
      cursor: pointer;
      box-sizing: border-box;
      transition: background-color 120ms ease;
    }

    .mi-header:hover {
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-header:focus-visible,
    .mi-task-btn:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: -2px;
    }

    .mi-header-left {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }

    .mi-title-wrap {
      display: flex;
      flex-direction: column;
      gap: 1px;
      min-width: 0;
    }

    .mi-title {
      font-size: 0.88rem;
      font-weight: 700;
      color: var(--mi-text, #0F172A);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .mi-sub {
      font-size: 0.74rem;
      color: var(--mi-text-muted, #475569);
    }

    .mi-header-right {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
    }

    .mi-counter {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.74rem;
      font-weight: 600;
      padding: 2px 8px;
      border-radius: 999px;
      background: var(--mi-background, #FFFFFF);
      border: 1px solid var(--mi-border, #E2E8F0);
      color: var(--mi-text-secondary, #334155);
    }

    .mi-chev {
      display: inline-flex;
      color: var(--mi-text-muted, #475569);
      transition: transform 150ms ease;
    }

    .mi-chev--open {
      transform: rotate(180deg);
    }

    .mi-list {
      list-style: none;
      margin: 0;
      padding: 8px;
      display: flex;
      flex-direction: column;
      gap: 4px;
      border-top: 1px solid var(--mi-border, #E2E8F0);
    }

    .mi-row {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 10px;
      padding: 8px 10px;
      border-radius: var(--mi-radius-md, 8px);
      transition: background-color 120ms ease;
    }

    .mi-row--active {
      background: color-mix(in srgb, var(--mi-primary, #7C3AED) 7%, transparent);
    }

    .mi-task-btn {
      width: 100%;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 10px;
      padding: 8px 10px;
      border: none;
      border-radius: var(--mi-radius-md, 8px);
      background: transparent;
      color: inherit;
      font-family: inherit;
      text-align: left;
      cursor: pointer;
    }

    .mi-task-btn:hover {
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-task-main {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      min-width: 0;
      flex: 1;
    }

    .mi-status-icon {
      width: 20px;
      height: 20px;
      border-radius: 999px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      margin-top: 1px;
    }

    .mi-status-icon--completed {
      background: var(--mi-success-bg, #DCFCE7);
      color: var(--mi-success-text, #15803D);
    }

    .mi-status-icon--active {
      color: var(--mi-primary-text, #6D28D9);
    }

    .mi-status-icon--pending {
      border: 1.5px dashed var(--mi-border-strong, #94A3B8);
      box-sizing: border-box;
    }

    .mi-status-icon--error {
      background: var(--mi-danger-bg, #FEE2E2);
      color: var(--mi-danger-text, #B91C1C);
    }

    .mi-spin {
      animation: mi-task-spin 0.9s linear infinite;
    }

    @keyframes mi-task-spin {
      to { transform: rotate(360deg); }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-spin { animation: none; }
      .mi-chev { transition: none; }
    }

    .mi-task-text {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
    }

    .mi-task-label {
      font-size: 0.85rem;
      font-weight: 500;
      color: var(--mi-text, #0F172A);
      line-height: 1.4;
    }

    .mi-task-label--completed {
      text-decoration: line-through;
      color: var(--mi-text-muted, #475569);
    }

    .mi-task-label--pending {
      color: var(--mi-text-muted, #475569);
    }

    .mi-task-detail {
      font-size: 0.75rem;
      color: var(--mi-text-muted, #475569);
      line-height: 1.35;
    }

    .mi-pct-pill {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.72rem;
      font-weight: 600;
      padding: 2px 7px;
      border-radius: 999px;
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #6D28D9);
      flex-shrink: 0;
    }

    .mi-sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    @media (pointer: coarse) {
      .mi-header,
      .mi-task-btn {
        min-height: 44px;
      }
    }
  `,It);l([m({type:String})],xt.prototype,"heading");l([m({type:String})],xt.prototype,"subtitle");l([m({attribute:!1})],xt.prototype,"tasks");l([m({type:Boolean,reflect:!0})],xt.prototype,"collapsed");l([m({type:Boolean})],xt.prototype,"clickable");function Vr(r="mi-task-list"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,xt)}var zt,he=(zt=class extends U{constructor(){super(...arguments),this.textareaId=`mi-ta-${Math.random().toString(36).slice(2,9)}`,this.value="",this.label="",this.placeholder="",this.hint="",this.error="",this.rows=3,this.autoResize=!1,this.resize="vertical",this.disabled=!1,this.readonly=!1,this.required=!1,this.name=""}syncAutoResize(e){this.autoResize&&(e.style.height="auto",e.style.height=`${e.scrollHeight+2}px`)}handleInput(e){const t=e.target;this.value=t.value,this.syncAutoResize(t),this.dispatchEvent(new CustomEvent("mi-input",{bubbles:!0,composed:!0,detail:{value:this.value}}))}handleChange(e){const t=e.target;this.value=t.value,this.dispatchEvent(new CustomEvent("mi-change",{bubbles:!0,composed:!0,detail:{value:this.value}}))}handleBlur(){this.dispatchEvent(new CustomEvent("mi-blur",{bubbles:!0,composed:!0}))}render(){const e=!!this.error,t=this.value??"",i=this.autoResize?"resize: none; overflow: hidden;":`resize: ${this.resize};`;return c`
      <div class="mi-field">
        ${this.label?c`
              <label part="label" class="mi-label" for=${this.textareaId}>
                <span>${this.label}</span>
                ${this.required?c`<span class="mi-required" aria-hidden="true">*</span>`:null}
              </label>
            `:null}

        <textarea
          part="base"
          id=${this.textareaId}
          class=${e?"mi-native mi-native--error":"mi-native"}
          style=${i}
          name=${this.name}
          rows=${this.rows}
          maxlength=${this.maxLength??""}
          .value=${t}
          placeholder=${this.placeholder}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?required=${this.required}
          aria-invalid=${e?"true":"false"}
          @input=${this.handleInput}
          @change=${this.handleChange}
          @blur=${this.handleBlur}
        ></textarea>

        ${e||this.hint||this.maxLength?c`
              <div class="mi-footer">
                ${e?c`<span part="error" class="mi-error" role="alert">${this.error}</span>`:this.hint?c`<span part="hint" class="mi-hint">${this.hint}</span>`:null}
                ${this.maxLength?c`<span class="mi-counter">${t.length} / ${this.maxLength}</span>`:null}
              </div>
            `:null}
      </div>
    `}},zt.styles=K`
    :host {
      display: block;
      width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      --mi-textarea-radius: var(--mi-radius-md, 8px);
      --mi-textarea-transition: var(--mi-transition-fast, 150ms cubic-bezier(0.2, 0.8, 0.2, 1));
    }

    .mi-field {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .mi-label {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--mi-text, #0F172A);
    }

    .mi-required {
      color: var(--mi-danger, #DC2626);
    }

    .mi-native {
      width: 100%;
      box-sizing: border-box;
      padding: 10px 12px;
      border-radius: var(--mi-textarea-radius);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-textarea-bg, var(--mi-background, #FFFFFF));
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.875rem;
      line-height: 1.5;
      outline: none;
      transition:
        border-color var(--mi-textarea-transition),
        box-shadow var(--mi-textarea-transition);
    }

    .mi-native::placeholder {
      color: var(--mi-text-muted, #64748B);
    }

    .mi-native:hover:not(:disabled) {
      border-color: var(--mi-border-strong, #CBD5E1);
    }

    .mi-native:focus:not(:disabled) {
      border-color: var(--mi-primary, #7C3AED);
      box-shadow: 0 0 0 3px var(--mi-primary-glow, rgba(124, 58, 237, 0.22));
    }

    .mi-native--error {
      border-color: var(--mi-danger, #DC2626);
    }

    .mi-native--error:focus:not(:disabled) {
      border-color: var(--mi-danger, #DC2626);
      box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.2);
    }

    .mi-native:disabled {
      opacity: 0.58;
      background: var(--mi-surface-alt, #F1F5F9);
      cursor: not-allowed;
    }

    .mi-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      min-height: 18px;
    }

    .mi-hint {
      font-size: 0.75rem;
      color: var(--mi-text-muted, #64748B);
    }

    .mi-error {
      font-size: 0.75rem;
      font-weight: 500;
      color: var(--mi-danger-text, #DC2626);
    }

    .mi-counter {
      margin-left: auto;
      font-size: 0.75rem;
      font-family: var(--mi-font-mono, monospace);
      color: var(--mi-text-muted, #64748B);
    }
  `,zt);l([m({type:String})],he.prototype,"value");l([m({type:String})],he.prototype,"label");l([m({type:String})],he.prototype,"placeholder");l([m({type:String})],he.prototype,"hint");l([m({type:String})],he.prototype,"error");l([m({type:Number})],he.prototype,"rows");l([m({type:Number,attribute:"max-length"})],he.prototype,"maxLength");l([m({type:Boolean,attribute:"auto-resize"})],he.prototype,"autoResize");l([m({type:String})],he.prototype,"resize");l([m({type:Boolean,reflect:!0})],he.prototype,"disabled");l([m({type:Boolean,reflect:!0})],he.prototype,"readonly");l([m({type:Boolean,reflect:!0})],he.prototype,"required");l([m({type:String})],he.prototype,"name");function Ur(r="mi-textarea"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,he)}var dr=new Set(["success","error","warning","info"]),Pt,oa=(Pt=class extends U{constructor(){super(...arguments),this.position="top-right",this.items=[],this.timers=new Map}disconnectedCallback(){for(const e of this.timers.values())clearTimeout(e);this.timers.clear(),super.disconnectedCallback()}push(e){const t=`mi-toast-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,i=e.variant??"info",a=i==="loading"?0:3800,s={id:t,title:e.title,message:e.description??e.message??"",variant:i,duration:e.duration??a,sound:e.sound??!1,action:e.action};return e.position&&(this.position=e.position),this.items=[...this.items,s],s.sound&&dr.has(s.variant)&&Oe(s.variant),s.duration>0&&this.scheduleDismiss(t,s.duration),t}updateToast(e,t){const i=this.items.find(d=>d.id===e);if(!i)return;const a=t.variant??i.variant,s=t.duration??(a==="loading"?0:3800),o=t.sound??i.sound,n={...i,title:t.title??i.title,message:t.description??t.message??i.message,variant:a,duration:s,sound:o,action:t.action!==void 0?t.action:i.action};this.items=this.items.map(d=>d.id===e?n:d),o&&dr.has(a)&&Oe(a),this.pauseDismiss(e),s>0&&this.scheduleDismiss(e,s)}dismiss(e){const t=this.timers.get(e);t&&clearTimeout(t),this.timers.delete(e),this.items=this.items.filter(i=>i.id!==e)}scheduleDismiss(e,t){const i=this.timers.get(e);i&&clearTimeout(i),this.timers.set(e,setTimeout(()=>this.dismiss(e),t))}pauseDismiss(e){const t=this.timers.get(e);t&&clearTimeout(t)}handleAction(e){e.action&&(e.action.onClick(),e.action.dismissOnClick!==!1&&this.dismiss(e.id))}renderGlyph(e){return e==="loading"?c`
        <svg class="mi-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round">
          <circle cx="12" cy="12" r="9" stroke-opacity="0.25" />
          <path d="M21 12a9 9 0 0 0-9-9" />
        </svg>
      `:e==="success"?c`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12" /></svg>`:e==="error"?c`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>`:e==="neutral"?c`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="4" /></svg>`:c`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M12 8v5" /><path d="M12 16h.01" /></svg>`}render(){return this.items.length===0?null:c`
      <div class=${`mi-stack mi-stack--${this.position}`} role="region" aria-label="Notifications">
        ${this.items.map(e=>c`
            <div
              part="toast"
              class="mi-toast"
              role=${e.variant==="error"?"alert":"status"}
              aria-live=${e.variant==="error"?"assertive":"polite"}
              @mouseenter=${()=>this.pauseDismiss(e.id)}
              @mouseleave=${()=>e.duration>0&&this.scheduleDismiss(e.id,1400)}
            >
              <span class=${`mi-dot mi-dot--${e.variant}`} aria-hidden="true">
                ${this.renderGlyph(e.variant)}
              </span>
              <div class="mi-body">
                <div class="mi-title">${e.title}</div>
                ${e.message?c`<div class="mi-msg">${e.message}</div>`:null}
                ${e.action?c`
                      <div class="mi-action-wrap">
                        <button type="button" part="action" class="mi-action-btn" @click=${()=>this.handleAction(e)}>
                          ${e.action.label}
                        </button>
                      </div>
                    `:null}
              </div>
              <button type="button" class="mi-close" aria-label="Dismiss notification" @click=${()=>this.dismiss(e.id)}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
              ${e.duration>0?c`<div class=${`mi-progress mi-progress--${e.variant}`} style=${`animation-duration: ${e.duration}ms;`}></div>`:null}
            </div>
          `)}
      </div>
    `}},Pt.styles=K`
    :host {
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    .mi-stack {
      position: fixed;
      z-index: var(--mi-z-toast, 1700);
      display: flex;
      flex-direction: column;
      gap: 10px;
      width: min(380px, calc(100vw - 32px));
      pointer-events: none;
    }

    .mi-stack--top-right { top: calc(20px + env(safe-area-inset-top, 0px)); right: 20px; }
    .mi-stack--top-left { top: calc(20px + env(safe-area-inset-top, 0px)); left: 20px; }
    .mi-stack--bottom-right { bottom: calc(20px + env(safe-area-inset-bottom, 0px)); right: 20px; }
    .mi-stack--bottom-left { bottom: calc(20px + env(safe-area-inset-bottom, 0px)); left: 20px; }
    .mi-stack--top-center { top: calc(20px + env(safe-area-inset-top, 0px)); left: 50%; transform: translateX(-50%); }

    .mi-toast {
      position: relative;
      pointer-events: auto;
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 14px 14px 16px;
      border-radius: var(--mi-radius-lg, 12px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text, #0F172A);
      box-shadow: var(--mi-shadow-lg, 0 12px 32px rgba(15, 23, 42, 0.2));
      overflow: hidden;
      animation: mi-toast-in 200ms cubic-bezier(0.2, 0.85, 0.3, 1.05);
    }

    .mi-dot {
      width: 24px;
      height: 24px;
      border-radius: 9999px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      margin-top: 1px;
    }

    .mi-dot--success { background: var(--mi-success-bg, #DCFCE7); color: var(--mi-success-text, #15803D); }
    .mi-dot--error { background: var(--mi-danger-bg, #FEE2E2); color: var(--mi-danger-text, #B91C1C); }
    .mi-dot--warning { background: var(--mi-warning-bg, #FEF3C7); color: var(--mi-warning-text, #B45309); }
    .mi-dot--info { background: var(--mi-info-bg, #E0F2FE); color: var(--mi-info-text, #075985); }
    .mi-dot--neutral { background: var(--mi-surface-alt, #F1F5F9); color: var(--mi-text-secondary, #334155); }
    .mi-dot--loading { background: var(--mi-primary-soft, #EDE9FE); color: var(--mi-primary-text, #6D28D9); }

    .mi-spin {
      animation: mi-toast-spin 0.85s linear infinite;
    }

    @keyframes mi-toast-spin {
      to { transform: rotate(360deg); }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-toast { animation: none; }
      .mi-spin { animation-duration: 2.2s; }
    }

    .mi-body {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }

    .mi-title {
      font-size: 0.875rem;
      font-weight: 600;
      line-height: 1.3;
    }

    .mi-msg {
      font-size: 0.8125rem;
      color: var(--mi-text-muted, #475569);
      line-height: 1.45;
    }

    .mi-action-wrap {
      margin-top: 8px;
      display: flex;
      gap: 8px;
    }

    .mi-action-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      height: 28px;
      padding: 0 11px;
      border-radius: var(--mi-radius-sm, 6px);
      border: 1px solid var(--mi-border-strong, #CBD5E1);
      background: var(--mi-surface, #F8FAFC);
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.78rem;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 120ms ease, border-color 120ms ease;
    }

    .mi-action-btn:hover {
      background: var(--mi-surface-alt, #F1F5F9);
      border-color: var(--mi-primary, #7C3AED);
    }

    .mi-action-btn:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-close {
      border: none;
      background: transparent;
      color: var(--mi-text-muted, #475569);
      cursor: pointer;
      width: 28px;
      height: 28px;
      border-radius: 6px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      margin: -2px -4px 0 0;
    }

    .mi-close:hover {
      background: var(--mi-surface-alt, #F1F5F9);
      color: var(--mi-text, #0F172A);
    }

    .mi-close:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-progress {
      position: absolute;
      left: 0;
      bottom: 0;
      height: 3px;
      width: 100%;
      transform-origin: left center;
      animation: mi-shrink linear forwards;
    }

    .mi-toast:hover .mi-progress {
      animation-play-state: paused;
    }

    .mi-progress--success { background: var(--mi-success, #16A34A); }
    .mi-progress--error { background: var(--mi-danger, #DC2626); }
    .mi-progress--warning { background: var(--mi-warning, #D97706); }
    .mi-progress--info { background: var(--mi-info, #0284C7); }
    .mi-progress--neutral { background: var(--mi-border-strong, #94A3B8); }
    .mi-progress--loading { background: var(--mi-primary, #7C3AED); }

    @keyframes mi-toast-in {
      from { opacity: 0; transform: translateY(-8px) scale(0.96); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    @keyframes mi-shrink {
      from { transform: scaleX(1); }
      to { transform: scaleX(0); }
    }

    @media (pointer: coarse) {
      .mi-close { width: 36px; height: 36px; }
      .mi-action-btn { height: 36px; padding: 0 14px; }
    }
  `,Pt);l([m({type:String,reflect:!0})],oa.prototype,"position");l([P()],oa.prototype,"items");function Ta(r="mi-toast-container"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,oa)}var Ce=null;function qo(){return typeof document>"u"?null:(Ta(),(!Ce||!Ce.isConnected)&&(Ce=document.createElement("mi-toast-container"),document.body.appendChild(Ce)),Ce)}function cr(r,e){const t=typeof r=="function"?r(e):r;return typeof t=="string"?{title:t,message:""}:{title:t.title,message:t.description??t.message??"",action:t.action}}var Gi={show(r){var e;return((e=qo())==null?void 0:e.push(r))??""},update(r,e){Ce==null||Ce.updateToast(r,e)},neutral(r,e,t){return this.show({title:r,message:e,variant:"neutral",...t})},loading(r,e,t){return this.show({duration:0,...t,title:r,message:e,variant:"loading",sound:!1})},success(r,e,t){return this.show({title:r,message:e,variant:"success",...t})},error(r,e,t){return this.show({title:r,message:e,variant:"error",...t})},warning(r,e,t){return this.show({title:r,message:e,variant:"warning",...t})},info(r,e,t){return this.show({title:r,message:e,variant:"info",...t})},promise(r,e,t){const i=typeof e.loading=="string"?{title:e.loading,message:""}:{title:e.loading.title,message:e.loading.description??e.loading.message??""},a=this.loading(i.title,i.message,{position:t==null?void 0:t.position});return Promise.resolve().then(()=>typeof r=="function"?r():r).then(o=>{const n=cr(e.success,o);return this.update(a,{title:n.title,message:n.message,action:n.action,variant:"success",duration:(t==null?void 0:t.duration)??3800,sound:(t==null?void 0:t.sound)??!1}),o},o=>{const n=cr(e.error,o);throw this.update(a,{title:n.title,message:n.message,action:n.action,variant:"error",duration:(t==null?void 0:t.duration)??4500,sound:(t==null?void 0:t.sound)??!1}),o})},dismiss(r){Ce==null||Ce.dismiss(r)}},Hr=/[;{}'"\\<>]|url\s*\(|expression\s*\(|@import/i,jr=/^(?:#[0-9a-fA-F]{3,8}|(?:rgba?|hsla?|oklch|oklab|color-mix)\([0-9a-zA-Z%.,/\s+-]+\)|var\(--[a-zA-Z0-9_-]+(?:\s*,\s*#[0-9a-fA-F]{3,8})?\)|[a-zA-Z]{3,20})$/,Ko=/^(?:linear|radial)-gradient\([0-9a-zA-Z#%.,/\s+-]+\)$/;function pt(r,e){if(!r||typeof r!="string")return e;const t=r.trim();return!t||Hr.test(t)?e:jr.test(t)?t:e}function Wo(r,e=""){if(!r||typeof r!="string")return e;const t=r.trim();return!t||Hr.test(t)?e:jr.test(t)||Ko.test(t)?t:e}var qr={L:{ordinal:0,formatBits:1},M:{ordinal:1,formatBits:0},Q:{ordinal:2,formatBits:3},H:{ordinal:3,formatBits:2}},ua="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",Kr=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],Wr=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],mr=3,Go=3,ji=40,Yo=10,Qo={modeBits:1,numBitsCharCount:[10,12,14]},Xo={modeBits:2,numBitsCharCount:[9,11,13]},Jo={modeBits:4,numBitsCharCount:[8,16,16]};function Gr(r,e){return r.numBitsCharCount[Math.floor((e+7)/17)]??r.numBitsCharCount[2]}function qe(r,e,t){for(let i=e-1;i>=0;i--)t.push(r>>>i&1)}function je(r,e){return(r>>>e&1)!==0}function Zo(r){const e=[];for(let t=0;t<r.length;){const i=Math.min(r.length-t,3);qe(parseInt(r.substring(t,t+i),10),i*3+1,e),t+=i}return{mode:Qo,numChars:r.length,bitData:e}}function en(r){const e=[];let t=0;for(;t+2<=r.length;t+=2){let i=ua.indexOf(r.charAt(t))*45;i+=ua.indexOf(r.charAt(t+1)),qe(i,11,e)}return t<r.length&&qe(ua.indexOf(r.charAt(t)),6,e),{mode:Xo,numChars:r.length,bitData:e}}function tn(r){if(typeof TextEncoder<"u")return Array.from(new TextEncoder().encode(r));const e=encodeURIComponent(r),t=[];for(let i=0;i<e.length;i++)e[i]==="%"?(t.push(parseInt(e.substring(i+1,i+3),16)),i+=2):t.push(e.charCodeAt(i));return t}function an(r){const e=[];for(const t of r)qe(t,8,e);return{mode:Jo,numChars:r.length,bitData:e}}function rn(r){return r===""?[]:/^[0-9]*$/.test(r)?[Zo(r)]:/^[0-9A-Z $%*+\-./:]*$/.test(r)?[en(r)]:[an(tn(r))]}function sn(r,e){let t=0;for(const i of r){const a=Gr(i.mode,e);if(i.numChars>=1<<a)return 1/0;t+=4+a+i.bitData.length}return t}function Yr(r){let e=(16*r+128)*r+64;if(r>=2){const t=Math.floor(r/7)+2;e-=(25*t-10)*t-55,r>=7&&(e-=36)}return e}function pr(r,e){const t=Kr[e.ordinal][r],i=Wr[e.ordinal][r];return Math.floor(Yr(r)/8)-t*i}function va(r,e){let t=0;for(let i=7;i>=0;i--)t=t<<1^(t>>>7)*285,t^=(e>>>i&1)*r;return t}function on(r){const e=new Array(r).fill(0);e[r-1]=1;let t=1;for(let i=0;i<r;i++){for(let a=0;a<e.length;a++)e[a]=va(e[a],t),a+1<e.length&&(e[a]^=e[a+1]);t=va(t,2)}return e}function nn(r,e){const t=new Array(e.length).fill(0);for(const i of r){const a=i^(t.shift()??0);t.push(0);for(let s=0;s<e.length;s++)t[s]^=va(e[s],a)}return t}function ln(r,e,t){const i=Wr[t.ordinal][e],a=Kr[t.ordinal][e],s=Math.floor(Yr(e)/8),o=i-s%i,n=Math.floor(s/i),d=[],u=on(a);for(let f=0,v=0;f<i;f++){const w=r.slice(v,v+n-a+(f<o?0:1));v+=w.length;const C=nn(w,u);f<o&&w.push(0),d.push(w.concat(C))}const h=[];for(let f=0;f<d[0].length;f++)for(let v=0;v<d.length;v++)(f!==n-a||v>=o)&&h.push(d[v][f]);return h}function dn(r){if(r===1)return[];const e=Math.floor(r/7)+2,t=r===32?26:Math.ceil((r*4+4)/(e*2-2))*2,i=[6];for(let a=r*4+10;i.length<e;a-=t)i.splice(1,0,a);return i}function cn(r,e,t){const i=qr[e],a=r*4+17,s=Array.from({length:a},()=>new Array(a).fill(!1)),o=Array.from({length:a},()=>new Array(a).fill(!1)),n=(B,D,I)=>{s[D][B]=I,o[D][B]=!0},d=B=>{const D=i.formatBits<<3|B;let I=D;for(let q=0;q<10;q++)I=I<<1^(I>>>9)*1335;const W=(D<<10|I)^21522;for(let q=0;q<=5;q++)n(8,q,je(W,q));n(8,7,je(W,6)),n(8,8,je(W,7)),n(7,8,je(W,8));for(let q=9;q<15;q++)n(14-q,8,je(W,q));for(let q=0;q<8;q++)n(a-1-q,8,je(W,q));for(let q=8;q<15;q++)n(8,a-15+q,je(W,q));n(8,a-8,!0)},u=()=>{if(r<7)return;let B=r;for(let I=0;I<12;I++)B=B<<1^(B>>>11)*7973;const D=r<<12|B;for(let I=0;I<18;I++){const W=je(D,I),q=a-11+I%3,te=Math.floor(I/3);n(q,te,W),n(te,q,W)}},h=(B,D)=>{for(let I=-4;I<=4;I++)for(let W=-4;W<=4;W++){const q=Math.max(Math.abs(W),Math.abs(I)),te=B+W,ee=D+I;te>=0&&te<a&&ee>=0&&ee<a&&n(te,ee,q!==2&&q!==4)}},f=(B,D)=>{for(let I=-2;I<=2;I++)for(let W=-2;W<=2;W++)n(B+W,D+I,Math.max(Math.abs(W),Math.abs(I))!==1)};for(let B=0;B<a;B++)n(6,B,B%2===0),n(B,6,B%2===0);h(3,3),h(a-4,3),h(3,a-4);const v=dn(r),w=v.length;for(let B=0;B<w;B++)for(let D=0;D<w;D++)B===0&&D===0||B===0&&D===w-1||B===w-1&&D===0||f(v[B],v[D]);d(0),u();const C=ln(t,r,i);let M=0;for(let B=a-1;B>=1;B-=2){B===6&&(B=5);for(let D=0;D<a;D++)for(let I=0;I<2;I++){const W=B-I,te=(B+1&2)===0?a-1-D:D;!o[te][W]&&M<C.length*8&&(s[te][W]=je(C[M>>>3],7-(M&7)),M++)}}const E=B=>{for(let D=0;D<a;D++)for(let I=0;I<a;I++){if(o[D][I])continue;let W=!1;switch(B){case 0:W=(I+D)%2===0;break;case 1:W=D%2===0;break;case 2:W=I%3===0;break;case 3:W=(I+D)%3===0;break;case 4:W=(Math.floor(I/3)+Math.floor(D/2))%2===0;break;case 5:W=I*D%2+I*D%3===0;break;case 6:W=(I*D%2+I*D%3)%2===0;break;case 7:W=((I+D)%2+I*D%3)%2===0;break}W&&(s[D][I]=!s[D][I])}},b=B=>{const D=B[1],I=D>0&&B[2]===D&&B[3]===D*3&&B[4]===D&&B[5]===D;return(I&&B[0]>=D*4&&B[6]>=D?1:0)+(I&&B[6]>=D*4&&B[0]>=D?1:0)},F=(B,D)=>{let I=B;D[0]===0&&(I+=a),D.pop(),D.unshift(I)},L=(B,D,I)=>{let W=D;return B&&(F(W,I),W=0),W+=a,F(W,I),b(I)},J=()=>{let B=0;for(let q=0;q<a;q++){let te=!1,ee=0;const A=[0,0,0,0,0,0,0];for(let T=0;T<a;T++)s[q][T]===te?(ee++,ee===5?B+=mr:ee>5&&B++):(F(ee,A),te||(B+=b(A)*ji),te=s[q][T],ee=1);B+=L(te,ee,A)*ji}for(let q=0;q<a;q++){let te=!1,ee=0;const A=[0,0,0,0,0,0,0];for(let T=0;T<a;T++)s[T][q]===te?(ee++,ee===5?B+=mr:ee>5&&B++):(F(ee,A),te||(B+=b(A)*ji),te=s[T][q],ee=1);B+=L(te,ee,A)*ji}for(let q=0;q<a-1;q++)for(let te=0;te<a-1;te++){const ee=s[q][te];ee===s[q][te+1]&&ee===s[q+1][te]&&ee===s[q+1][te+1]&&(B+=Go)}let D=0;for(const q of s)for(const te of q)te&&D++;const I=a*a,W=Math.ceil(Math.abs(D*20-I*10)/I)-1;return B+=Math.max(0,W)*Yo,B};let se=0,et=1/0;for(let B=0;B<8;B++){E(B),d(B);const D=J();D<et&&(se=B,et=D),E(B)}return E(se),d(se),{version:r,size:a,ecLevel:e,mask:se,modules:s,isFunction:o}}function mn(r,e="M"){const t=rn(r),i=qr[e];let a=1,s=0,o=!1;for(a=1;a<=40;a++){const h=pr(a,i)*8,f=sn(t,a);if(f<=h){s=f,o=!0;break}}if(!o)throw new RangeError("QR payload exceeds ISO/IEC 18004 Version 40 capacity.");const n=[];for(const h of t){qe(h.mode.modeBits,4,n),qe(h.numChars,Gr(h.mode,a),n);for(const f of h.bitData)n.push(f)}const d=pr(a,i)*8;qe(0,Math.min(4,d-s),n),qe(0,(8-n.length%8)%8,n);for(let h=236;n.length<d;h^=253)qe(h,8,n);const u=new Array(Math.ceil(n.length/8)).fill(0);for(let h=0;h<n.length;h++)u[h>>>3]|=n[h]<<7-(h&7);return cn(a,e,u)}function qi(r){return r.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function ha(r,e,t){return r<7&&e<7||r>=t-7&&e<7||r<7&&e>=t-7}var Ot,ce=(Ot=class extends U{constructor(){super(...arguments),this.value="",this.size=200,this.ecLevel="M",this.variant="rounded",this.fgColor="#0F172A",this.bgColor="#FFFFFF",this.quietZone=4,this.logoSrc="",this.logoSizeRatio=.22,this.label="QR code",this.caption="",this.downloadable=!1,this.filename="mimas-qr",this.hasSlottedLogo=!1,this.cachedMatrix=null,this.cachedError="",this.lastDispatchedError=""}get clampedSize(){return Number.isFinite(this.size)?Math.max(96,Math.min(640,Math.round(this.size))):200}get clampedQuietZone(){return Number.isFinite(this.quietZone)?Math.max(0,Math.min(10,Math.round(this.quietZone))):4}get clampedLogoRatio(){return Number.isFinite(this.logoSizeRatio)?Math.max(.12,Math.min(.28,this.logoSizeRatio)):.22}get safeFgColor(){return pt(this.fgColor,"#0F172A")}get safeBgColor(){return pt(this.bgColor,"#FFFFFF")}get safeLogoUrl(){return fe(this.logoSrc,{allowDataImage:!0})}get hasLogo(){return!!this.safeLogoUrl||this.hasSlottedLogo}get effectiveEcLevel(){return this.hasLogo&&(this.ecLevel==="L"||this.ecLevel==="M")?"H":this.ecLevel==="L"||this.ecLevel==="M"||this.ecLevel==="Q"||this.ecLevel==="H"?this.ecLevel:"M"}recomputeMatrix(){if(!this.value){this.cachedMatrix=null,this.cachedError="",this.lastDispatchedError="";return}try{this.cachedMatrix=mn(this.value,this.effectiveEcLevel),this.cachedError="",this.lastDispatchedError=""}catch(e){this.cachedMatrix=null,this.cachedError=e instanceof Error?e.message:"Unable to encode QR payload."}}willUpdate(e){(e.has("value")||e.has("ecLevel")||e.has("logoSrc")||e.has("hasSlottedLogo"))&&this.recomputeMatrix()}updated(){this.cachedError&&this.cachedError!==this.lastDispatchedError&&(this.lastDispatchedError=this.cachedError,this.dispatchEvent(new CustomEvent("mi-error",{detail:{message:this.cachedError},bubbles:!0,composed:!0})))}getSlottedLogoImg(){var t;const e=(t=this.shadowRoot)==null?void 0:t.querySelector('slot[name="logo"]');if(!e)return null;for(const i of e.assignedElements({flatten:!0})){if(i instanceof HTMLImageElement)return i;const a=i.querySelector("img");if(a instanceof HTMLImageElement)return a}return null}getExportLogoUrl(){if(this.safeLogoUrl)return this.safeLogoUrl;const e=this.getSlottedLogoImg();return e?fe(e.getAttribute("src")||e.src,{allowDataImage:!0}):""}isInsideLogoBox(e,t,i,a=this.hasLogo){if(!a)return!1;const s=Math.ceil(i*this.clampedLogoRatio)+1,o=Math.floor((i-s)/2),n=o+s;return e>=o&&e<n&&t>=o&&t<n}buildSvgElements(e,t){const i=this.clampedQuietZone,a=e.size,s=a+i*2,o=qi(this.safeFgColor),n=qi(this.safeBgColor),d=[[i,i],[i+a-7,i],[i,i+a-7]],u=this.variant==="squares"?0:1.75,h=this.variant==="squares"?0:1.05,f=this.variant==="squares"?0:.85,v=d.map(([C,M])=>`<rect x="${C}" y="${M}" width="7" height="7" rx="${u}" fill="${o}"/><rect x="${C+1}" y="${M+1}" width="5" height="5" rx="${h}" fill="${n}"/><rect x="${C+2}" y="${M+2}" width="3" height="3" rx="${f}" fill="${o}"/>`).join(""),w=[];for(let C=0;C<a;C++)for(let M=0;M<a;M++){if(!e.modules[C][M]||ha(M,C,a)||this.isInsideLogoBox(M,C,a,t))continue;const E=i+M,b=i+C;this.variant==="dots"&&!e.isFunction[C][M]?w.push(`<circle cx="${E+.5}" cy="${b+.5}" r="0.47" fill="${o}"/>`):this.variant==="rounded"||this.variant==="dots"?w.push(`<rect x="${E+.04}" y="${b+.04}" width="0.92" height="0.92" rx="0.24" fill="${o}"/>`):w.push(`<rect x="${E}" y="${b}" width="1" height="1" fill="${o}"/>`)}return{total:s,finderMarkup:v,dataMarkup:w.join("")}}toSvgString(){!this.cachedMatrix&&this.value&&!this.cachedError&&this.recomputeMatrix();const e=this.cachedMatrix;if(!e)return"";const t=this.clampedSize,i=qi(this.safeBgColor),a=this.getExportLogoUrl(),{total:s,finderMarkup:o,dataMarkup:n}=this.buildSvgElements(e,!!a);let d="";if(a){const u=e.size*this.clampedLogoRatio,h=(s-u)/2,f=(s-u)/2;d=`<rect x="${(h-.5).toFixed(2)}" y="${(f-.5).toFixed(2)}" width="${(u+1).toFixed(2)}" height="${(u+1).toFixed(2)}" rx="1" fill="#FFFFFF"/><image href="${qi(a)}" x="${h.toFixed(2)}" y="${f.toFixed(2)}" width="${u.toFixed(2)}" height="${u.toFixed(2)}" preserveAspectRatio="xMidYMid meet"/>`}return`<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${t}" viewBox="0 0 ${s} ${s}" shape-rendering="geometricPrecision"><rect width="${s}" height="${s}" fill="${i}"/>`+o+n+d+"</svg>"}async toDataUrl(e=2){if(typeof document>"u")return"";!this.cachedMatrix&&this.value&&!this.cachedError&&this.recomputeMatrix();const t=this.cachedMatrix;if(!t)return"";const i=Math.max(128,Math.round(this.clampedSize*Math.max(1,Math.min(4,e)))),a=document.createElement("canvas");a.width=i,a.height=i;const s=a.getContext("2d");if(!s)return"";const o=this.clampedQuietZone,n=t.size,d=n+o*2,u=i/d,h=this.safeFgColor,f=this.safeBgColor,v=this.getExportLogoUrl();s.fillStyle=f,s.fillRect(0,0,i,i);const w=(M,E,b,F,L)=>{const J=Math.min(L,b/2,F/2);s.beginPath(),s.moveTo(M+J,E),s.arcTo(M+b,E,M+b,E+F,J),s.arcTo(M+b,E+F,M,E+F,J),s.arcTo(M,E+F,M,E,J),s.arcTo(M,E,M+b,E,J),s.closePath(),s.fill()},C=[[o,o],[o+n-7,o],[o,o+n-7]];for(const[M,E]of C)s.fillStyle=h,w(M*u,E*u,7*u,7*u,this.variant==="squares"?0:1.75*u),s.fillStyle=f,w((M+1)*u,(E+1)*u,5*u,5*u,this.variant==="squares"?0:1.05*u),s.fillStyle=h,w((M+2)*u,(E+2)*u,3*u,3*u,this.variant==="squares"?0:.85*u);s.fillStyle=h;for(let M=0;M<n;M++)for(let E=0;E<n;E++){if(!t.modules[M][E]||ha(E,M,n)||this.isInsideLogoBox(E,M,n,!!v))continue;const b=(o+E)*u,F=(o+M)*u;this.variant==="dots"&&!t.isFunction[M][E]?(s.beginPath(),s.arc(b+u*.5,F+u*.5,u*.47,0,Math.PI*2),s.fill()):this.variant==="rounded"||this.variant==="dots"?w(b+u*.04,F+u*.04,u*.92,u*.92,u*.24):s.fillRect(b,F,u+.2,u+.2)}v&&await new Promise(M=>{const E=new Image;E.crossOrigin="anonymous",E.onload=()=>{const b=i*this.clampedLogoRatio,F=(i-b)/2,L=(i-b)/2;s.fillStyle="#FFFFFF",w(F-4,L-4,b+8,b+8,10);try{s.drawImage(E,F,L,b,b)}catch{}M()},E.onerror=()=>M(),E.src=v});try{return a.toDataURL("image/png")}catch{return""}}async download(e="png",t){if(typeof document>"u"||!this.value)return;const i=(t||this.filename||"mimas-qr").replace(/[^a-zA-Z0-9._-]/g,"-"),a=i.endsWith(`.${e}`)?i:`${i}.${e}`;let s="",o="";if(e==="svg"){const d=this.toSvgString();if(!d)return;const u=new Blob([d],{type:"image/svg+xml;charset=utf-8"});o=URL.createObjectURL(u),s=o}else if(s=await this.toDataUrl(2),!s)return;const n=document.createElement("a");n.href=s,n.download=a,n.rel="noopener",document.body.appendChild(n),n.click(),n.remove(),o&&setTimeout(()=>URL.revokeObjectURL(o),1e3),this.dispatchEvent(new CustomEvent("mi-download",{detail:{format:e,value:this.value,filename:a},bubbles:!0,composed:!0}))}handleLogoSlotChange(e){const t=e.target,i=a=>{var s;if(a.nodeType===Node.TEXT_NODE)return!!((s=a.textContent)!=null&&s.trim());if(a.nodeType===Node.ELEMENT_NODE){const o=a,n=o.tagName.toUpperCase();return n==="IMG"||n==="SVG"||n==="CANVAS"?!0:Array.from(o.childNodes).some(i)}return!1};this.hasSlottedLogo=t.assignedNodes({flatten:!0}).some(i)}renderSvg(e){const t=this.clampedSize,i=this.clampedQuietZone,a=e.size,s=a+i*2,o=this.safeFgColor,n=this.safeBgColor,d=[[i,i],[i+a-7,i],[i,i+a-7]],u=this.variant==="squares"?0:1.75,h=this.variant==="squares"?0:1.05,f=this.variant==="squares"?0:.85,v=[];for(let w=0;w<a;w++)for(let C=0;C<a;C++)e.modules[w][C]&&(ha(C,w,a)||this.isInsideLogoBox(C,w,a)||v.push({x:i+C,y:i+w,fn:e.isFunction[w][C]}));return c`
      <svg
        part="svg"
        class="mi-qr-svg"
        role="img"
        aria-label=${this.label||`QR code for ${this.value}`}
        width=${t}
        height=${t}
        viewBox="0 0 ${s} ${s}"
        shape-rendering="geometricPrecision"
      >
        <rect width=${s} height=${s} fill=${n}></rect>
        ${d.map(([w,C])=>c`
            <rect x=${w} y=${C} width="7" height="7" rx=${u} fill=${o}></rect>
            <rect x=${w+1} y=${C+1} width="5" height="5" rx=${h} fill=${n}></rect>
            <rect x=${w+2} y=${C+2} width="3" height="3" rx=${f} fill=${o}></rect>
          `)}
        ${this.variant==="dots"?v.map(w=>w.fn?c`<rect x=${w.x+.04} y=${w.y+.04} width="0.92" height="0.92" rx="0.24" fill=${o}></rect>`:c`<circle cx=${w.x+.5} cy=${w.y+.5} r="0.47" fill=${o}></circle>`):this.variant==="rounded"?v.map(w=>c`<rect
                    x=${w.x+.04}
                    y=${w.y+.04}
                    width="0.92"
                    height="0.92"
                    rx="0.24"
                    fill=${o}
                  ></rect>`):v.map(w=>c`<rect x=${w.x} y=${w.y} width="1" height="1" fill=${o}></rect>`)}
      </svg>
    `}render(){const e=this.clampedSize,t=this.cachedMatrix,i=this.cachedError,a=Math.round(e*this.clampedLogoRatio),s=this.safeLogoUrl;return c`
      <div part="base" class="mi-qr-wrap">
        ${i?c`<div class="mi-qr-error" role="alert" style="width:${e}px;min-height:${e}px">${i}</div>`:t?c`
                <div part="frame" class="mi-qr-frame">
                  ${this.renderSvg(t)}
                  <div
                    class="mi-qr-logo-wrap"
                    style="width:${a}px;height:${a}px;display:${this.hasLogo?"inline-flex":"none"}"
                  >
                    ${s?c`<img class="mi-qr-logo-img" src=${s} alt="" aria-hidden="true" />`:k}
                    <slot name="logo" @slotchange=${this.handleLogoSlotChange}></slot>
                  </div>
                </div>
              `:c`<div class="mi-qr-empty" style="width:${e}px;height:${e}px">Enter a value to generate a QR code</div>`}
        ${this.caption?c`<div part="caption" class="mi-qr-caption">${this.caption}</div>`:k}
        ${this.downloadable&&t?c`
              <div part="actions" class="mi-qr-actions">
                <button type="button" class="mi-qr-btn" @click=${()=>void this.download("png")}>
                  Download PNG
                </button>
                <button type="button" class="mi-qr-btn" @click=${()=>void this.download("svg")}>
                  Download SVG
                </button>
              </div>
            `:k}
      </div>
    `}},Ot.styles=K`
    :host {
      display: inline-block;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0f172a);
      max-width: 100%;
      min-width: 0;
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    .mi-qr-wrap {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
      max-width: 100%;
    }

    .mi-qr-frame {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 12px;
      border-radius: var(--mi-radius-lg, 14px);
      background: var(--mi-qr-frame-bg, #ffffff);
      border: 1px solid var(--mi-border, #e2e8f0);
      box-shadow: var(--mi-shadow-sm, 0 2px 8px rgb(15 23 42 / 6%));
      max-width: 100%;
    }

    .mi-qr-svg {
      display: block;
      max-width: 100%;
      height: auto;
      border-radius: var(--mi-radius-sm, 6px);
    }

    .mi-qr-logo-wrap {
      position: absolute;
      inset: 50% auto auto 50%;
      transform: translate(-50%, -50%);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: var(--mi-radius-md, 10px);
      background: #ffffff;
      box-shadow: 0 2px 8px rgb(15 23 42 / 14%);
      padding: 4px;
      overflow: hidden;
      pointer-events: none;
    }

    .mi-qr-logo-img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      display: block;
      border-radius: 6px;
    }

    .mi-qr-caption {
      font-size: 0.78rem;
      color: var(--mi-text-muted, #475569);
      text-align: center;
      max-width: 100%;
      overflow-wrap: anywhere;
    }

    .mi-qr-empty,
    .mi-qr-error {
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 16px;
      max-width: 100%;
      border-radius: var(--mi-radius-md, 10px);
      border: 1px dashed var(--mi-border-strong, #cbd5e1);
      color: var(--mi-text-muted, #475569);
      font-size: 0.8125rem;
      background: var(--mi-surface-alt, #f8fafc);
    }

    .mi-qr-error {
      color: var(--mi-danger-text, #b91c1c);
      border-color: var(--mi-danger, #dc2626);
      background: var(--mi-danger-bg, #fef2f2);
    }

    .mi-qr-actions {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 8px;
    }

    .mi-qr-btn {
      appearance: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      height: 34px;
      padding: 0 12px;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid var(--mi-border, #e2e8f0);
      background: var(--mi-surface, #ffffff);
      color: var(--mi-text, #0f172a);
      font-family: inherit;
      font-size: 0.8rem;
      font-weight: 500;
      cursor: pointer;
      transition: border-color 150ms ease, background 150ms ease, color 150ms ease;
    }

    .mi-qr-btn:hover {
      border-color: var(--mi-primary, #7c3aed);
      color: var(--mi-primary-text, #6d28d9);
    }

    .mi-qr-btn:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #a78bfa);
      outline-offset: 2px;
    }

    @media (pointer: coarse) {
      .mi-qr-btn {
        min-height: 44px;
        padding: 0 14px;
      }
    }
  `,Ot);l([m({type:String})],ce.prototype,"value");l([m({type:Number})],ce.prototype,"size");l([m({type:String,attribute:"ec-level"})],ce.prototype,"ecLevel");l([m({type:String})],ce.prototype,"variant");l([m({type:String,attribute:"fg-color"})],ce.prototype,"fgColor");l([m({type:String,attribute:"bg-color"})],ce.prototype,"bgColor");l([m({type:Number,attribute:"quiet-zone"})],ce.prototype,"quietZone");l([m({type:String,attribute:"logo-src"})],ce.prototype,"logoSrc");l([m({type:Number,attribute:"logo-size-ratio"})],ce.prototype,"logoSizeRatio");l([m({type:String})],ce.prototype,"label");l([m({type:String})],ce.prototype,"caption");l([m({type:Boolean})],ce.prototype,"downloadable");l([m({type:String})],ce.prototype,"filename");l([P()],ce.prototype,"hasSlottedLogo");function Qr(){typeof window<"u"&&typeof customElements<"u"&&!customElements.get("mi-qr-code")&&customElements.define("mi-qr-code",ce)}var Ai="ABCDEFGHIJKLMNOPQRSTUVWXYZ",Lt,me=(Lt=class extends U{constructor(){super(...arguments),this.question="",this.description="",this.stepLabel="",this.options=[],this.selectedIds=[],this.multiple=!1,this.allowCustom=!0,this.customLabel="Something else...",this.customPlaceholder="Describe your preference...",this.submitLabel="Continue",this.skipLabel="Skip",this.showSkip=!0,this.customText="",this.customSelected=!1,this.customId=`mi-qcustom-${Math.random().toString(36).slice(2,8)}`,this.handleCardKeyDown=e=>{var n,d;if(e.isComposing||e.keyCode===229)return;const t=(d=(n=this.shadowRoot)==null?void 0:n.activeElement)==null?void 0:d.tagName,i=t==="INPUT"||t==="TEXTAREA";if((e.metaKey||e.ctrlKey)&&e.key==="Enter"){e.preventDefault(),this.handleSubmit();return}if(i||e.metaKey||e.ctrlKey||e.altKey)return;const a=e.key.toUpperCase(),s=Array.isArray(this.options)?this.options:[],o=s.findIndex((u,h)=>{var f;return((f=u.keyHint??Ai[h])==null?void 0:f.toUpperCase())===a});if(o>=0){e.preventDefault(),this.toggleOption(s[o].id);return}this.allowCustom&&a===Ai[s.length]&&(e.preventDefault(),this.toggleCustom())}}willUpdate(e){if(e.has("selectedIds")){const t=Array.isArray(this.selectedIds)?this.selectedIds:[];this.customSelected=t.includes("__custom__")}}toggleOption(e){const t=Array.isArray(this.selectedIds)?this.selectedIds:[];let i;this.multiple?i=t.includes(e)?t.filter(a=>a!==e):[...t,e]:(this.customSelected=!1,i=[e]),this.selectedIds=i,this.emitChange()}toggleCustom(){const e=Array.isArray(this.selectedIds)?this.selectedIds:[];if(this.multiple){const t=!this.customSelected;this.customSelected=t,this.selectedIds=t?[...e.filter(i=>i!=="__custom__"),"__custom__"]:e.filter(i=>i!=="__custom__")}else this.customSelected=!0,this.selectedIds=["__custom__"];this.emitChange(),this.customSelected&&this.updateComplete.then(()=>{var t,i;this.isConnected&&((i=(t=this.shadowRoot)==null?void 0:t.querySelector(".mi-custom-input"))==null||i.focus())})}emitChange(){const e=this.customSelected?[...this.selectedIds.filter(t=>t!=="__custom__"),"__custom__"]:this.selectedIds.filter(t=>t!=="__custom__");this.dispatchEvent(new CustomEvent("mi-change",{bubbles:!0,composed:!0,detail:{selectedIds:e,customText:this.customSelected?this.customText:""}}))}get canSubmit(){const e=this.selectedIds.filter(i=>i!=="__custom__").length>0,t=this.customSelected&&this.customText.trim().length>0;return e||t}handleSubmit(){if(!this.canSubmit)return;const e=this.customSelected?[...this.selectedIds.filter(t=>t!=="__custom__"),"__custom__"]:this.selectedIds.filter(t=>t!=="__custom__");this.dispatchEvent(new CustomEvent("mi-submit",{bubbles:!0,composed:!0,detail:{selectedIds:e,customText:this.customSelected?this.customText.trim():""}}))}handleSkip(){this.dispatchEvent(new CustomEvent("mi-skip",{bubbles:!0,composed:!0}))}render(){const e=Array.isArray(this.options)?this.options:[],t=Ai[e.length]??"E";return c`
      <section part="base" class="mi-qcard" aria-label=${this.question||"Question"} @keydown=${this.handleCardKeyDown}>
        <div class="mi-head">
          ${this.stepLabel?c`<span class="mi-step-pill">${this.stepLabel}</span>`:k}
          <h3 class="mi-question">${this.question}</h3>
          ${this.description?c`<p class="mi-desc">${this.description}</p>`:k}
        </div>

        <div class="mi-options" role=${this.multiple?"group":"radiogroup"} aria-label=${this.question||"Options"}>
          ${e.map((i,a)=>{const s=this.selectedIds.includes(i.id),o=i.keyHint??Ai[a]??String(a+1);return c`
              <button
                type="button"
                role=${this.multiple?"checkbox":"radio"}
                aria-checked=${s?"true":"false"}
                class=${`mi-opt ${s?"mi-opt--selected":""}`}
                @click=${()=>this.toggleOption(i.id)}
              >
                <span class="mi-key" aria-hidden="true">${o}</span>
                <span class="mi-opt-body">
                  <span class="mi-opt-label">${i.label}</span>
                  ${i.description?c`<span class="mi-opt-desc">${i.description}</span>`:k}
                </span>
              </button>
            `})}

          ${this.allowCustom?c`
                <button
                  type="button"
                  role=${this.multiple?"checkbox":"radio"}
                  aria-checked=${this.customSelected?"true":"false"}
                  class=${`mi-opt ${this.customSelected?"mi-opt--selected":""}`}
                  @click=${()=>this.toggleCustom()}
                >
                  <span class="mi-key" aria-hidden="true">${t}</span>
                  <span class="mi-opt-body">
                    <span class="mi-opt-label">${this.customLabel}</span>
                    <span class="mi-opt-desc">Provide a custom instruction</span>
                  </span>
                </button>
                ${this.customSelected?c`
                      <div class="mi-custom-wrap">
                        <label class="mi-custom-label" for=${this.customId}>Custom answer</label>
                        <input
                          id=${this.customId}
                          type="text"
                          class="mi-custom-input"
                          placeholder=${this.customPlaceholder}
                          .value=${this.customText}
                          @input=${i=>{this.customText=i.target.value,this.emitChange()}}
                        />
                      </div>
                    `:k}
              `:k}
        </div>

        <div class="mi-foot">
          ${e.length+(this.allowCustom?1:0)>1?c`<span class="mi-foot-hint">Press A–${this.allowCustom?t:Ai[Math.max(0,e.length-1)]} to pick</span>`:c`<span class="mi-foot-hint">Press A to pick</span>`}
          <div class="mi-foot-actions">
            ${this.showSkip?c`<button type="button" class="mi-btn" @click=${()=>this.handleSkip()}>${this.skipLabel}</button>`:k}
            <button
              type="button"
              class="mi-btn mi-btn--primary"
              ?disabled=${!this.canSubmit}
              @click=${()=>this.handleSubmit()}
            >
              <span>${this.submitLabel}</span>
              <span class="mi-kbd" aria-hidden="true">⌘↵</span>
            </button>
          </div>
        </div>
      </section>
    `}},Lt.styles=K`
    :host {
      display: block;
      min-width: 0;
      max-width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
    }

    .mi-qcard {
      border-radius: var(--mi-radius-xl, 16px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      box-shadow: var(--mi-shadow-md, 0 8px 24px rgba(15, 23, 42, 0.08));
      padding: 18px;
      display: flex;
      flex-direction: column;
      gap: 14px;
      box-sizing: border-box;
    }

    .mi-head {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .mi-step-pill {
      align-self: flex-start;
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.7rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      padding: 2px 8px;
      border-radius: 999px;
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #6D28D9);
      margin-bottom: 4px;
    }

    .mi-question {
      margin: 0;
      font-size: 1rem;
      font-weight: 700;
      color: var(--mi-text, #0F172A);
      line-height: 1.4;
    }

    .mi-desc {
      margin: 0;
      font-size: 0.82rem;
      color: var(--mi-text-muted, #475569);
      line-height: 1.45;
    }

    .mi-options {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .mi-opt {
      width: 100%;
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 11px 12px;
      border-radius: var(--mi-radius-md, 10px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FAFC);
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      text-align: left;
      cursor: pointer;
      box-sizing: border-box;
      transition: border-color 130ms ease, background-color 130ms ease, box-shadow 130ms ease;
    }

    .mi-opt:hover {
      border-color: var(--mi-primary, #7C3AED);
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-opt--selected {
      border-color: var(--mi-primary, #7C3AED);
      background: var(--mi-primary-soft, #EDE9FE);
      box-shadow: 0 0 0 1px var(--mi-primary, #7C3AED);
    }

    .mi-opt:focus-visible,
    .mi-btn:focus-visible,
    .mi-custom-input:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-key {
      width: 24px;
      height: 24px;
      border-radius: 6px;
      border: 1px solid var(--mi-border-strong, #CBD5E1);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text-secondary, #334155);
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.72rem;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .mi-opt--selected .mi-key {
      border-color: var(--mi-primary, #7C3AED);
      background: var(--mi-primary, #7C3AED);
      color: var(--mi-primary-fg, #FFFFFF);
    }

    .mi-opt-body {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
      flex: 1;
    }

    .mi-opt-label {
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--mi-text, #0F172A);
    }

    .mi-opt-desc {
      font-size: 0.78rem;
      color: var(--mi-text-muted, #475569);
    }

    .mi-custom-wrap {
      margin-top: 2px;
      padding: 10px 12px;
      border-radius: var(--mi-radius-md, 10px);
      border: 1px solid var(--mi-primary, #7C3AED);
      background: var(--mi-background, #FFFFFF);
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .mi-custom-label {
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--mi-text-muted, #475569);
    }

    .mi-custom-input {
      width: 100%;
      box-sizing: border-box;
      min-height: 38px;
      padding: 8px 10px;
      border-radius: var(--mi-radius-sm, 6px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FAFC);
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.875rem;
    }

    @media (max-width: 640px) {
      .mi-custom-input { font-size: 1rem; }
    }

    .mi-foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
      padding-top: 4px;
    }

    .mi-foot-hint {
      font-size: 0.74rem;
      color: var(--mi-text-muted, #475569);
    }

    .mi-foot-actions {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      margin-left: auto;
    }

    .mi-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-height: 36px;
      padding: 0 14px;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FAFC);
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.84rem;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 120ms ease, border-color 120ms ease;
    }

    .mi-btn:hover:not(:disabled) {
      background: var(--mi-surface-alt, #F1F5F9);
      border-color: var(--mi-border-strong, #CBD5E1);
    }

    .mi-btn--primary {
      border-color: var(--mi-primary, #7C3AED);
      background: var(--mi-primary, #7C3AED);
      color: var(--mi-primary-fg, #FFFFFF);
    }

    .mi-btn--primary:hover:not(:disabled) {
      background: var(--mi-primary-hover, #6D28D9);
      border-color: var(--mi-primary-hover, #6D28D9);
    }

    .mi-btn:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    .mi-kbd {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.7rem;
      padding: 1px 5px;
      border-radius: 4px;
      background: rgba(255, 255, 255, 0.2);
    }

    @media (pointer: coarse) {
      .mi-opt,
      .mi-btn {
        min-height: 44px;
      }
    }
  `,Lt);l([m({type:String})],me.prototype,"question");l([m({type:String})],me.prototype,"description");l([m({type:String,attribute:"step-label"})],me.prototype,"stepLabel");l([m({attribute:!1})],me.prototype,"options");l([m({attribute:!1})],me.prototype,"selectedIds");l([m({type:Boolean})],me.prototype,"multiple");l([m({type:Boolean,attribute:"allow-custom"})],me.prototype,"allowCustom");l([m({type:String,attribute:"custom-label"})],me.prototype,"customLabel");l([m({type:String,attribute:"custom-placeholder"})],me.prototype,"customPlaceholder");l([m({type:String,attribute:"submit-label"})],me.prototype,"submitLabel");l([m({type:String,attribute:"skip-label"})],me.prototype,"skipLabel");l([m({type:Boolean,attribute:"show-skip"})],me.prototype,"showSkip");l([m({type:String,attribute:"custom-text"})],me.prototype,"customText");l([P()],me.prototype,"customSelected");function Xr(r="mi-question-card"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,me)}var Rt,Me=(Rt=class extends U{constructor(){super(...arguments),this.options=[],this.value="",this.label="",this.hint="",this.error="",this.orientation="vertical",this.variant="default",this.disabled=!1,this.sound=!1}selectOption(e){this.disabled||e.disabled||this.value!==e.value&&(this.value=e.value,this.sound&&Oe("click"),this.dispatchEvent(new CustomEvent("mi-change",{bubbles:!0,composed:!0,detail:{value:this.value,option:e}})))}handleKeyDown(e,t){var d,u;const i=this.options.map((h,f)=>({opt:h,i:f})).filter(h=>!h.opt.disabled&&!this.disabled);if(i.length===0)return;const a=i.findIndex(h=>h.i===t);if(a<0)return;let s=a;if(e.key==="ArrowDown"||e.key==="ArrowRight")s=(a+1)%i.length;else if(e.key==="ArrowUp"||e.key==="ArrowLeft")s=(a-1+i.length)%i.length;else return;e.preventDefault();const o=i[s];this.selectOption(o.opt);const n=(d=this.shadowRoot)==null?void 0:d.querySelectorAll('button[role="radio"]');(u=n==null?void 0:n[o.i])==null||u.focus()}handleBlur(){this.dispatchEvent(new CustomEvent("mi-blur",{bubbles:!0,composed:!0}))}render(){const e=this.options.findIndex(t=>!t.disabled);return c`
      <div class="mi-group" role="radiogroup" aria-label=${this.label||"Radio group"}>
        ${this.label?c`<span part="label" class="mi-group-label">${this.label}</span>`:null}

        <div part="base" class=${`mi-options mi-options--${this.orientation}`}>
          ${this.options.map((t,i)=>{const a=this.value===t.value,s=a||!this.value&&i===e,o=["mi-item",this.variant==="card"?"mi-item--card":"",a?"mi-item--checked":""].filter(Boolean).join(" ");return c`
              <button
                part="option"
                type="button"
                role="radio"
                class=${o}
                aria-checked=${a?"true":"false"}
                tabindex=${s?"0":"-1"}
                ?disabled=${this.disabled||t.disabled}
                @click=${()=>this.selectOption(t)}
                @keydown=${n=>this.handleKeyDown(n,i)}
                @blur=${this.handleBlur}
              >
                <span class="mi-dot-outer" aria-hidden="true">
                  <span class="mi-dot-inner"></span>
                </span>
                <span class="mi-text">
                  <span class="mi-opt-label">${t.label}</span>
                  ${t.description?c`<span class="mi-opt-desc">${t.description}</span>`:null}
                </span>
              </button>
            `})}
        </div>

        ${this.error?c`<span class="mi-error" role="alert">${this.error}</span>`:this.hint?c`<span class="mi-hint">${this.hint}</span>`:null}
      </div>
    `}},Rt.styles=K`
    :host {
      display: block;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      --mi-radio-transition: var(--mi-transition-fast, 150ms cubic-bezier(0.2, 0.8, 0.2, 1));
    }

    .mi-group {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .mi-group-label {
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--mi-text, #0F172A);
    }

    .mi-options {
      display: flex;
      gap: 10px;
    }

    .mi-options--vertical {
      flex-direction: column;
    }

    .mi-options--horizontal {
      flex-direction: row;
      flex-wrap: wrap;
    }

    .mi-item {
      display: inline-flex;
      align-items: flex-start;
      gap: 10px;
      padding: 0;
      border: none;
      background: transparent;
      text-align: left;
      font-family: inherit;
      cursor: pointer;
      color: var(--mi-text, #0F172A);
      transition: border-color var(--mi-radio-transition), background-color var(--mi-radio-transition), box-shadow var(--mi-radio-transition);
    }

    .mi-item--card {
      flex: 1 1 180px;
      padding: 12px 14px;
      border-radius: var(--mi-radius-md, 8px);
      border: 1.5px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
    }

    .mi-item--card:hover:not(:disabled) {
      border-color: var(--mi-border-strong, #CBD5E1);
      background: var(--mi-surface, #F8FBFF);
    }

    .mi-item--card.mi-item--checked {
      border-color: var(--mi-primary, #7C3AED);
      background: var(--mi-primary-soft, #EDE9FE);
      box-shadow: 0 2px 10px var(--mi-primary-glow, rgba(124, 58, 237, 0.16));
    }

    .mi-item:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
      border-radius: 6px;
    }

    .mi-item:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .mi-dot-outer {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 18px;
      height: 18px;
      margin-top: 1px;
      border-radius: 9999px;
      border: 1.5px solid var(--mi-border-strong, #CBD5E1);
      background: var(--mi-background, #FFFFFF);
      flex-shrink: 0;
      transition: border-color var(--mi-radio-transition);
    }

    .mi-item--checked .mi-dot-outer {
      border-color: var(--mi-primary, #7C3AED);
    }

    .mi-dot-inner {
      width: 9px;
      height: 9px;
      border-radius: 9999px;
      background: var(--mi-primary, #7C3AED);
      transform: scale(0);
      transition: transform var(--mi-radio-transition);
    }

    .mi-item--checked .mi-dot-inner {
      transform: scale(1);
    }

    .mi-text {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .mi-opt-label {
      font-size: 0.875rem;
      font-weight: 500;
      line-height: 1.35;
    }

    .mi-opt-desc {
      font-size: 0.75rem;
      color: var(--mi-text-muted, #64748B);
      line-height: 1.4;
    }

    .mi-hint {
      font-size: 0.75rem;
      color: var(--mi-text-muted, #64748B);
    }

    .mi-error {
      font-size: 0.75rem;
      font-weight: 500;
      color: var(--mi-danger-text, #DC2626);
    }
  `,Rt);l([m({type:Array})],Me.prototype,"options");l([m({type:String})],Me.prototype,"value");l([m({type:String})],Me.prototype,"label");l([m({type:String})],Me.prototype,"hint");l([m({type:String})],Me.prototype,"error");l([m({type:String,reflect:!0})],Me.prototype,"orientation");l([m({type:String,reflect:!0})],Me.prototype,"variant");l([m({type:Boolean,reflect:!0})],Me.prototype,"disabled");l([m({type:Boolean,reflect:!0})],Me.prototype,"sound");function Jr(r="mi-radio-group"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,Me)}var Nt,oe=(Nt=class extends U{constructor(){super(...arguments),this.options=[],this.value="",this.multiple=!1,this.values=[],this.maxTagCount=3,this.selectAll=!1,this.label="",this.placeholder="Select an option...",this.hint="",this.error="",this.size="md",this.searchable=!1,this.clearable=!1,this.disabled=!1,this.sound=!1,this.emptyText="No matching options",this.open=!1,this.query="",this.activeIndex=-1,this.onOutsideClick=e=>{if(!this.open)return;e.composedPath().includes(this)||this.closePanel(!1)}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&document.addEventListener("click",this.onOutsideClick)}disconnectedCallback(){var e,t;typeof document<"u"&&document.removeEventListener("click",this.onOutsideClick),(e=this.cleanupFloating)==null||e.call(this),this.cleanupFloating=void 0,(t=this.releaseOverlay)==null||t.call(this),this.releaseOverlay=void 0,super.disconnectedCallback()}get filteredOptions(){const e=this.query.trim().toLowerCase();return e?this.options.filter(t=>t.label.toLowerCase().includes(e)||t.description&&t.description.toLowerCase().includes(e)||t.badge&&t.badge.toLowerCase().includes(e)):this.options}get selectedOption(){return this.options.find(e=>e.value===this.value)}get selectedOptions(){const e=new Set(this.values??[]);return this.options.filter(t=>e.has(t.value))}toggleOpen(){this.disabled||(this.open?this.closePanel(!0):this.openPanel())}openPanel(){var t;this.open=!0,this.query="",(t=this.releaseOverlay)==null||t.call(this),this.releaseOverlay=ue(()=>this.closePanel(!0));const e=this.multiple?this.options.findIndex(i=>(this.values??[]).includes(i.value)&&!i.disabled):this.options.findIndex(i=>i.value===this.value&&!i.disabled);this.activeIndex=e>=0?e:this.options.findIndex(i=>!i.disabled),this.updateComplete.then(()=>{var s,o,n,d,u;if(!this.open||!this.isConnected)return;const i=(s=this.shadowRoot)==null?void 0:s.querySelector(".mi-trigger"),a=(o=this.shadowRoot)==null?void 0:o.querySelector(".mi-panel");i&&a&&((n=this.cleanupFloating)==null||n.call(this),this.cleanupFloating=yt(i,a,{placement:"bottom-start",offset:6,matchWidth:!0})),this.searchable&&((u=(d=this.shadowRoot)==null?void 0:d.querySelector(".mi-search"))==null||u.focus())})}closePanel(e){var t,i,a,s;this.open=!1,this.query="",(t=this.cleanupFloating)==null||t.call(this),this.cleanupFloating=void 0,(i=this.releaseOverlay)==null||i.call(this),this.releaseOverlay=void 0,this.dispatchEvent(new CustomEvent("mi-blur",{bubbles:!0,composed:!0})),e&&((s=(a=this.shadowRoot)==null?void 0:a.querySelector(".mi-combobox-btn"))==null||s.focus())}emitMulti(e){this.values=e;const t=this.selectedOptions;this.dispatchEvent(new CustomEvent("mi-values-change",{bubbles:!0,composed:!0,detail:{values:e,options:t}})),this.dispatchEvent(new CustomEvent("mi-change",{bubbles:!0,composed:!0,detail:{value:e[0]??"",values:e,option:t[0],options:t}}))}selectOption(e){if(!e.disabled){if(this.sound&&Oe("click"),this.multiple){const t=Array.isArray(this.values)?this.values:[],a=t.includes(e.value)?t.filter(s=>s!==e.value):[...t,e.value];this.emitMulti(a);return}this.value=e.value,this.dispatchEvent(new CustomEvent("mi-change",{bubbles:!0,composed:!0,detail:{value:this.value,option:e}})),this.closePanel(!0)}}removeMultiValue(e,t){e.stopPropagation(),!this.disabled&&this.emitMulti((this.values??[]).filter(i=>i!==t))}toggleSelectAll(){if(this.disabled)return;const e=this.filteredOptions.filter(a=>!a.disabled).map(a=>a.value),t=new Set(this.values??[]);if(e.length>0&&e.every(a=>t.has(a))){const a=(this.values??[]).filter(s=>!e.includes(s));this.emitMulti(a)}else{const a=Array.from(new Set([...this.values??[],...e]));this.emitMulti(a)}}handleClear(e){if(e.stopPropagation(),!this.disabled){if(this.multiple){this.emitMulti([]);return}this.value="",this.dispatchEvent(new CustomEvent("mi-change",{bubbles:!0,composed:!0,detail:{value:"",option:void 0}}))}}handleKeyDown(e){if(this.disabled)return;if(!this.open){["Enter"," ","ArrowDown","ArrowUp"].includes(e.key)&&(e.preventDefault(),this.openPanel());return}const t=this.filteredOptions;if(e.key==="Escape"){e.preventDefault(),this.closePanel(!0);return}if(e.key==="ArrowDown"||e.key==="ArrowUp"){if(e.preventDefault(),t.length===0)return;const i=e.key==="ArrowDown"?1:-1;let a=this.activeIndex;for(let s=0;s<t.length;s++)if(a=(a+i+t.length)%t.length,!t[a].disabled){this.activeIndex=a;break}return}e.key==="Enter"&&this.activeIndex>=0&&t[this.activeIndex]&&(e.preventDefault(),this.selectOption(t[this.activeIndex]))}render(){const e=this.selectedOption,t=this.multiple?this.selectedOptions:[],i=this.multiple?t.length>0:!!e,a=this.filteredOptions,s=!!this.error,o=t.slice(0,Math.max(1,this.maxTagCount)),n=Math.max(0,t.length-o.length),d=a.filter(v=>!v.disabled),u=this.multiple&&d.length>0&&d.every(v=>(this.values??[]).includes(v.value)),h=["mi-trigger",`mi-trigger--${this.size}`,this.open?"mi-trigger--open":"",s?"mi-trigger--error":"",this.disabled?"mi-trigger--disabled":""].filter(Boolean).join(" "),f=this.multiple?t.length>0?t.map(v=>v.label).join(", "):this.placeholder:e?e.label:this.placeholder;return c`
      <div class="mi-field" @keydown=${this.handleKeyDown}>
        ${this.label?c`<span id="mi-select-label" part="label" class="mi-label">${this.label}</span>`:null}

        <div
          part="base"
          class=${h}
          @click=${v=>{const w=v.target;w!=null&&w.closest(".mi-chip-rm, .mi-clear-btn, .mi-combobox-btn")||this.toggleOpen()}}
        >
          <div class="mi-trigger-main">
            ${this.multiple&&o.length>0?c`
                  ${o.map(v=>c`
                      <span class="mi-chip">
                        <span class="mi-chip-label">${v.label}</span>
                        ${this.disabled?null:c`
                              <button
                                type="button"
                                class="mi-chip-rm"
                                aria-label=${`Remove ${v.label}`}
                                @click=${w=>this.removeMultiValue(w,v.value)}
                              >
                                ×
                              </button>
                            `}
                      </span>
                    `)}
                  ${n>0?c`<span class="mi-chip-more">+${n} more</span>`:null}
                `:null}

            <button
              type="button"
              class="mi-combobox-btn"
              role="combobox"
              aria-labelledby=${this.label?"mi-select-label mi-select-value":k}
              aria-label=${this.label?k:f}
              aria-expanded=${this.open?"true":"false"}
              aria-haspopup="listbox"
              aria-controls=${this.open?"mi-select-listbox":k}
              ?disabled=${this.disabled}
              @click=${this.toggleOpen}
            >
              <span
                id="mi-select-value"
                class=${i?"mi-value":"mi-value mi-placeholder"}
                style=${this.multiple&&t.length>0?"position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);":k}
              >
                ${f}
              </span>
            </button>
          </div>

          <span class="mi-trigger-icons">
            ${this.clearable&&i&&!this.disabled?c`
                  <button
                    type="button"
                    class="mi-clear-btn"
                    aria-label="Clear selection"
                    @click=${this.handleClear}
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  </button>
                `:null}
            <svg
              class=${this.open?"mi-chevron mi-chevron--open":"mi-chevron"}
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </div>

        ${this.open?c`
              <div part="panel" class="mi-panel">
                ${this.searchable?c`
                      <div class="mi-search-wrap">
                        <input
                          class="mi-search"
                          type="text"
                          aria-label="Filter options"
                          placeholder="Search..."
                          .value=${this.query}
                          @input=${v=>{this.query=v.target.value,this.activeIndex=this.filteredOptions.findIndex(w=>!w.disabled)}}
                        />
                      </div>
                    `:null}

                ${this.multiple&&this.selectAll&&d.length>0?c`
                      <div class="mi-select-all-row">
                        <span>${t.length} selected</span>
                        <button type="button" class="mi-select-all-btn" @click=${this.toggleSelectAll}>
                          ${u?"Clear all":"Select all"}
                        </button>
                      </div>
                    `:null}

                <div
                  id="mi-select-listbox"
                  class="mi-list"
                  role="listbox"
                  aria-multiselectable=${this.multiple?"true":k}
                  aria-labelledby=${this.label?"mi-select-label":k}
                  aria-label=${this.label?k:this.placeholder||"Options"}
                >
                  ${a.length===0?c`<div class="mi-empty">${this.emptyText}</div>`:a.map((v,w)=>{const C=this.multiple?(this.values??[]).includes(v.value):v.value===this.value,M=w===this.activeIndex,E=["mi-option",C?"mi-option--selected":"",M&&!C?"mi-option--highlighted":""].filter(Boolean).join(" ");return c`
                          <button
                            part="option"
                            type="button"
                            role="option"
                            class=${E}
                            aria-selected=${C?"true":"false"}
                            ?disabled=${v.disabled}
                            @mouseenter=${()=>this.activeIndex=w}
                            @click=${()=>this.selectOption(v)}
                          >
                            ${this.multiple?c`
                                  <span class=${`mi-opt-check ${C?"mi-opt-check--on":""}`} aria-hidden="true">
                                    ${C?c`<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`:null}
                                  </span>
                                `:null}
                            <span class="mi-opt-main">
                              <span class="mi-opt-label">${v.label}</span>
                              ${v.description?c`<span class="mi-opt-desc">${v.description}</span>`:null}
                            </span>
                            <span class="mi-opt-right">
                              ${v.badge?c`<span class="mi-badge">${v.badge}</span>`:null}
                              ${!this.multiple&&C?c`
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                                      <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                  `:null}
                            </span>
                          </button>
                        `})}
                </div>
              </div>
            `:null}

        ${s?c`<span class="mi-error" role="alert">${this.error}</span>`:this.hint?c`<span class="mi-hint">${this.hint}</span>`:null}
      </div>
    `}},Nt.styles=K`
    :host {
      display: block;
      position: relative;
      width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      --mi-select-radius: var(--mi-radius-md, 8px);
      --mi-select-transition: var(--mi-transition-fast, 150ms cubic-bezier(0.2, 0.8, 0.2, 1));
    }

    .mi-field {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .mi-label {
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--mi-text, #0F172A);
    }

    .mi-trigger {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      width: 100%;
      box-sizing: border-box;
      border-radius: var(--mi-select-radius);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-select-bg, var(--mi-background, #FFFFFF));
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      text-align: left;
      transition:
        border-color var(--mi-select-transition),
        box-shadow var(--mi-select-transition);
    }

    .mi-trigger--sm {
      min-height: 32px;
      padding: 2px 8px 2px 10px;
      font-size: 0.8125rem;
    }

    .mi-trigger--md {
      min-height: 40px;
      padding: 4px 10px 4px 12px;
      font-size: 0.875rem;
    }

    .mi-trigger--lg {
      min-height: 48px;
      padding: 6px 12px 6px 14px;
      font-size: 1rem;
    }

    .mi-trigger:hover:not(.mi-trigger--disabled) {
      border-color: var(--mi-border-strong, #CBD5E1);
    }

    .mi-trigger:focus-within,
    .mi-trigger--open {
      border-color: var(--mi-primary, #7C3AED);
      box-shadow: 0 0 0 3px var(--mi-primary-glow, rgba(124, 58, 237, 0.22));
    }

    .mi-trigger--error {
      border-color: var(--mi-danger, #DC2626);
    }

    .mi-trigger--disabled {
      opacity: 0.58;
      background: var(--mi-surface-alt, #F1F5F9);
      cursor: not-allowed;
    }

    .mi-trigger-main {
      flex: 1;
      min-width: 0;
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 5px;
    }

    .mi-combobox-btn {
      flex: 1;
      min-width: 60px;
      display: inline-flex;
      align-items: center;
      border: none;
      background: transparent;
      color: inherit;
      font: inherit;
      text-align: left;
      padding: 4px 0;
      cursor: pointer;
      outline: none;
    }

    .mi-combobox-btn:disabled {
      cursor: not-allowed;
    }

    .mi-chip {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 7px;
      border-radius: 999px;
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #6D28D9);
      font-size: 0.75rem;
      font-weight: 600;
      line-height: 1.3;
      max-width: 160px;
    }

    .mi-chip-label {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .mi-chip-rm {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 16px;
      height: 16px;
      border: none;
      border-radius: 999px;
      background: transparent;
      color: inherit;
      font-size: 0.85rem;
      line-height: 1;
      cursor: pointer;
      padding: 0;
    }

    .mi-chip-rm:hover {
      background: color-mix(in srgb, var(--mi-primary, #7C3AED) 18%, transparent);
    }

    .mi-chip-more {
      display: inline-flex;
      align-items: center;
      padding: 2px 7px;
      border-radius: 999px;
      background: var(--mi-surface-alt, #F1F5F9);
      color: var(--mi-text-secondary, #334155);
      font-size: 0.72rem;
      font-weight: 600;
    }

    .mi-select-all-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 6px 10px;
      border-bottom: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FAFC);
      font-size: 0.75rem;
    }

    .mi-select-all-btn {
      border: none;
      background: transparent;
      color: var(--mi-primary-text, #6D28D9);
      font-family: inherit;
      font-size: 0.75rem;
      font-weight: 600;
      cursor: pointer;
      padding: 2px 4px;
      border-radius: 4px;
    }

    .mi-select-all-btn:hover {
      text-decoration: underline;
    }

    .mi-opt-check {
      width: 16px;
      height: 16px;
      border-radius: 4px;
      border: 1.5px solid var(--mi-border-strong, #CBD5E1);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      color: var(--mi-primary-fg, #FFFFFF);
    }

    .mi-opt-check--on {
      border-color: var(--mi-primary, #7C3AED);
      background: var(--mi-primary, #7C3AED);
    }

    .mi-value {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .mi-placeholder {
      color: var(--mi-text-muted, #64748B);
    }

    .mi-trigger-icons {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      color: var(--mi-text-muted, #64748B);
      flex-shrink: 0;
    }

    .mi-chevron {
      transition: transform var(--mi-select-transition);
    }

    .mi-chevron--open {
      transform: rotate(180deg);
    }

    .mi-clear-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 20px;
      height: 20px;
      border: none;
      border-radius: 4px;
      background: transparent;
      color: inherit;
      cursor: pointer;
    }

    .mi-clear-btn:hover {
      background: var(--mi-surface-alt, #F1F5F9);
      color: var(--mi-text, #0F172A);
    }

    .mi-panel {
      position: fixed;
      top: 0;
      left: 0;
      z-index: var(--mi-z-dropdown, 1100);
      border-radius: var(--mi-radius-lg, 12px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #FFFFFF);
      box-shadow: var(--mi-shadow-lg, 0 12px 32px rgb(15 23 42 / 22%));
      overflow: hidden;
      box-sizing: border-box;
      animation: mi-pop-in 140ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    @keyframes mi-pop-in {
      from {
        opacity: 0;
        transform: translateY(-4px) scale(0.985);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    .mi-search-wrap {
      padding: 8px;
      border-bottom: 1px solid var(--mi-border, #E2E8F0);
    }

    .mi-search {
      width: 100%;
      box-sizing: border-box;
      height: 34px;
      padding: 0 10px;
      border-radius: 6px;
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FBFF);
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.8125rem;
      outline: none;
    }

    .mi-search:focus {
      border-color: var(--mi-primary, #7C3AED);
    }

    .mi-list {
      max-height: 240px;
      overflow-y: auto;
      scrollbar-width: thin;
      scrollbar-color: var(--mi-border-strong, #CBD5E1) transparent;
      padding: 6px;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .mi-option {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      width: 100%;
      padding: 8px 10px;
      border: none;
      border-radius: 8px;
      background: transparent;
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      text-align: left;
      cursor: pointer;
      transition: background-color 120ms ease;
    }

    .mi-option--highlighted {
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-option--selected {
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #6D28D9);
    }

    .mi-option:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    .mi-opt-main {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
    }

    .mi-opt-label {
      font-size: 0.875rem;
      font-weight: 500;
      line-height: 1.3;
    }

    .mi-opt-desc {
      font-size: 0.75rem;
      color: var(--mi-text-muted, #64748B);
      line-height: 1.35;
    }

    .mi-opt-right {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }

    .mi-badge {
      padding: 2px 7px;
      border-radius: 9999px;
      font-size: 0.6875rem;
      font-weight: 600;
      background: var(--mi-surface-alt, #F1F5F9);
      color: var(--mi-text-secondary, #334155);
    }

    .mi-option--selected .mi-badge {
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-primary-text, #6D28D9);
    }

    .mi-empty {
      padding: 18px 12px;
      text-align: center;
      font-size: 0.8125rem;
      color: var(--mi-text-muted, #64748B);
    }

    .mi-hint {
      font-size: 0.75rem;
      color: var(--mi-text-muted, #64748B);
    }

    .mi-error {
      font-size: 0.75rem;
      font-weight: 500;
      color: var(--mi-danger-text, #DC2626);
    }

    @media (pointer: coarse) {
      .mi-chip-rm { width: 24px; height: 24px; }
      .mi-search { font-size: 1rem; }
    }
  `,Nt);l([m({type:Array})],oe.prototype,"options");l([m({type:String})],oe.prototype,"value");l([m({type:Boolean,reflect:!0})],oe.prototype,"multiple");l([m({type:Array})],oe.prototype,"values");l([m({type:Number,attribute:"max-tag-count"})],oe.prototype,"maxTagCount");l([m({type:Boolean,attribute:"select-all"})],oe.prototype,"selectAll");l([m({type:String})],oe.prototype,"label");l([m({type:String})],oe.prototype,"placeholder");l([m({type:String})],oe.prototype,"hint");l([m({type:String})],oe.prototype,"error");l([m({type:String,reflect:!0})],oe.prototype,"size");l([m({type:Boolean,reflect:!0})],oe.prototype,"searchable");l([m({type:Boolean,reflect:!0})],oe.prototype,"clearable");l([m({type:Boolean,reflect:!0})],oe.prototype,"disabled");l([m({type:Boolean,reflect:!0})],oe.prototype,"sound");l([m({type:String,attribute:"empty-text"})],oe.prototype,"emptyText");l([P()],oe.prototype,"open");l([P()],oe.prototype,"query");l([P()],oe.prototype,"activeIndex");function Zr(r="mi-select"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,oe)}var ur=["#0F172A","#1D4ED8","#6D28D9","#0F766E"];function ga(r){return r.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var Vt,re=(Vt=class extends U{constructor(){super(...arguments),this.value="",this.label="Signature",this.placeholder="Sign above the line",this.height=180,this.penColor="#0F172A",this.penWidth=2.5,this.penColors=ur,this.showSwatches=!0,this.showBaseline=!0,this.allowTypeMode=!0,this.showActions=!0,this.approveLabel="Approve",this.disabled=!1,this.readonly=!1,this.mode="draw",this.activePenColor="#0F172A",this.strokes=[],this.typedText="",this.activeStroke=null,this.activePointerId=null,this.logicalWidth=480,this.logicalHeight=180}get clampedHeight(){return Number.isFinite(this.height)?Math.max(100,Math.min(480,Math.round(this.height))):180}get clampedPenWidth(){return Number.isFinite(this.penWidth)?Math.max(1,Math.min(12,this.penWidth)):2.5}get isInteractive(){return!this.disabled&&!this.readonly}connectedCallback(){super.connectedCallback(),this.logicalHeight=this.clampedHeight,this.activePenColor=pt(this.penColor,"#0F172A")}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this.ro)==null||e.disconnect(),this.ro=void 0}firstUpdated(){this.setupCanvas()}willUpdate(e){e.has("penColor")&&(this.activePenColor=pt(this.penColor,"#0F172A")),e.has("allowTypeMode")&&!this.allowTypeMode&&this.mode==="type"&&(this.mode="draw")}updated(e){e.has("value")&&!this.value&&!this.isEmpty()&&(this.strokes=[],this.activeStroke=null,this.typedText="",this.redrawCanvas()),(e.has("height")||e.has("mode"))&&(this.mode==="draw"?this.setupCanvas():this.logicalHeight=this.clampedHeight)}setupCanvas(){var t;if(typeof window>"u"||!this.canvasEl||!this.stageEl)return;const e=()=>{if(!this.canvasEl||!this.stageEl)return;const i=this.stageEl.getBoundingClientRect(),a=Math.max(200,Math.round(i.width||480)),s=this.clampedHeight,o=Math.max(1,Math.min(3,window.devicePixelRatio||1));if(this.logicalWidth>0&&this.logicalHeight>0&&(a!==this.logicalWidth||s!==this.logicalHeight)&&this.strokes.length>0){const n=a/this.logicalWidth,d=s/this.logicalHeight;this.strokes=this.strokes.map(u=>({...u,points:u.points.map(h=>({...h,x:h.x*n,y:h.y*d}))}))}this.logicalWidth=a,this.logicalHeight=s,this.canvasEl.width=Math.round(a*o),this.canvasEl.height=Math.round(s*o),this.redrawCanvas()};e(),(t=this.ro)==null||t.disconnect(),typeof ResizeObserver<"u"&&(this.ro=new ResizeObserver(()=>e()),this.ro.observe(this.stageEl))}drawStrokesOnContext(e,t){e.lineCap="round",e.lineJoin="round";for(const i of t){if(i.points.length===0)continue;if(e.strokeStyle=i.color,e.fillStyle=i.color,e.lineWidth=i.width,i.points.length===1){const s=i.points[0];e.beginPath(),e.arc(s.x,s.y,i.width/2,0,Math.PI*2),e.fill();continue}e.beginPath(),e.moveTo(i.points[0].x,i.points[0].y);for(let s=1;s<i.points.length-1;s++){const o=i.points[s],n=i.points[s+1],d=(o.x+n.x)/2,u=(o.y+n.y)/2;e.quadraticCurveTo(o.x,o.y,d,u)}const a=i.points[i.points.length-1];e.lineTo(a.x,a.y),e.stroke()}}redrawCanvas(){if(!this.canvasEl)return;const e=this.canvasEl.getContext("2d");if(!e)return;const t=this.canvasEl.width/Math.max(1,this.logicalWidth);e.setTransform(t,0,0,t,0,0),e.clearRect(0,0,this.logicalWidth,this.logicalHeight),this.drawStrokesOnContext(e,this.strokes),this.activeStroke&&this.drawStrokesOnContext(e,[this.activeStroke])}getCanvasPoint(e){var s;const t=(s=this.canvasEl)==null?void 0:s.getBoundingClientRect();if(!t)return{x:0,y:0};const i=this.logicalWidth/Math.max(1,t.width),a=this.logicalHeight/Math.max(1,t.height);return{x:Math.max(0,Math.min(this.logicalWidth,(e.clientX-t.left)*i)),y:Math.max(0,Math.min(this.logicalHeight,(e.clientY-t.top)*a)),pressure:e.pressure}}handlePointerDown(e){if(!this.isInteractive||e.button!==0||!this.canvasEl||this.activePointerId!==null)return;e.preventDefault(),this.activePointerId=e.pointerId;try{this.canvasEl.setPointerCapture(e.pointerId)}catch{}const t=this.getCanvasPoint(e);this.activeStroke={color:this.activePenColor,width:this.clampedPenWidth,points:[t]},this.redrawCanvas()}handlePointerMove(e){if(!this.activeStroke||e.pointerId!==this.activePointerId)return;e.preventDefault();const t=this.getCanvasPoint(e),i=this.activeStroke.points[this.activeStroke.points.length-1],a=t.x-i.x,s=t.y-i.y;a*a+s*s>=2.25&&(this.activeStroke.points.push(t),this.redrawCanvas())}finishStroke(e){if(!this.activeStroke||e.pointerId!==this.activePointerId)return;const t=this.activeStroke;if(this.activeStroke=null,this.activePointerId=null,this.canvasEl)try{this.canvasEl.hasPointerCapture(e.pointerId)&&this.canvasEl.releasePointerCapture(e.pointerId)}catch{}this.strokes=[...this.strokes,t],this.redrawCanvas(),this.emitChange()}handleCardKeyDown(e){!this.isInteractive||this.mode!=="draw"||(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="z"&&!e.shiftKey&&(e.preventDefault(),this.undo())}handleTypedInput(e){this.isInteractive&&(this.typedText=e.target.value,this.emitChange())}switchMode(e){!this.isInteractive||e===this.mode||(this.mode=e,this.emitChange())}selectColor(e){this.isInteractive&&(this.activePenColor=pt(e,"#0F172A"),this.mode==="type"&&this.typedText.trim()&&this.emitChange())}isEmpty(){return this.mode==="type"?this.typedText.trim().length===0:this.strokes.length===0}getStrokes(){return this.strokes.map(e=>({color:e.color,width:e.width,points:e.points.map(t=>({...t}))}))}undo(){!this.isInteractive||this.mode!=="draw"||this.strokes.length===0||(this.strokes=this.strokes.slice(0,-1),this.redrawCanvas(),this.emitChange())}clear(){this.isInteractive&&(this.strokes=[],this.activeStroke=null,this.typedText="",this.value="",this.redrawCanvas(),this.dispatchEvent(new CustomEvent("mi-clear",{detail:{},bubbles:!0,composed:!0})),this.emitChange())}toSvgString(){const e=Math.max(200,Math.round(this.logicalWidth)),t=this.clampedHeight;if(this.mode==="type"){const a=this.typedText.trim();if(!a)return"";const s=ga(this.activePenColor);return`<svg xmlns="http://www.w3.org/2000/svg" width="${e}" height="${t}" viewBox="0 0 ${e} ${t}"><text x="${Math.round(e/2)}" y="${Math.round(t*.62)}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="38" fill="${s}">${ga(a)}</text></svg>`}if(this.strokes.length===0)return"";const i=this.strokes.map(a=>{const s=ga(a.color);if(a.points.length===1){const d=a.points[0];return`<circle cx="${d.x.toFixed(1)}" cy="${d.y.toFixed(1)}" r="${(a.width/2).toFixed(1)}" fill="${s}"/>`}let o=`M ${a.points[0].x.toFixed(1)} ${a.points[0].y.toFixed(1)}`;for(let d=1;d<a.points.length-1;d++){const u=a.points[d],h=a.points[d+1],f=((u.x+h.x)/2).toFixed(1),v=((u.y+h.y)/2).toFixed(1);o+=` Q ${u.x.toFixed(1)} ${u.y.toFixed(1)} ${f} ${v}`}const n=a.points[a.points.length-1];return o+=` L ${n.x.toFixed(1)} ${n.y.toFixed(1)}`,`<path d="${o}" fill="none" stroke="${s}" stroke-width="${a.width}" stroke-linecap="round" stroke-linejoin="round"/>`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" width="${e}" height="${t}" viewBox="0 0 ${e} ${t}">${i}</svg>`}toDataUrl(e="image/png",t){if(typeof document>"u"||this.isEmpty())return"";const i=typeof window<"u"?Math.max(1,Math.min(2,window.devicePixelRatio||1)):2,a=Math.max(200,Math.round(this.logicalWidth)),s=this.clampedHeight,o=document.createElement("canvas");o.width=Math.round(a*i),o.height=Math.round(s*i);const n=o.getContext("2d");if(!n)return"";n.setTransform(i,0,0,i,0,0),(t||e==="image/jpeg")&&(n.fillStyle=t||"#FFFFFF",n.fillRect(0,0,a,s)),this.mode==="type"?(n.fillStyle=this.activePenColor,n.font='italic 38px Georgia, "Times New Roman", serif',n.textAlign="center",n.textBaseline="middle",n.fillText(this.typedText.trim(),a/2,s*.55,Math.max(80,a-24))):this.drawStrokesOnContext(n,this.strokes);try{return o.toDataURL(e)}catch{return""}}emitChange(){const e=this.isEmpty(),t=e?"":this.toDataUrl("image/png"),i=e?"":this.toSvgString();this.value=t,this.dispatchEvent(new CustomEvent("mi-change",{detail:{empty:e,mode:this.mode,dataUrl:t,svg:i,strokeCount:this.strokes.length,typedText:this.typedText.trim()},bubbles:!0,composed:!0}))}handleApprove(){if(!this.isInteractive||this.isEmpty())return;const e=this.toDataUrl("image/png"),t=this.toSvgString();this.value=e,this.dispatchEvent(new CustomEvent("mi-approve",{detail:{mode:this.mode,dataUrl:e,svg:t,typedText:this.typedText.trim()},bubbles:!0,composed:!0}))}render(){const t=(Array.isArray(this.penColors)&&this.penColors.length>0?this.penColors:ur).map(s=>pt(s,"#0F172A")),i=this.isEmpty(),a=this.clampedHeight;return c`
      <div part="base" class="mi-sig-card" @keydown=${this.handleCardKeyDown}>
        <div part="header" class="mi-sig-header">
          <span class="mi-sig-label">${this.label}</span>
          <div class="mi-sig-tools">
            ${this.showSwatches?c`
                  <div class="mi-swatches" role="group" aria-label="Ink color">
                    ${t.map(s=>c`
                        <button
                          type="button"
                          class="mi-swatch"
                          aria-label="Ink color ${s}"
                          aria-pressed=${String(this.activePenColor.toLowerCase()===s.toLowerCase())}
                          ?disabled=${!this.isInteractive}
                          @click=${()=>this.selectColor(s)}
                        >
                          <span class="mi-swatch-dot" style="background:${s}"></span>
                        </button>
                      `)}
                  </div>
                `:k}
            ${this.allowTypeMode?c`
                  <div class="mi-mode-group" role="group" aria-label="Signature input mode">
                    <button
                      type="button"
                      class="mi-mode-btn"
                      aria-pressed=${String(this.mode==="draw")}
                      ?disabled=${!this.isInteractive}
                      @click=${()=>this.switchMode("draw")}
                    >
                      Draw
                    </button>
                    <button
                      type="button"
                      class="mi-mode-btn"
                      aria-pressed=${String(this.mode==="type")}
                      ?disabled=${!this.isInteractive}
                      @click=${()=>this.switchMode("type")}
                    >
                      Type
                    </button>
                  </div>
                `:k}
          </div>
        </div>

        ${this.mode==="draw"?c`
              <div part="stage" class="mi-stage" style="height:${a}px">
                <canvas
                  part="canvas"
                  class="mi-canvas"
                  tabindex=${this.isInteractive?"0":"-1"}
                  role="img"
                  aria-label="${this.label} drawing area${i?", empty":`, ${this.strokes.length} strokes`}"
                  @pointerdown=${this.handlePointerDown}
                  @pointermove=${this.handlePointerMove}
                  @pointerup=${this.finishStroke}
                  @pointercancel=${this.finishStroke}
                ></canvas>
                ${this.showBaseline?c`
                      <div class="mi-baseline" aria-hidden="true">
                        <span class="mi-baseline-x">X</span>
                        <span class="mi-baseline-line"></span>
                      </div>
                    `:k}
                ${i&&this.placeholder?c`<div class="mi-placeholder" aria-hidden="true">${this.placeholder}</div>`:k}
              </div>
            `:c`
              <div part="stage" class="mi-type-stage" style="min-height:${a}px">
                <input
                  type="text"
                  class="mi-type-input"
                  aria-label="Type your full name as signature"
                  placeholder="Type your full name..."
                  .value=${this.typedText}
                  ?disabled=${this.disabled}
                  ?readonly=${this.readonly}
                  @input=${this.handleTypedInput}
                />
                <div class="mi-type-preview" style="color:${this.activePenColor}">
                  ${this.typedText.trim()||"Your signature preview"}
                </div>
              </div>
            `}

        ${this.showActions?c`
              <div part="footer" class="mi-footer">
                <span class="mi-hint">
                  ${this.mode==="draw"?"Draw with mouse, touch, or stylus · Ctrl+Z to undo":"Accessible typed signature"}
                </span>
                <div class="mi-actions">
                  ${this.mode==="draw"?c`
                        <button
                          type="button"
                          class="mi-action-btn"
                          ?disabled=${!this.isInteractive||this.strokes.length===0}
                          @click=${()=>this.undo()}
                        >
                          Undo
                        </button>
                      `:k}
                  <button
                    type="button"
                    class="mi-action-btn"
                    ?disabled=${!this.isInteractive||i}
                    @click=${()=>this.clear()}
                  >
                    Clear
                  </button>
                  <button
                    type="button"
                    class="mi-action-btn mi-action-btn--primary"
                    ?disabled=${!this.isInteractive||i}
                    @click=${this.handleApprove}
                  >
                    ${this.approveLabel}
                  </button>
                </div>
              </div>
            `:k}
      </div>
    `}},Vt.styles=K`
    :host {
      display: block;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0f172a);
      max-width: 100%;
      min-width: 0;
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    .mi-sig-card {
      border: 1px solid var(--mi-border, #e2e8f0);
      border-radius: var(--mi-radius-lg, 14px);
      background: var(--mi-surface, #ffffff);
      overflow: hidden;
      box-shadow: var(--mi-shadow-sm, 0 2px 8px rgb(15 23 42 / 5%));
    }

    .mi-sig-header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 14px;
      border-bottom: 1px solid var(--mi-border, #e2e8f0);
      background: var(--mi-surface-alt, #f8fafc);
    }

    .mi-sig-label {
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--mi-text, #0f172a);
    }

    .mi-sig-tools {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
    }

    .mi-mode-group {
      display: inline-flex;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid var(--mi-border, #e2e8f0);
      background: var(--mi-surface, #ffffff);
      padding: 2px;
      gap: 2px;
    }

    .mi-mode-btn {
      appearance: none;
      border: none;
      background: transparent;
      color: var(--mi-text-muted, #475569);
      font-family: inherit;
      font-size: 0.76rem;
      font-weight: 600;
      padding: 4px 10px;
      border-radius: 6px;
      cursor: pointer;
    }

    .mi-mode-btn[aria-pressed='true'] {
      background: var(--mi-primary, #7c3aed);
      color: var(--mi-primary-fg, #ffffff);
    }

    .mi-mode-btn:focus-visible,
    .mi-swatch:focus-visible,
    .mi-action-btn:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #a78bfa);
      outline-offset: 2px;
    }

    .mi-swatches {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    .mi-swatch {
      appearance: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      border-radius: 999px;
      border: none;
      background: transparent;
      cursor: pointer;
      padding: 0;
      transition: transform 120ms ease;
    }

    .mi-swatch-dot {
      display: block;
      width: 20px;
      height: 20px;
      border-radius: 999px;
      border: 2px solid var(--mi-surface, #ffffff);
      box-shadow: 0 0 0 1px var(--mi-border-strong, #cbd5e1);
    }

    .mi-swatch:hover {
      transform: scale(1.08);
    }

    .mi-swatch[aria-pressed='true'] .mi-swatch-dot {
      box-shadow: 0 0 0 2px var(--mi-primary, #7c3aed);
    }

    .mi-stage {
      position: relative;
      width: 100%;
      background: var(--mi-sig-bg, #ffffff);
      border-bottom: 1px solid var(--mi-border, #e2e8f0);
    }

    .mi-canvas {
      display: block;
      width: 100%;
      height: 100%;
      touch-action: none;
      cursor: crosshair;
      user-select: none;
    }

    :host([disabled]) .mi-canvas,
    :host([readonly]) .mi-canvas {
      cursor: not-allowed;
      opacity: 0.7;
    }

    .mi-baseline {
      position: absolute;
      left: 20px;
      right: 20px;
      bottom: 26px;
      display: flex;
      align-items: flex-end;
      gap: 8px;
      pointer-events: none;
      user-select: none;
      color: #64748b;
    }

    .mi-baseline-x {
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 0.95rem;
      font-weight: 700;
      line-height: 1;
      opacity: 0.7;
    }

    .mi-baseline-line {
      flex: 1;
      border-bottom: 1.5px dashed #cbd5e1;
      margin-bottom: 3px;
    }

    .mi-placeholder {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.85rem;
      color: #64748b;
      pointer-events: none;
      user-select: none;
    }

    .mi-type-stage {
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 12px;
      padding: 18px 20px;
      background: var(--mi-sig-bg, #ffffff);
      color: #0f172a;
      border-bottom: 1px solid var(--mi-border, #e2e8f0);
    }

    .mi-type-input {
      width: 100%;
      min-height: 44px;
      padding: 10px 12px;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid #cbd5e1;
      background: #ffffff;
      color: #0f172a;
      font-family: inherit;
      font-size: 16px;
    }

    .mi-type-input:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #a78bfa);
      outline-offset: 1px;
    }

    .mi-type-preview {
      min-height: 68px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'Brush Script MT', 'Segoe Script', 'Snell Roundhand', Georgia, cursive;
      font-style: italic;
      font-size: clamp(1.75rem, 4vw, 2.35rem);
      line-height: 1.2;
      border-bottom: 1.5px dashed #cbd5e1;
      padding: 6px 8px;
      text-align: center;
      word-break: break-word;
    }

    .mi-footer {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 10px 14px;
      background: var(--mi-surface, #ffffff);
    }

    .mi-hint {
      font-size: 0.75rem;
      color: var(--mi-text-muted, #475569);
    }

    .mi-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }

    .mi-action-btn {
      appearance: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      height: 34px;
      padding: 0 12px;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid var(--mi-border, #e2e8f0);
      background: var(--mi-surface, #ffffff);
      color: var(--mi-text, #0f172a);
      font-family: inherit;
      font-size: 0.8rem;
      font-weight: 500;
      cursor: pointer;
      transition: background 150ms ease, border-color 150ms ease, color 150ms ease;
    }

    .mi-action-btn:hover:not(:disabled) {
      border-color: var(--mi-primary, #7c3aed);
      color: var(--mi-primary-text, #6d28d9);
    }

    .mi-action-btn:disabled {
      opacity: 0.48;
      cursor: not-allowed;
    }

    .mi-action-btn--primary {
      background: var(--mi-primary, #7c3aed);
      border-color: var(--mi-primary, #7c3aed);
      color: var(--mi-primary-fg, #ffffff);
    }

    .mi-action-btn--primary:hover:not(:disabled) {
      background: var(--mi-primary-hover, #6d28d9);
      border-color: var(--mi-primary-hover, #6d28d9);
      color: var(--mi-primary-fg, #ffffff);
    }

    @media (pointer: coarse) {
      .mi-mode-btn,
      .mi-action-btn {
        min-height: 44px;
      }

      .mi-swatch {
        width: 44px;
        height: 44px;
      }

      .mi-swatch-dot {
        width: 24px;
        height: 24px;
      }
    }
  `,Vt);l([m({type:String})],re.prototype,"value");l([m({type:String})],re.prototype,"label");l([m({type:String})],re.prototype,"placeholder");l([m({type:Number})],re.prototype,"height");l([m({type:String,attribute:"pen-color"})],re.prototype,"penColor");l([m({type:Number,attribute:"pen-width"})],re.prototype,"penWidth");l([m({attribute:!1})],re.prototype,"penColors");l([m({type:Boolean,attribute:"show-swatches"})],re.prototype,"showSwatches");l([m({type:Boolean,attribute:"show-baseline"})],re.prototype,"showBaseline");l([m({type:Boolean,attribute:"allow-type-mode"})],re.prototype,"allowTypeMode");l([m({type:Boolean,attribute:"show-actions"})],re.prototype,"showActions");l([m({type:String,attribute:"approve-label"})],re.prototype,"approveLabel");l([m({type:Boolean,reflect:!0})],re.prototype,"disabled");l([m({type:Boolean,reflect:!0})],re.prototype,"readonly");l([P()],re.prototype,"mode");l([P()],re.prototype,"activePenColor");l([P()],re.prototype,"strokes");l([P()],re.prototype,"typedText");l([Tr(".mi-canvas")],re.prototype,"canvasEl");l([Tr(".mi-stage")],re.prototype,"stageEl");function es(){typeof window<"u"&&typeof customElements<"u"&&!customElements.get("mi-signature-pad")&&customElements.define("mi-signature-pad",re)}var Ut,Ge=(Ut=class extends U{constructor(){super(...arguments),this.preset="custom",this.shape="text",this.width="100%",this.height="",this.lines=1,this.rows=3,this.animated=!0}bone(e,t,i,a=""){const s=`mi-bone mi-bone--${e} ${this.animated?"mi-bone--animated":""} ${a}`.trim();return c`<div part="base" class=${s} style=${`width: ${t}; height: ${i};`}></div>`}render(){if(this.preset==="card")return c`
        <div class="mi-card-preset" aria-busy="true" aria-label="Loading card">
          ${this.bone("rect","100%","120px")}
          <div class="mi-row">
            ${this.bone("circle","38px","38px")}
            <div class="mi-col">
              ${this.bone("text","55%","14px")}
              ${this.bone("text","35%","11px")}
            </div>
          </div>
          ${this.bone("text","100%","12px")}
          ${this.bone("text","76%","12px")}
        </div>
      `;if(this.preset==="list")return c`
        <div class="mi-stack" aria-busy="true" aria-label="Loading list">
          ${Array.from({length:Math.max(1,this.rows)}).map(()=>c`
              <div class="mi-row">
                ${this.bone("circle","40px","40px")}
                <div class="mi-col">
                  ${this.bone("text","52%","14px")}
                  ${this.bone("text","84%","11px")}
                </div>
                ${this.bone("pill","58px","22px")}
              </div>
            `)}
        </div>
      `;if(this.preset==="table")return c`
        <div class="mi-table-preset" aria-busy="true" aria-label="Loading table">
          <div class="mi-table-row">
            ${this.bone("text","60%","12px")}
            ${this.bone("text","55%","12px")}
            ${this.bone("text","50%","12px","mi-hide-sm")}
            ${this.bone("text","45%","12px","mi-hide-sm")}
          </div>
          ${Array.from({length:Math.max(1,this.rows)}).map(()=>c`
              <div class="mi-table-row">
                ${this.bone("text","82%","14px")}
                ${this.bone("pill","72px","22px")}
                ${this.bone("text","70%","13px","mi-hide-sm")}
                ${this.bone("text","52%","13px","mi-hide-sm")}
              </div>
            `)}
        </div>
      `;if(this.preset==="profile")return c`
        <div class="mi-card-preset" aria-busy="true" aria-label="Loading profile">
          <div class="mi-row">
            ${this.bone("circle","56px","56px")}
            <div class="mi-col">
              ${this.bone("text","45%","18px")}
              ${this.bone("text","70%","12px")}
            </div>
          </div>
          <div class="mi-row">
            ${this.bone("pill","84px","26px")}
            ${this.bone("pill","96px","26px")}
            ${this.bone("pill","74px","26px")}
          </div>
        </div>
      `;if(this.preset==="mobile-feed")return c`
        <div class="mi-card-preset" aria-busy="true" aria-label="Loading mobile feed">
          <div class="mi-row">
            ${this.bone("circle","36px","36px")}
            <div class="mi-col">
              ${this.bone("text","48%","13px")}
              ${this.bone("text","30%","10px")}
            </div>
            ${this.bone("pill","44px","20px")}
          </div>
          ${this.bone("rect","100%","168px")}
          <div class="mi-row">
            ${this.bone("pill","56px","24px")}
            ${this.bone("pill","56px","24px")}
            ${this.bone("pill","56px","24px")}
          </div>
          ${this.bone("text","92%","12px")}
          ${this.bone("text","64%","12px")}
        </div>
      `;if(this.preset==="mobile-chat")return c`
        <div class="mi-card-preset" aria-busy="true" aria-label="Loading mobile chat">
          <div class="mi-chat-row">
            ${this.bone("circle","30px","30px")}
            ${this.bone("rect","66%","42px")}
          </div>
          <div class="mi-chat-row mi-chat-row--right">
            ${this.bone("circle","30px","30px")}
            ${this.bone("rect","54%","36px")}
          </div>
          <div class="mi-chat-row">
            ${this.bone("circle","30px","30px")}
            ${this.bone("rect","74%","54px")}
          </div>
        </div>
      `;if(this.preset==="dashboard-kpi")return c`
        <div class="mi-kpi-grid" aria-busy="true" aria-label="Loading KPI cards">
          ${[0,1,2].map(()=>c`
              <div class="mi-card-preset">
                <div class="mi-row">
                  ${this.bone("text","52%","12px")}
                  ${this.bone("pill","44px","20px")}
                </div>
                ${this.bone("text","64%","28px")}
                ${this.bone("text","82%","11px")}
              </div>
            `)}
        </div>
      `;if(this.preset==="chart"){const a=["42%","74%","58%","94%","66%","82%","50%"];return c`
        <div class="mi-card-preset" aria-busy="true" aria-label="Loading chart">
          <div class="mi-row">
            <div class="mi-col">
              ${this.bone("text","38%","15px")}
              ${this.bone("text","24%","11px")}
            </div>
            ${this.bone("pill","72px","24px")}
          </div>
          <div class="mi-chart-bars">
            ${a.map(s=>this.bone("rect","100%",s))}
          </div>
        </div>
      `}if(this.preset==="kanban")return c`
        <div class="mi-kanban-grid" aria-busy="true" aria-label="Loading kanban board">
          ${[0,1,2].map(()=>c`
              <div class="mi-card-preset">
                ${this.bone("text","55%","14px")}
                ${this.bone("rect","100%","62px")}
                ${this.bone("rect","100%","54px")}
              </div>
            `)}
        </div>
      `;const e=this.shape==="text"?Math.max(1,this.lines):1,t=this.height||(this.shape==="circle"?"40px":this.shape==="rect"?"96px":this.shape==="pill"?"28px":"14px"),i=this.shape==="circle"&&this.width==="100%"?t:this.width;return c`
      <div class="mi-stack" aria-busy="true" aria-label="Loading placeholder">
        ${Array.from({length:e}).map((a,s)=>{const o=e>1&&s===e-1?"68%":i;return this.bone(this.shape,o,t)})}
      </div>
    `}},Ut.styles=K`
    :host {
      display: block;
      width: 100%;
      container-type: inline-size;
    }

    .mi-stack {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .mi-bone {
      position: relative;
      overflow: hidden;
      background: var(--mi-surface-alt, #E2E8F0);
      flex-shrink: 0;
    }

    .mi-bone--text { height: 14px; border-radius: 6px; }
    .mi-bone--rect { border-radius: var(--mi-radius-md, 8px); }
    .mi-bone--pill { border-radius: 9999px; }
    .mi-bone--circle { border-radius: 9999px; }

    .mi-bone--animated::after {
      content: '';
      position: absolute;
      inset: 0;
      transform: translateX(-100%);
      background: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.28) 50%, transparent 100%);
      animation: mi-shimmer 1.4s infinite;
    }

    /* Responsive Presets */
    .mi-card-preset {
      display: flex;
      flex-direction: column;
      gap: 14px;
      padding: 16px;
      border-radius: var(--mi-radius-lg, 12px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FBFF);
    }

    .mi-row {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .mi-col {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .mi-table-preset {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding: 14px;
      border-radius: var(--mi-radius-lg, 12px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FBFF);
    }

    .mi-table-row {
      display: grid;
      grid-template-columns: 2fr 1.2fr 1fr 0.8fr;
      gap: 12px;
      align-items: center;
      padding: 8px 0;
      border-bottom: 1px solid var(--mi-border, #E2E8F0);
    }

    .mi-table-row:last-child {
      border-bottom: none;
    }

    .mi-kpi-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 12px;
    }

    .mi-kanban-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 12px;
    }

    .mi-chart-bars {
      display: flex;
      align-items: flex-end;
      gap: 10px;
      height: 132px;
      padding-top: 8px;
    }

    .mi-chat-row {
      display: flex;
      align-items: flex-end;
      gap: 10px;
    }

    .mi-chat-row--right {
      flex-direction: row-reverse;
    }

    /* Auto-adapt table, KPI & kanban skeletons cleanly on narrow mobile viewports */
    @container (max-width: 520px) {
      .mi-kpi-grid,
      .mi-kanban-grid {
        grid-template-columns: 1fr;
      }
    }

    @container (max-width: 440px) {
      .mi-table-row {
        grid-template-columns: 1.6fr 1fr;
      }
      .mi-hide-sm {
        display: none;
      }
    }

    @keyframes mi-shimmer {
      100% { transform: translateX(100%); }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-bone--animated::after { animation: none; }
    }
  `,Ut);l([m({type:String,reflect:!0})],Ge.prototype,"preset");l([m({type:String,reflect:!0})],Ge.prototype,"shape");l([m({type:String})],Ge.prototype,"width");l([m({type:String})],Ge.prototype,"height");l([m({type:Number})],Ge.prototype,"lines");l([m({type:Number})],Ge.prototype,"rows");l([m({type:Boolean})],Ge.prototype,"animated");function ts(r="mi-skeleton"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,Ge)}var Ht,Se=(Ht=class extends U{constructor(){super(...arguments),this.value=50,this.min=0,this.max=100,this.step=1,this.label="",this.unit="",this.showValue=!0,this.showBounds=!0,this.disabled=!1}onInput(e){const t=Number(e.target.value);this.value=t,this.dispatchEvent(new CustomEvent("mi-input",{bubbles:!0,composed:!0,detail:{value:t}})),this.dispatchEvent(new CustomEvent("mi-change",{bubbles:!0,composed:!0,detail:{value:t}}))}render(){const e=this.max>this.min?(this.value-this.min)/(this.max-this.min)*100:0,t=Math.max(0,Math.min(100,e)),i=`linear-gradient(90deg, var(--mi-primary, #7C3AED) ${t}%, var(--mi-border, #E2E8F0) ${t}%)`;return c`
      <div part="base">
        ${this.label||this.showValue?c`
              <div class="mi-head">
                <span class="mi-label">${this.label}</span>
                ${this.showValue?c`<span class="mi-val-pill">${this.value}${this.unit}</span>`:null}
              </div>
            `:null}
        <div class="mi-track-wrap">
          <input
            part="input"
            type="range"
            min=${this.min}
            max=${this.max}
            step=${this.step}
            .value=${String(this.value)}
            ?disabled=${this.disabled}
            aria-label=${this.label||"Range slider"}
            style=${`background: ${i};`}
            @input=${this.onInput}
          />
        </div>
        ${this.showBounds?c`
              <div class="mi-scale">
                <span>${this.min}${this.unit}</span>
                <span>${this.max}${this.unit}</span>
              </div>
            `:null}
      </div>
    `}},Ht.styles=K`
    :host {
      display: block;
      width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
    }

    .mi-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 8px;
      font-size: 0.8125rem;
    }

    .mi-label {
      font-weight: 600;
    }

    .mi-val-pill {
      padding: 2px 8px;
      border-radius: 999px;
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.75rem;
      font-weight: 600;
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, var(--mi-primary, #6D28D9));
    }

    .mi-track-wrap {
      position: relative;
      display: flex;
      align-items: center;
      height: 24px;
    }

    input[type='range'] {
      -webkit-appearance: none;
      appearance: none;
      width: 100%;
      height: 6px;
      border-radius: 999px;
      outline: none;
      cursor: pointer;
    }

    input[type='range']::-webkit-slider-thumb {
      -webkit-appearance: none;
      width: 18px;
      height: 18px;
      border-radius: 999px;
      background: var(--mi-primary, #7C3AED);
      border: 2.5px solid var(--mi-background, #FFFFFF);
      box-shadow: 0 2px 8px var(--mi-primary-glow, rgba(124, 58, 237, 0.35));
      cursor: pointer;
      transition: transform 140ms ease;
    }

    input[type='range']::-webkit-slider-thumb:hover {
      transform: scale(1.14);
    }

    input[type='range']::-moz-range-thumb {
      width: 18px;
      height: 18px;
      border-radius: 999px;
      background: var(--mi-primary, #7C3AED);
      border: 2.5px solid var(--mi-background, #FFFFFF);
      box-shadow: 0 2px 8px var(--mi-primary-glow, rgba(124, 58, 237, 0.35));
      cursor: pointer;
    }

    input[type='range']:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .mi-scale {
      display: flex;
      justify-content: space-between;
      margin-top: 4px;
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.7rem;
      color: var(--mi-text-muted, #64748B);
    }
  `,Ht);l([m({type:Number})],Se.prototype,"value");l([m({type:Number})],Se.prototype,"min");l([m({type:Number})],Se.prototype,"max");l([m({type:Number})],Se.prototype,"step");l([m({type:String})],Se.prototype,"label");l([m({type:String})],Se.prototype,"unit");l([m({type:Boolean,attribute:"show-value"})],Se.prototype,"showValue");l([m({type:Boolean,attribute:"show-bounds"})],Se.prototype,"showBounds");l([m({type:Boolean})],Se.prototype,"disabled");function is(r="mi-slider"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,Se)}var jt,$i=(jt=class extends U{constructor(){super(...arguments),this.type="ring",this.size="md",this.variant="primary",this.label=""}renderGraphic(){switch(this.type){case"orbit":return c`
          <span class="mi-orbit">
            <span class="mi-orbit__outer"></span>
            <span class="mi-orbit__inner"></span>
          </span>
        `;case"dots":return c`<span class="mi-dots"><span></span><span></span><span></span></span>`;case"bars":return c`<span class="mi-bars"><span></span><span></span><span></span><span></span></span>`;case"pulse":return c`<span class="mi-pulse"><span></span><span></span></span>`;case"cube":return c`<span class="mi-cube"><span></span><span></span><span></span><span></span></span>`;case"wave":return c`<span class="mi-wave"><span></span><span></span><span></span><span></span><span></span></span>`;case"dna":return c`<span class="mi-dna"><span></span><span></span><span></span><span></span></span>`;default:return c`
          <svg class="mi-ring" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity="0.2" stroke-width="2.8" />
            <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" />
          </svg>
        `}}render(){return c`
      <span
        part="base"
        role="status"
        aria-label=${this.label||"Loading"}
        class=${`mi-wrap mi-wrap--${this.size} mi-wrap--${this.variant}`}
      >
        ${this.renderGraphic()}
      </span>
      ${this.label?c`<span part="label" class="mi-label">${this.label}</span>`:null}
    `}},jt.styles=K`
    :host {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    .mi-wrap {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .mi-wrap--primary { color: var(--mi-primary, #7C3AED); }
    .mi-wrap--accent { color: var(--mi-accent, #38BDF8); }
    .mi-wrap--current { color: currentColor; }

    .mi-wrap--xs { --mi-sp-size: 16px; }
    .mi-wrap--sm { --mi-sp-size: 20px; }
    .mi-wrap--md { --mi-sp-size: 28px; }
    .mi-wrap--lg { --mi-sp-size: 40px; }
    .mi-wrap--xl { --mi-sp-size: 54px; }

    /* 1. Ring */
    .mi-ring {
      width: var(--mi-sp-size);
      height: var(--mi-sp-size);
      animation: mi-spin 0.78s linear infinite;
    }

    /* 2. Dual Orbital Rings (Signature Mimas) */
    .mi-orbit {
      position: relative;
      width: var(--mi-sp-size);
      height: var(--mi-sp-size);
    }
    .mi-orbit__outer,
    .mi-orbit__inner {
      position: absolute;
      inset: 0;
      border-radius: 9999px;
      border: 2.5px solid transparent;
    }
    .mi-orbit__outer {
      border-top-color: currentColor;
      border-right-color: currentColor;
      animation: mi-spin 0.9s linear infinite;
    }
    .mi-orbit__inner {
      inset: 22%;
      border-bottom-color: var(--mi-accent, #38BDF8);
      border-left-color: var(--mi-accent, #38BDF8);
      animation: mi-spin-reverse 0.7s linear infinite;
    }

    /* 3. Bouncing Dots */
    .mi-dots {
      display: inline-flex;
      align-items: center;
      gap: calc(var(--mi-sp-size) * 0.18);
      height: var(--mi-sp-size);
    }
    .mi-dots span {
      width: calc(var(--mi-sp-size) * 0.28);
      height: calc(var(--mi-sp-size) * 0.28);
      border-radius: 9999px;
      background: currentColor;
      animation: mi-bounce 1s ease-in-out infinite;
    }
    .mi-dots span:nth-child(2) { animation-delay: 0.16s; }
    .mi-dots span:nth-child(3) { animation-delay: 0.32s; }

    /* 4. Equalizer Bars */
    .mi-bars {
      display: inline-flex;
      align-items: center;
      gap: calc(var(--mi-sp-size) * 0.12);
      height: var(--mi-sp-size);
    }
    .mi-bars span {
      width: calc(var(--mi-sp-size) * 0.14);
      height: 55%;
      border-radius: 9999px;
      background: currentColor;
      animation: mi-bar-wave 0.95s ease-in-out infinite;
    }
    .mi-bars span:nth-child(2) { animation-delay: 0.12s; }
    .mi-bars span:nth-child(3) { animation-delay: 0.24s; }
    .mi-bars span:nth-child(4) { animation-delay: 0.36s; }

    /* 5. Sonar Pulse */
    .mi-pulse {
      position: relative;
      width: var(--mi-sp-size);
      height: var(--mi-sp-size);
    }
    .mi-pulse span {
      position: absolute;
      inset: 0;
      border-radius: 9999px;
      border: 2.5px solid currentColor;
      animation: mi-sonar 1.25s cubic-bezier(0, 0.2, 0.8, 1) infinite;
    }
    .mi-pulse span:nth-child(2) {
      animation-delay: -0.62s;
    }

    /* 6. Orbiting 2x2 Cube Grid */
    .mi-cube {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: calc(var(--mi-sp-size) * 0.12);
      width: var(--mi-sp-size);
      height: var(--mi-sp-size);
    }
    .mi-cube span {
      border-radius: 3px;
      background: currentColor;
      animation: mi-cube-fade 1.1s ease-in-out infinite;
    }
    .mi-cube span:nth-child(2) { animation-delay: 0.15s; }
    .mi-cube span:nth-child(4) { animation-delay: 0.3s; }
    .mi-cube span:nth-child(3) { animation-delay: 0.45s; }

    /* 7. Fluid Ripple Wave */
    .mi-wave {
      display: inline-flex;
      align-items: flex-end;
      gap: calc(var(--mi-sp-size) * 0.1);
      height: var(--mi-sp-size);
    }
    .mi-wave span {
      width: calc(var(--mi-sp-size) * 0.13);
      height: 100%;
      border-radius: 9999px;
      background: linear-gradient(180deg, var(--mi-accent, #38BDF8), currentColor);
      transform-origin: bottom;
      animation: mi-wave-scale 1s ease-in-out infinite;
    }
    .mi-wave span:nth-child(2) { animation-delay: 0.12s; }
    .mi-wave span:nth-child(3) { animation-delay: 0.24s; }
    .mi-wave span:nth-child(4) { animation-delay: 0.36s; }
    .mi-wave span:nth-child(5) { animation-delay: 0.48s; }

    /* 8. Dual Orbital DNA Helix */
    .mi-dna {
      display: inline-flex;
      align-items: center;
      gap: calc(var(--mi-sp-size) * 0.18);
      height: var(--mi-sp-size);
    }
    .mi-dna span {
      width: calc(var(--mi-sp-size) * 0.22);
      height: calc(var(--mi-sp-size) * 0.22);
      border-radius: 9999px;
      background: currentColor;
      animation: mi-dna-bob 0.9s ease-in-out infinite alternate;
    }
    .mi-dna span:nth-child(2n) {
      background: var(--mi-accent, #38BDF8);
      animation-direction: alternate-reverse;
    }
    .mi-dna span:nth-child(2) { animation-delay: 0.15s; }
    .mi-dna span:nth-child(3) { animation-delay: 0.3s; }
    .mi-dna span:nth-child(4) { animation-delay: 0.45s; }

    .mi-label {
      font-size: 0.875rem;
      color: var(--mi-text-secondary, #334155);
      font-weight: 500;
    }

    @keyframes mi-spin {
      to { transform: rotate(360deg); }
    }
    @keyframes mi-spin-reverse {
      to { transform: rotate(-360deg); }
    }
    @keyframes mi-bounce {
      0%, 80%, 100% { transform: scale(0.55); opacity: 0.45; }
      40% { transform: scale(1); opacity: 1; }
    }
    @keyframes mi-bar-wave {
      0%, 100% { transform: scaleY(0.45); opacity: 0.55; }
      50% { transform: scaleY(1.25); opacity: 1; }
    }
    @keyframes mi-sonar {
      0% { transform: scale(0.15); opacity: 1; }
      100% { transform: scale(1); opacity: 0; }
    }
    @keyframes mi-cube-fade {
      0%, 100% { opacity: 0.25; transform: scale(0.78); }
      50% { opacity: 1; transform: scale(1); }
    }
    @keyframes mi-wave-scale {
      0%, 100% { transform: scaleY(0.28); opacity: 0.55; }
      50% { transform: scaleY(1); opacity: 1; }
    }
    @keyframes mi-dna-bob {
      from { transform: translateY(-30%) scale(0.82); opacity: 0.65; }
      to { transform: translateY(30%) scale(1.08); opacity: 1; }
    }
    @media (prefers-reduced-motion: reduce) {
      .mi-ring, .mi-orbit__outer, .mi-orbit__inner, .mi-dots span,
      .mi-bars span, .mi-pulse span, .mi-cube span, .mi-wave span, .mi-dna span {
        animation: none;
      }
    }
  `,jt);l([m({type:String,reflect:!0})],$i.prototype,"type");l([m({type:String,reflect:!0})],$i.prototype,"size");l([m({type:String,reflect:!0})],$i.prototype,"variant");l([m({type:String})],$i.prototype,"label");function as(r="mi-spinner"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,$i)}var qt,pe=(qt=class extends U{constructor(){super(...arguments),this.inputId=`mi-input-${Math.random().toString(36).slice(2,9)}`,this.value="",this.type="text",this.label="",this.placeholder="",this.hint="",this.error="",this.size="md",this.disabled=!1,this.readonly=!1,this.required=!1,this.clearable=!1,this.name="",this.autocomplete="off",this.passwordVisible=!1}handleInput(e){const t=e.target;this.value=t.value,this.dispatchEvent(new CustomEvent("mi-input",{bubbles:!0,composed:!0,detail:{value:this.value}}))}handleChange(e){const t=e.target;this.value=t.value,this.dispatchEvent(new CustomEvent("mi-change",{bubbles:!0,composed:!0,detail:{value:this.value}}))}handleBlur(){this.dispatchEvent(new CustomEvent("mi-blur",{bubbles:!0,composed:!0}))}handleClear(){var e,t;this.disabled||this.readonly||(this.value="",this.dispatchEvent(new CustomEvent("mi-input",{bubbles:!0,composed:!0,detail:{value:""}})),this.dispatchEvent(new CustomEvent("mi-change",{bubbles:!0,composed:!0,detail:{value:""}})),this.dispatchEvent(new CustomEvent("mi-clear",{bubbles:!0,composed:!0})),(t=(e=this.shadowRoot)==null?void 0:e.querySelector("input"))==null||t.focus())}togglePassword(){this.passwordVisible=!this.passwordVisible}render(){const e=this.type==="password"&&this.passwordVisible?"text":this.type,t=!!this.error,i=t?`${this.inputId}-err`:this.hint?`${this.inputId}-hint`:void 0,a=["mi-control",`mi-control--${this.size}`,t?"mi-control--error":"",this.disabled?"mi-control--disabled":""].filter(Boolean).join(" ");return c`
      <div class="mi-field">
        ${this.label?c`
              <label part="label" class="mi-label" for=${this.inputId}>
                <span>${this.label}</span>
                ${this.required?c`<span class="mi-required" aria-hidden="true">*</span>`:null}
              </label>
            `:null}

        <div part="base" class=${a}>
          <slot name="prefix"></slot>
          <input
            part="input"
            id=${this.inputId}
            class="mi-native"
            type=${e}
            name=${this.name}
            autocomplete=${this.autocomplete}
            .value=${this.value??""}
            placeholder=${this.placeholder}
            ?disabled=${this.disabled}
            ?readonly=${this.readonly}
            ?required=${this.required}
            aria-invalid=${t?"true":"false"}
            aria-describedby=${i??""}
            @input=${this.handleInput}
            @change=${this.handleChange}
            @blur=${this.handleBlur}
          />

          ${this.clearable&&this.value&&!this.disabled&&!this.readonly?c`
                <button
                  type="button"
                  class="mi-action-btn"
                  aria-label="Clear input"
                  @click=${this.handleClear}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              `:null}

          ${this.type==="password"?c`
                <button
                  type="button"
                  class="mi-action-btn"
                  aria-label=${this.passwordVisible?"Hide password":"Show password"}
                  @click=${this.togglePassword}
                >
                  ${this.passwordVisible?c`
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                          <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                          <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                          <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                          <line x1="2" y1="2" x2="22" y2="22" />
                        </svg>
                      `:c`
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                          <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      `}
                </button>
              `:null}

          <slot name="suffix"></slot>
        </div>

        ${t?c`<span part="error" id=${`${this.inputId}-err`} class="mi-error" role="alert">${this.error}</span>`:this.hint?c`<span part="hint" id=${`${this.inputId}-hint`} class="mi-hint">${this.hint}</span>`:null}
      </div>
    `}},qt.styles=K`
    :host {
      display: block;
      width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      --mi-input-radius: var(--mi-radius-md, 8px);
      --mi-input-transition: var(--mi-transition-fast, 150ms cubic-bezier(0.2, 0.8, 0.2, 1));
    }

    .mi-field {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .mi-label {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--mi-text, #0F172A);
      line-height: 1.3;
    }

    .mi-required {
      color: var(--mi-danger, #DC2626);
    }

    .mi-control {
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      box-sizing: border-box;
      border-radius: var(--mi-input-radius);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-input-bg, var(--mi-background, #FFFFFF));
      color: var(--mi-text, #0F172A);
      transition:
        border-color var(--mi-input-transition),
        box-shadow var(--mi-input-transition),
        background-color var(--mi-input-transition);
    }

    .mi-control--sm {
      height: var(--mi-input-height, 32px);
      padding: 0 10px;
      font-size: 0.8125rem;
    }

    .mi-control--md {
      height: var(--mi-input-height, 40px);
      padding: 0 12px;
      font-size: 0.875rem;
    }

    .mi-control--lg {
      height: var(--mi-input-height, 48px);
      padding: 0 14px;
      font-size: 1rem;
    }

    .mi-control:hover:not(.mi-control--disabled) {
      border-color: var(--mi-border-strong, #CBD5E1);
    }

    .mi-control:focus-within:not(.mi-control--disabled) {
      border-color: var(--mi-primary, #7C3AED);
      box-shadow: 0 0 0 3px var(--mi-primary-glow, rgba(124, 58, 237, 0.22));
    }

    .mi-control--error {
      border-color: var(--mi-danger, #DC2626);
    }

    .mi-control--error:focus-within:not(.mi-control--disabled) {
      border-color: var(--mi-danger, #DC2626);
      box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.2);
    }

    .mi-control--disabled {
      opacity: 0.58;
      background: var(--mi-surface-alt, #F1F5F9);
      cursor: not-allowed;
    }

    .mi-native {
      flex: 1;
      min-width: 0;
      width: 100%;
      height: 100%;
      border: none;
      outline: none;
      background: transparent;
      color: inherit;
      font: inherit;
      padding: 0;
    }

    .mi-native::placeholder {
      color: var(--mi-text-muted, #64748B);
    }

    .mi-native:disabled {
      cursor: not-allowed;
    }

    .mi-action-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      padding: 0;
      border: none;
      border-radius: 6px;
      background: transparent;
      color: var(--mi-text-muted, #64748B);
      cursor: pointer;
      flex-shrink: 0;
      transition: color var(--mi-input-transition), background-color var(--mi-input-transition);
    }

    .mi-action-btn:hover {
      color: var(--mi-text, #0F172A);
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-action-btn:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 1px;
    }

    .mi-hint {
      font-size: 0.75rem;
      color: var(--mi-text-muted, #64748B);
      line-height: 1.4;
    }

    .mi-error {
      font-size: 0.75rem;
      font-weight: 500;
      color: var(--mi-danger-text, #DC2626);
      line-height: 1.4;
    }
  `,qt);l([m({type:String})],pe.prototype,"value");l([m({type:String})],pe.prototype,"type");l([m({type:String})],pe.prototype,"label");l([m({type:String})],pe.prototype,"placeholder");l([m({type:String})],pe.prototype,"hint");l([m({type:String})],pe.prototype,"error");l([m({type:String,reflect:!0})],pe.prototype,"size");l([m({type:Boolean,reflect:!0})],pe.prototype,"disabled");l([m({type:Boolean,reflect:!0})],pe.prototype,"readonly");l([m({type:Boolean,reflect:!0})],pe.prototype,"required");l([m({type:Boolean,reflect:!0})],pe.prototype,"clearable");l([m({type:String})],pe.prototype,"name");l([m({type:String})],pe.prototype,"autocomplete");l([P()],pe.prototype,"passwordVisible");function rs(r="mi-input"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,pe)}function pn(r){const e=r.trim().split(/\s+/).filter(Boolean);return e.length===0?"?":e.length===1?e[0].slice(0,2).toUpperCase():`${e[0][0]??""}${e[e.length-1][0]??""}`.toUpperCase()}var hr={low:"Low",medium:"Medium",high:"High",urgent:"Urgent"},Kt,be=(Kt=class extends U{constructor(){super(...arguments),this.columns=[],this.cards=[],this.mobileView="tabs",this.showAddCard=!0,this.readonly=!1,this.boardLabel="Kanban board",this.activeMobileColId="",this.draggingCardId=null,this.dropColumnId=null,this.dropBeforeCardId=null,this.openMenuCardId=null,this.liveAnnouncement="",this.menuAnchorEl=null,this.dropOverSelf=!1}disconnectedCallback(){super.disconnectedCallback(),this.closeMoveMenu(!1)}updated(){this.openMenuCardId&&(this.readonly||!this.safeCards.some(e=>e.id===this.openMenuCardId))&&this.closeMoveMenu(!1)}get safeColumns(){return Array.isArray(this.columns)?this.columns:[]}get safeCards(){return Array.isArray(this.cards)?this.cards:[]}get resolvedMobileColId(){const e=this.safeColumns;return e.length===0?"":e.some(t=>t.id===this.activeMobileColId)?this.activeMobileColId:e[0].id}cardsForColumn(e){return this.safeCards.filter(t=>t.columnId===e)}moveCard(e,t,i){var F;if(this.readonly)return;const a=this.safeColumns;if(!a.some(L=>L.id===t))return;const s=this.safeCards,o=s.find(L=>L.id===e);if(!o)return;const n=o.columnId,u=s.filter(L=>L.columnId===n).findIndex(L=>L.id===e),h=s.filter(L=>L.id!==e),f={...o,columnId:t},v=new Map;for(const L of a)v.set(L.id,[]);const w=[];for(const L of h){const J=v.get(L.columnId);J?J.push(L):w.push(L)}const C=v.get(t)??[],M=typeof i=="number"&&Number.isFinite(i)?Math.max(0,Math.min(C.length,Math.round(i))):C.length;if(n===t&&u===M)return;C.splice(M,0,f),v.set(t,C);const E=[];for(const L of a)E.push(...v.get(L.id)??[]);E.push(...w),this.cards=E,n===this.resolvedMobileColId&&t!==n&&(this.activeMobileColId=t);const b=((F=a.find(L=>L.id===t))==null?void 0:F.title)??t;this.liveAnnouncement=`Moved ${f.title} to ${b}, position ${M+1}`,this.dispatchEvent(new CustomEvent("mi-card-move",{detail:{cardId:e,card:f,fromColumnId:n,toColumnId:t,toIndex:M,cards:E},bubbles:!0,composed:!0}))}handleDragStart(e,t){this.readonly||(this.closeMoveMenu(!1),this.draggingCardId=t.id,e.dataTransfer&&(e.dataTransfer.effectAllowed="move",e.dataTransfer.setData("text/plain",t.id)))}handleDragEnd(){this.draggingCardId=null,this.dropColumnId=null,this.dropBeforeCardId=null,this.dropOverSelf=!1}handleColumnDragOver(e,t){this.readonly||!this.draggingCardId||(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="move"),this.dropColumnId=t,this.dropBeforeCardId=null,this.dropOverSelf=!1)}handleCardDragOver(e,t,i){this.readonly||!this.draggingCardId||(e.preventDefault(),e.stopPropagation(),this.dropColumnId=t,i===this.draggingCardId?(this.dropBeforeCardId=null,this.dropOverSelf=!0):(this.dropBeforeCardId=i,this.dropOverSelf=!1))}handleColumnDrop(e,t){var d;if(this.readonly)return;e.preventDefault();const i=this.draggingCardId||((d=e.dataTransfer)==null?void 0:d.getData("text/plain"))||"",a=this.dropBeforeCardId,s=this.dropOverSelf;if(this.draggingCardId=null,this.dropColumnId=null,this.dropBeforeCardId=null,this.dropOverSelf=!1,!i||s)return;const o=this.cardsForColumn(t).filter(u=>u.id!==i),n=a?o.findIndex(u=>u.id===a):o.length;this.moveCard(i,t,n<0?o.length:n)}handleCardClick(e){this.dispatchEvent(new CustomEvent("mi-card-click",{detail:{card:e,columnId:e.columnId},bubbles:!0,composed:!0}))}handleCardKeyDown(e,t){var n;if(e.key==="Enter"||e.key===" "){if((n=e.target)!=null&&n.closest("button"))return;e.preventDefault(),this.handleCardClick(t);return}if(this.readonly||!e.altKey)return;const i=this.safeColumns,a=i.findIndex(d=>d.id===t.columnId),s=this.cardsForColumn(t.columnId),o=s.findIndex(d=>d.id===t.id);e.key==="ArrowRight"&&a>=0&&a<i.length-1?(e.preventDefault(),this.closeMoveMenu(!1),this.moveCard(t.id,i[a+1].id),this.refocusCard(t.id)):e.key==="ArrowLeft"&&a>0?(e.preventDefault(),this.closeMoveMenu(!1),this.moveCard(t.id,i[a-1].id),this.refocusCard(t.id)):e.key==="ArrowUp"&&o>0?(e.preventDefault(),this.closeMoveMenu(!1),this.moveCard(t.id,t.columnId,o-1),this.refocusCard(t.id)):e.key==="ArrowDown"&&o>=0&&o<s.length-1&&(e.preventDefault(),this.closeMoveMenu(!1),this.moveCard(t.id,t.columnId,o+1),this.refocusCard(t.id))}refocusCard(e){this.updateComplete.then(()=>{var i;const t=(i=this.shadowRoot)==null?void 0:i.querySelector(`[data-card-id="${CSS.escape(e)}"]`);t==null||t.focus()})}toggleMoveMenu(e,t){if(e.stopPropagation(),!this.readonly){if(this.openMenuCardId===t){this.closeMoveMenu(!0);return}this.closeMoveMenu(!1),this.menuAnchorEl=e.currentTarget,this.openMenuCardId=t,this.cleanupOverlay=ue(()=>this.closeMoveMenu(!0)),this.outsidePointerHandler=i=>{var o;const a=i.composedPath(),s=(o=this.shadowRoot)==null?void 0:o.querySelector(".mi-move-menu");s&&a.includes(s)||this.menuAnchorEl&&a.includes(this.menuAnchorEl)||this.closeMoveMenu(!1)},typeof document<"u"&&document.addEventListener("pointerdown",this.outsidePointerHandler,!0),this.updateComplete.then(()=>{var a,s;const i=(a=this.shadowRoot)==null?void 0:a.querySelector(".mi-move-menu");i&&this.menuAnchorEl&&(this.cleanupFloating=yt(this.menuAnchorEl,i,{placement:"bottom-end",offset:6}),(s=i.querySelector(".mi-menu-item:not(:disabled)"))==null||s.focus())})}}closeMoveMenu(e){var i,a;(i=this.cleanupFloating)==null||i.call(this),this.cleanupFloating=void 0,(a=this.cleanupOverlay)==null||a.call(this),this.cleanupOverlay=void 0,this.outsidePointerHandler&&typeof document<"u"&&(document.removeEventListener("pointerdown",this.outsidePointerHandler,!0),this.outsidePointerHandler=void 0);const t=this.menuAnchorEl;this.openMenuCardId=null,this.menuAnchorEl=null,e&&(t!=null&&t.isConnected)&&t.focus()}handleMoveMenuKeyDown(e){var s,o,n,d,u,h;const t=Array.from(((s=this.shadowRoot)==null?void 0:s.querySelectorAll(".mi-move-menu .mi-menu-item:not(:disabled)"))??[]);if(t.length===0)return;const i=(o=this.shadowRoot)==null?void 0:o.activeElement,a=i?t.indexOf(i):-1;e.key==="ArrowDown"?(e.preventDefault(),(n=t[(a+1)%t.length])==null||n.focus()):e.key==="ArrowUp"?(e.preventDefault(),(d=t[(a-1+t.length)%t.length])==null||d.focus()):e.key==="Home"?(e.preventDefault(),(u=t[0])==null||u.focus()):e.key==="End"&&(e.preventDefault(),(h=t[t.length-1])==null||h.focus())}handleAddClick(e){this.readonly||this.dispatchEvent(new CustomEvent("mi-add-click",{detail:{columnId:e},bubbles:!0,composed:!0}))}renderMoveMenu(){if(!this.openMenuCardId)return k;const e=this.safeCards.find(s=>s.id===this.openMenuCardId);if(!e)return k;const t=this.cardsForColumn(e.columnId),i=t.findIndex(s=>s.id===e.id),a=this.safeColumns.filter(s=>s.id!==e.columnId);return c`
      <div
        class="mi-move-menu"
        role="menu"
        aria-label="Move ${e.title}"
        @keydown=${this.handleMoveMenuKeyDown}
      >
        ${a.length>0?c`
              <div class="mi-menu-label">Move to column</div>
              ${a.map(s=>c`
                  <button
                    type="button"
                    role="menuitem"
                    class="mi-menu-item"
                    @click=${()=>{this.closeMoveMenu(!1),this.moveCard(e.id,s.id),this.refocusCard(e.id)}}
                  >
                    <span>${s.title}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                `)}
              <div class="mi-menu-sep" role="separator"></div>
            `:k}
        <div class="mi-menu-label">Reorder</div>
        <button
          type="button"
          role="menuitem"
          class="mi-menu-item"
          ?disabled=${i<=0}
          @click=${()=>{this.closeMoveMenu(!1),this.moveCard(e.id,e.columnId,i-1),this.refocusCard(e.id)}}
        >
          <span>Move up</span>
          <span aria-hidden="true">↑</span>
        </button>
        <button
          type="button"
          role="menuitem"
          class="mi-menu-item"
          ?disabled=${i<0||i>=t.length-1}
          @click=${()=>{this.closeMoveMenu(!1),this.moveCard(e.id,e.columnId,i+1),this.refocusCard(e.id)}}
        >
          <span>Move down</span>
          <span aria-hidden="true">↓</span>
        </button>
      </div>
    `}renderCard(e){var n;const t=fe(e.coverUrl,{allowDataImage:!0}),i=Wo(e.coverColor,""),a=fe((n=e.assignee)==null?void 0:n.avatar,{allowDataImage:!0}),s=this.draggingCardId===e.id,o=this.dropBeforeCardId===e.id;return c`
      <article
        part="card"
        class="mi-card ${s?"mi-card--dragging":""} ${o?"mi-card--over-before":""}"
        data-card-id=${e.id}
        tabindex="0"
        draggable=${String(!this.readonly)}
        aria-label="${e.title}${e.priority?`, ${hr[e.priority]} priority`:""}${this.readonly?"":". Press Alt plus Arrow keys to move."}"
        @dragstart=${d=>this.handleDragStart(d,e)}
        @dragend=${this.handleDragEnd}
        @dragover=${d=>this.handleCardDragOver(d,e.columnId,e.id)}
        @click=${()=>this.handleCardClick(e)}
        @keydown=${d=>this.handleCardKeyDown(d,e)}
      >
        ${t?c`<div class="mi-cover"><img src=${t} alt="" aria-hidden="true" /></div>`:i?c`<div class="mi-cover" style="height:8px;background:${i}"></div>`:k}

        <div class="mi-card-top">
          <div class="mi-card-title">${e.title}</div>
          ${this.readonly?k:c`
                <button
                  type="button"
                  class="mi-move-btn"
                  aria-label="Move card ${e.title}"
                  aria-haspopup="menu"
                  aria-expanded=${String(this.openMenuCardId===e.id)}
                  @click=${d=>this.toggleMoveMenu(d,e.id)}
                >
                  ⋯
                </button>
              `}
        </div>

        ${e.description?c`<p class="mi-card-desc">${e.description}</p>`:k}

        ${Array.isArray(e.tags)&&e.tags.length>0?c`
              <div class="mi-tags">
                ${e.tags.map(d=>c`<span class="mi-tag mi-tag--${d.tone??"neutral"}">${d.label}</span>`)}
              </div>
            `:k}

        ${e.priority||e.dueDate||e.assignee||e.commentsCount||e.attachmentsCount?c`
              <div class="mi-card-foot">
                <div class="mi-meta">
                  ${e.priority?c`
                        <span class="mi-priority mi-priority--${e.priority}">
                          <span class="mi-priority-dot" aria-hidden="true"></span>
                          ${hr[e.priority]}
                        </span>
                      `:k}
                  ${e.dueDate?c`<span>${e.dueDate}</span>`:k}
                  ${typeof e.commentsCount=="number"&&e.commentsCount>0?c`<span title="${e.commentsCount} comments"><span aria-hidden="true">💬</span> ${e.commentsCount}<span class="sr-only"> comments</span></span>`:k}
                  ${typeof e.attachmentsCount=="number"&&e.attachmentsCount>0?c`<span title="${e.attachmentsCount} attachments"><span aria-hidden="true">📎</span> ${e.attachmentsCount}<span class="sr-only"> attachments</span></span>`:k}
                </div>
                ${e.assignee?c`
                      <span
                        class="mi-avatar"
                        role="img"
                        title=${e.assignee.name}
                        aria-label="Assigned to ${e.assignee.name}"
                      >
                        ${a?c`<img src=${a} alt="" aria-hidden="true" />`:e.assignee.initials||pn(e.assignee.name)}
                      </span>
                    `:k}
              </div>
            `:k}
      </article>
    `}render(){const e=this.safeColumns,t=this.resolvedMobileColId;return c`
      <div part="base" role="region" aria-label=${this.boardLabel}>
        <div role="status" aria-live="polite" class="sr-only">${this.liveAnnouncement}</div>

        ${e.length>1?c`
              <div class="mi-mobile-tabs" role="group" aria-label="Board columns">
                ${e.map(i=>{const a=this.cardsForColumn(i.id).length,s=i.id===t;return c`
                    <button
                      type="button"
                      class="mi-mobile-tab"
                      aria-pressed=${String(s)}
                      @click=${()=>{this.activeMobileColId=i.id}}
                    >
                      <span>${i.title}</span>
                      <span>${a}</span>
                    </button>
                  `})}
              </div>
            `:k}

        <div part="board" class="mi-board">
          ${e.map(i=>{const a=this.cardsForColumn(i.id),s=typeof i.limit=="number"&&i.limit>0&&a.length>i.limit,o=this.dropColumnId===i.id,n=pt(i.accent,"");return c`
              <section
                part="column"
                class="mi-col ${o?"mi-col--drop":""}"
                data-column-id=${i.id}
                data-mobile-hidden=${String(i.id!==t)}
                aria-label="${i.title}, ${a.length} cards"
                @dragover=${d=>this.handleColumnDragOver(d,i.id)}
                @drop=${d=>this.handleColumnDrop(d,i.id)}
              >
                <div class="mi-col-accent" style=${n?`background:${n}`:""}></div>
                <header class="mi-col-head">
                  <div class="mi-col-title-wrap">
                    <h3 class="mi-col-title">${i.title}</h3>
                    <span class="mi-col-count ${s?"mi-col-count--over":""}">
                      ${i.limit?`${a.length}/${i.limit}`:a.length}
                    </span>
                  </div>
                </header>

                <div class="mi-col-list">
                  ${a.length===0?c`<div class="mi-empty">No cards yet</div>`:a.map(d=>this.renderCard(d))}
                </div>

                ${this.showAddCard&&!this.readonly?c`
                      <button
                        type="button"
                        class="mi-add-btn"
                        aria-label="Add card to ${i.title}"
                        @click=${()=>this.handleAddClick(i.id)}
                      >
                        + Add card
                      </button>
                    `:k}
              </section>
            `})}
        </div>

        ${this.renderMoveMenu()}
      </div>
    `}},Kt.styles=K`
    :host {
      display: block;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0f172a);
      max-width: 100%;
      min-width: 0;
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    .mi-mobile-tabs {
      display: none;
      gap: 6px;
      overflow-x: auto;
      padding-bottom: 10px;
      scrollbar-width: thin;
    }

    .mi-mobile-tab {
      appearance: none;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex: 0 0 auto;
      min-height: 40px;
      padding: 6px 12px;
      border-radius: 999px;
      border: 1px solid var(--mi-border, #e2e8f0);
      background: var(--mi-surface, #ffffff);
      color: var(--mi-text-muted, #475569);
      font-family: inherit;
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
    }

    .mi-mobile-tab[aria-pressed='true'] {
      border-color: var(--mi-primary, #7c3aed);
      background: var(--mi-primary-soft, #ede9fe);
      color: var(--mi-primary-text, #5b21b6);
    }

    .mi-mobile-tab:focus-visible,
    .mi-card:focus-visible,
    .mi-move-btn:focus-visible,
    .mi-add-btn:focus-visible,
    .mi-menu-item:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #a78bfa);
      outline-offset: 2px;
    }

    .mi-board {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 14px;
      align-items: start;
      width: 100%;
    }

    .mi-col {
      display: flex;
      flex-direction: column;
      min-width: 0;
      border-radius: var(--mi-radius-lg, 14px);
      border: 1px solid var(--mi-border, #e2e8f0);
      background: var(--mi-surface-alt, #f8fafc);
      overflow: hidden;
      transition: border-color 150ms ease, box-shadow 150ms ease;
    }

    .mi-col--drop {
      border-color: var(--mi-primary, #7c3aed);
      box-shadow: 0 0 0 2px color-mix(in srgb, var(--mi-primary, #7c3aed) 22%, transparent);
    }

    .mi-col-accent {
      height: 3px;
      width: 100%;
      background: var(--mi-primary, #7c3aed);
    }

    .mi-col-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 12px 12px 8px;
    }

    .mi-col-title-wrap {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }

    .mi-col-title {
      margin: 0;
      font-size: 0.875rem;
      font-weight: 700;
      color: var(--mi-text, #0f172a);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .mi-col-count {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 22px;
      height: 22px;
      padding: 0 7px;
      border-radius: 999px;
      font-size: 0.72rem;
      font-weight: 700;
      background: var(--mi-surface, #ffffff);
      border: 1px solid var(--mi-border, #e2e8f0);
      color: var(--mi-text-muted, #475569);
    }

    .mi-col-count--over {
      background: var(--mi-danger-bg, #fef2f2);
      border-color: var(--mi-danger, #dc2626);
      color: var(--mi-danger-text, #b91c1c);
    }

    .mi-col-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding: 4px 10px 10px;
      min-height: 76px;
    }

    .mi-empty {
      border: 1px dashed var(--mi-border-strong, #cbd5e1);
      border-radius: var(--mi-radius-md, 10px);
      padding: 18px 12px;
      text-align: center;
      font-size: 0.78rem;
      color: var(--mi-text-muted, #475569);
    }

    .mi-card {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 12px;
      border-radius: var(--mi-radius-md, 10px);
      border: 1px solid var(--mi-border, #e2e8f0);
      background: var(--mi-surface, #ffffff);
      box-shadow: var(--mi-shadow-sm, 0 1px 3px rgb(15 23 42 / 5%));
      cursor: pointer;
      transition: transform 140ms ease, border-color 140ms ease, box-shadow 140ms ease, opacity 140ms ease;
    }

    .mi-card:hover {
      border-color: color-mix(in srgb, var(--mi-primary, #7c3aed) 55%, var(--mi-border, #e2e8f0));
      box-shadow: var(--mi-shadow-md, 0 6px 16px rgb(15 23 42 / 8%));
    }

    .mi-card--dragging {
      opacity: 0.45;
      transform: scale(0.98);
    }

    .mi-card--over-before {
      box-shadow: inset 0 3px 0 0 var(--mi-primary, #7c3aed);
    }

    .mi-cover {
      margin: -12px -12px 2px;
      height: 72px;
      border-radius: 9px 9px 0 0;
      overflow: hidden;
      background: var(--mi-surface-alt, #f1f5f9);
    }

    .mi-cover img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .mi-card-top {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 8px;
    }

    .mi-card-title {
      font-size: 0.875rem;
      font-weight: 600;
      line-height: 1.35;
      color: var(--mi-text, #0f172a);
      overflow-wrap: anywhere;
    }

    .mi-move-btn {
      appearance: none;
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      border-radius: 7px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--mi-text-muted, #475569);
      cursor: pointer;
      font-size: 0.9rem;
      line-height: 1;
    }

    .mi-move-btn:hover {
      background: var(--mi-surface-alt, #f1f5f9);
      border-color: var(--mi-border, #e2e8f0);
      color: var(--mi-text, #0f172a);
    }

    .mi-card-desc {
      margin: 0;
      font-size: 0.78rem;
      line-height: 1.45;
      color: var(--mi-text-muted, #475569);
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .mi-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
    }

    .mi-tag {
      display: inline-flex;
      align-items: center;
      padding: 2px 7px;
      border-radius: 999px;
      font-size: 0.7rem;
      font-weight: 600;
      line-height: 1.4;
      background: var(--mi-surface-alt, #f1f5f9);
      color: var(--mi-text-muted, #475569);
    }

    .mi-tag--primary {
      background: var(--mi-primary-soft, #ede9fe);
      color: var(--mi-primary-text, #5b21b6);
    }
    .mi-tag--success {
      background: var(--mi-success-bg, #dcfce7);
      color: var(--mi-success-text, #166534);
    }
    .mi-tag--warning {
      background: var(--mi-warning-bg, #fef3c7);
      color: var(--mi-warning-text, #92400e);
    }
    .mi-tag--danger {
      background: var(--mi-danger-bg, #fee2e2);
      color: var(--mi-danger-text, #991b1b);
    }
    .mi-tag--info {
      background: var(--mi-info-bg, #e0f2fe);
      color: var(--mi-info-text, #075985);
    }

    .mi-card-foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding-top: 4px;
      border-top: 1px solid color-mix(in srgb, var(--mi-border, #e2e8f0) 65%, transparent);
    }

    .mi-meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      font-size: 0.72rem;
      color: var(--mi-text-muted, #475569);
    }

    .mi-priority {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-weight: 600;
    }

    .mi-priority-dot {
      width: 7px;
      height: 7px;
      border-radius: 999px;
      background: var(--mi-text-muted, #64748b);
    }

    .mi-priority--low .mi-priority-dot { background: #10b981; }
    .mi-priority--medium .mi-priority-dot { background: #0ea5e9; }
    .mi-priority--high .mi-priority-dot { background: #f59e0b; }
    .mi-priority--urgent .mi-priority-dot { background: #dc2626; }

    .mi-avatar {
      width: 24px;
      height: 24px;
      border-radius: 999px;
      overflow: hidden;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 0.66rem;
      font-weight: 700;
      background: var(--mi-primary-soft, #ede9fe);
      color: var(--mi-primary-text, #5b21b6);
      border: 1px solid var(--mi-border, #e2e8f0);
      flex: 0 0 auto;
    }

    .mi-avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .mi-add-btn {
      appearance: none;
      margin: 0 10px 10px;
      min-height: 36px;
      padding: 6px 10px;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px dashed var(--mi-border-strong, #cbd5e1);
      background: transparent;
      color: var(--mi-text-muted, #475569);
      font-family: inherit;
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      transition: border-color 150ms ease, color 150ms ease, background 150ms ease;
    }

    .mi-add-btn:hover {
      border-color: var(--mi-primary, #7c3aed);
      color: var(--mi-primary-text, #6d28d9);
      background: var(--mi-surface, #ffffff);
    }

    .mi-move-menu {
      position: fixed;
      z-index: var(--mi-z-popover, 1300);
      min-width: 196px;
      padding: 6px;
      border-radius: var(--mi-radius-md, 10px);
      border: 1px solid var(--mi-border, #e2e8f0);
      background: var(--mi-surface, #ffffff);
      box-shadow: var(--mi-shadow-lg, 0 16px 36px rgb(15 23 42 / 18%));
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .mi-menu-label {
      padding: 4px 8px;
      font-size: 0.68rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--mi-text-muted, #475569);
    }

    .mi-menu-sep {
      height: 1px;
      margin: 4px 2px;
      background: var(--mi-border, #e2e8f0);
    }

    .mi-menu-item {
      appearance: none;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      width: 100%;
      padding: 7px 10px;
      border: none;
      border-radius: 7px;
      background: transparent;
      color: var(--mi-text, #0f172a);
      font-family: inherit;
      font-size: 0.8rem;
      text-align: left;
      cursor: pointer;
    }

    .mi-menu-item:hover:not(:disabled) {
      background: var(--mi-primary-soft, #ede9fe);
      color: var(--mi-primary-text, #5b21b6);
    }

    .mi-menu-item:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    @media (max-width: 680px) {
      :host([mobile-view='tabs']) .mi-mobile-tabs,
      :host(:not([mobile-view])) .mi-mobile-tabs {
        display: flex;
      }

      :host([mobile-view='tabs']) .mi-board,
      :host(:not([mobile-view])) .mi-board {
        grid-template-columns: minmax(0, 1fr);
      }

      :host([mobile-view='tabs']) .mi-col[data-mobile-hidden='true'],
      :host(:not([mobile-view])) .mi-col[data-mobile-hidden='true'] {
        display: none;
      }

      :host([mobile-view='scroll']) .mi-board {
        display: flex;
        overflow-x: auto;
        scroll-snap-type: x mandatory;
        padding-bottom: 8px;
      }

      :host([mobile-view='scroll']) .mi-col {
        flex: 0 0 84%;
        scroll-snap-align: start;
      }
    }

    @media (pointer: coarse) {
      .mi-move-btn {
        width: 44px;
        height: 44px;
      }

      .mi-mobile-tab,
      .mi-menu-item,
      .mi-add-btn {
        min-height: 44px;
      }
    }
  `,Kt);l([m({attribute:!1})],be.prototype,"columns");l([m({attribute:!1})],be.prototype,"cards");l([m({type:String,attribute:"mobile-view",reflect:!0})],be.prototype,"mobileView");l([m({type:Boolean,attribute:"show-add-card"})],be.prototype,"showAddCard");l([m({type:Boolean,reflect:!0})],be.prototype,"readonly");l([m({type:String,attribute:"board-label"})],be.prototype,"boardLabel");l([P()],be.prototype,"activeMobileColId");l([P()],be.prototype,"draggingCardId");l([P()],be.prototype,"dropColumnId");l([P()],be.prototype,"dropBeforeCardId");l([P()],be.prototype,"openMenuCardId");l([P()],be.prototype,"liveAnnouncement");function ss(){typeof window<"u"&&typeof customElements<"u"&&!customElements.get("mi-kanban")&&customElements.define("mi-kanban",be)}var Wt,wt=(Wt=class extends U{constructor(){super(...arguments),this.sections=[],this.label="Main navigation",this.activeSectionId="",this.mobileOpen=!1,this.mobileExpandedId="",this.lastTrigger=null,this.onOutsidePointerDown=e=>{!this.activeSectionId&&!this.mobileOpen||e.composedPath().includes(this)||this.closeAll()}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&document.addEventListener("pointerdown",this.onOutsidePointerDown,!0)}disconnectedCallback(){var e;typeof document<"u"&&document.removeEventListener("pointerdown",this.onOutsidePointerDown,!0),(e=this.releaseOverlay)==null||e.call(this),this.releaseOverlay=void 0,super.disconnectedCallback()}closeAll(e=!1){var i;const t=this.lastTrigger;this.activeSectionId="",this.mobileOpen=!1,this.lastTrigger=null,(i=this.releaseOverlay)==null||i.call(this),this.releaseOverlay=void 0,e&&t&&this.updateComplete.then(()=>{var a;this.isConnected&&((a=t.focus)==null||a.call(t))})}toggleSection(e,t){var i;this.activeSectionId===e?this.closeAll():(this.activeSectionId=e,this.lastTrigger=t??null,(i=this.releaseOverlay)==null||i.call(this),this.releaseOverlay=ue(()=>this.closeAll(!0)))}toggleMobile(e){var t,i;this.mobileOpen=!this.mobileOpen,this.mobileOpen?(this.lastTrigger=e??null,(t=this.releaseOverlay)==null||t.call(this),this.releaseOverlay=ue(()=>this.closeAll(!0))):(this.lastTrigger=null,(i=this.releaseOverlay)==null||i.call(this),this.releaseOverlay=void 0)}handleItemClick(e,t,i,a){const s=a?fe(a):"",o=new CustomEvent("mi-navigate",{bubbles:!0,composed:!0,cancelable:!0,detail:{id:t,label:i,href:s||void 0}});this.dispatchEvent(o),(o.defaultPrevented||!s)&&e.preventDefault(),this.closeAll()}renderLink(e,t,i){const a=e.href?fe(e.href):"",s=i?c`
          <span class="mi-featured-title">
            ${e.label}
            ${e.badge?c`<span class="mi-pill">${e.badge}</span>`:null}
          </span>
          ${e.description?c`<span class="mi-featured-desc">${e.description}</span>`:null}
        `:c`
          <span>${e.label}</span>
          ${e.badge?c`<span class="mi-pill">${e.badge}</span>`:null}
        `;return a?c`
        <a
          class=${t}
          href=${a}
          target=${e.target??k}
          rel=${e.target==="_blank"?"noopener noreferrer":k}
          @click=${o=>this.handleItemClick(o,e.id,e.label,e.href)}
        >
          ${s}
        </a>
      `:c`
      <button type="button" class=${t} @click=${o=>this.handleItemClick(o,e.id,e.label)}>
        ${s}
      </button>
    `}render(){var i,a,s,o;const e=this.sections??[],t=e.find(n=>n.id===this.activeSectionId);return c`
      <nav part="base" aria-label=${this.label}>
        <div class="mi-bar">
          <div class="mi-brand"><slot name="brand"></slot></div>

          <ul class="mi-triggers">
            ${e.map(n=>{var f,v;const d=(((f=n.featured)==null?void 0:f.length)??0)>0||(((v=n.gridItems)==null?void 0:v.length)??0)>0,u=this.activeSectionId===n.id,h=n.href?fe(n.href):"";return c`
                <li>
                  ${d?c`
                        <button
                          type="button"
                          class=${`mi-trigger ${u?"mi-trigger--active":""}`}
                          aria-expanded=${u?"true":"false"}
                          aria-controls=${u?"mi-nav-mega":k}
                          @click=${w=>this.toggleSection(n.id,w.currentTarget)}
                        >
                          ${n.label}
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" style=${`transform: rotate(${u?"180deg":"0deg"}); transition: transform 130ms ease;`} aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
                        </button>
                      `:h?c`
                          <a
                            class="mi-trigger"
                            href=${h}
                            target=${n.target??k}
                            rel=${n.target==="_blank"?"noopener noreferrer":k}
                            @click=${w=>this.handleItemClick(w,n.id,n.label,n.href)}
                          >
                            ${n.label}
                          </a>
                        `:c`
                          <button type="button" class="mi-trigger" @click=${w=>this.handleItemClick(w,n.id,n.label)}>
                            ${n.label}
                          </button>
                        `}
                </li>
              `})}
          </ul>

          <div class="mi-actions">
            <slot name="actions"></slot>
            <button
              type="button"
              class="mi-mobile-toggle"
              aria-label=${this.mobileOpen?"Close navigation menu":"Open navigation menu"}
              aria-expanded=${this.mobileOpen?"true":"false"}
              aria-controls=${this.mobileOpen?"mi-nav-mobile":k}
              @click=${n=>this.toggleMobile(n.currentTarget)}
            >
              ${this.mobileOpen?c`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>`:c`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`}
            </button>
          </div>
        </div>

        ${t?c`
              <div
                id="mi-nav-mega"
                part="panel"
                class=${`mi-mega ${(i=t.featured)!=null&&i.length&&((a=t.gridItems)!=null&&a.length)?"":"mi-mega--single"}`}
              >
                ${(s=t.featured)!=null&&s.length?c`
                      <div class="mi-featured">
                        ${t.featured.map(n=>this.renderLink(n,"mi-featured-item",!0))}
                      </div>
                    `:null}
                ${(o=t.gridItems)!=null&&o.length?c`
                      <div class="mi-grid-box">
                        ${t.gridTitle?c`<div class="mi-grid-title">${t.gridTitle}</div>`:null}
                        <div class="mi-grid">
                          ${t.gridItems.map(n=>this.renderLink(n,"mi-grid-link",!1))}
                        </div>
                      </div>
                    `:null}
              </div>
            `:null}

        ${this.mobileOpen?c`
              <div id="mi-nav-mobile" class="mi-mobile-panel">
                ${e.map(n=>{var f,v;const d=(((f=n.featured)==null?void 0:f.length)??0)>0||(((v=n.gridItems)==null?void 0:v.length)??0)>0,u=this.mobileExpandedId===n.id,h=n.href?fe(n.href):"";return d?c`
                    <div>
                      <button
                        type="button"
                        class="mi-mobile-section-btn"
                        aria-expanded=${u?"true":"false"}
                        @click=${()=>this.mobileExpandedId=u?"":n.id}
                      >
                        <span>${n.label}</span>
                        <span aria-hidden="true">${u?"−":"+"}</span>
                      </button>
                      ${u?c`
                            <div class="mi-mobile-links">
                              ${(n.featured??[]).map(w=>this.renderLink(w,"mi-featured-item",!0))}
                              ${(n.gridItems??[]).map(w=>this.renderLink(w,"mi-grid-link",!1))}
                            </div>
                          `:null}
                    </div>
                  `:h?c`<a class="mi-mobile-section-btn" href=${h} target=${n.target??k} rel=${n.target==="_blank"?"noopener noreferrer":k} @click=${w=>this.handleItemClick(w,n.id,n.label,n.href)}>${n.label}</a>`:c`<button type="button" class="mi-mobile-section-btn" @click=${w=>this.handleItemClick(w,n.id,n.label)}>${n.label}</button>`})}
              </div>
            `:null}
      </nav>
    `}},Wt.styles=K`
    :host {
      display: block;
      position: relative;
      container-type: inline-size;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    .mi-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 8px 14px;
      border-radius: var(--mi-radius-lg, 12px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text, #0F172A);
    }

    .mi-brand {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
    }

    .mi-triggers {
      display: flex;
      align-items: center;
      gap: 4px;
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .mi-trigger {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      height: 34px;
      padding: 0 12px;
      border: none;
      border-radius: 999px;
      background: transparent;
      color: var(--mi-text-secondary, #334155);
      font-family: inherit;
      font-size: 0.85rem;
      font-weight: 500;
      text-decoration: none;
      cursor: pointer;
      transition: background-color 120ms ease, color 120ms ease;
    }

    .mi-trigger:hover,
    .mi-trigger--active {
      background: var(--mi-surface-alt, #F1F5F9);
      color: var(--mi-text, #0F172A);
    }

    .mi-trigger--active {
      font-weight: 600;
    }

    .mi-trigger:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-actions {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
    }

    .mi-mobile-toggle {
      display: none;
      align-items: center;
      justify-content: center;
      width: 44px;
      height: 44px;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FAFC);
      color: var(--mi-text, #0F172A);
      cursor: pointer;
    }

    .mi-mobile-toggle:focus-visible,
    .mi-featured-item:focus-visible,
    .mi-grid-link:focus-visible,
    .mi-mobile-section-btn:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    /* Desktop Mega-Menu Panel */
    .mi-mega {
      position: absolute;
      top: calc(100% + 8px);
      left: 0;
      right: 0;
      z-index: var(--mi-z-popover, 1300);
      padding: 16px;
      border-radius: var(--mi-radius-xl, 16px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      box-shadow: var(--mi-shadow-lg, 0 18px 44px rgba(15, 23, 42, 0.16));
      display: grid;
      grid-template-columns: minmax(190px, 1fr) minmax(230px, 1.35fr);
      gap: 14px;
      animation: mi-nav-in 140ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    .mi-mega--single {
      grid-template-columns: 1fr;
    }

    @keyframes mi-nav-in {
      from { opacity: 0; transform: translateY(-6px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-mega { animation: none; }
    }

    .mi-featured {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .mi-featured-item {
      display: flex;
      flex-direction: column;
      gap: 3px;
      padding: 10px 12px;
      border-radius: var(--mi-radius-md, 10px);
      text-decoration: none;
      color: var(--mi-text, #0F172A);
      background: transparent;
      border: none;
      text-align: left;
      font-family: inherit;
      cursor: pointer;
      transition: background-color 120ms ease;
    }

    .mi-featured-item:hover {
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-featured-title {
      font-size: 0.875rem;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    .mi-featured-desc {
      font-size: 0.78rem;
      color: var(--mi-text-muted, #475569);
      line-height: 1.4;
    }

    .mi-grid-box {
      padding: 12px 14px;
      border-radius: var(--mi-radius-lg, 12px);
      background: var(--mi-surface, #F8FAFC);
      border: 1px solid var(--mi-border, #E2E8F0);
    }

    .mi-grid-title {
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--mi-text-muted, #475569);
      padding-bottom: 8px;
      margin-bottom: 8px;
      border-bottom: 1px dashed var(--mi-border, #E2E8F0);
    }

    .mi-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 4px;
    }

    .mi-grid-link {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding: 8px 10px;
      border-radius: var(--mi-radius-md, 8px);
      text-decoration: none;
      color: var(--mi-text, #0F172A);
      background: transparent;
      border: none;
      font-family: inherit;
      font-size: 0.84rem;
      font-weight: 500;
      text-align: left;
      cursor: pointer;
      transition: background-color 120ms ease;
    }

    .mi-grid-link:hover {
      background: var(--mi-surface-alt, #E2E8F0);
    }

    .mi-pill {
      font-size: 0.68rem;
      font-weight: 600;
      padding: 1px 6px;
      border-radius: 999px;
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #6D28D9);
    }

    /* Mobile Accordion Panel (hidden outside mobile container width so rotation/resize never shows dual menus) */
    .mi-mobile-panel {
      display: none;
      margin-top: 8px;
      padding: 10px;
      border-radius: var(--mi-radius-lg, 12px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      flex-direction: column;
      gap: 6px;
    }

    .mi-mobile-section-btn {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      min-height: 44px;
      padding: 8px 12px;
      border: none;
      border-radius: var(--mi-radius-md, 8px);
      background: var(--mi-surface, #F8FAFC);
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.9rem;
      font-weight: 600;
      text-decoration: none;
      cursor: pointer;
      box-sizing: border-box;
    }

    .mi-mobile-links {
      padding: 4px 0 8px 12px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    @container (max-width: 720px) {
      .mi-bar {
        padding: 6px 10px;
        gap: 6px;
      }
      .mi-triggers {
        gap: 2px;
      }
      .mi-trigger {
        padding: 0 8px;
        font-size: 0.8125rem;
      }
    }

    @container (max-width: 600px) {
      .mi-triggers { display: none; }
      .mi-mega { display: none; }
      .mi-mobile-toggle { display: inline-flex; }
      .mi-mobile-panel { display: flex; }
    }
  `,Wt);l([m({type:Array})],wt.prototype,"sections");l([m({type:String})],wt.prototype,"label");l([P()],wt.prototype,"activeSectionId");l([P()],wt.prototype,"mobileOpen");l([P()],wt.prototype,"mobileExpandedId");function os(r="mi-nav-menu"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,wt)}var Gt,Ne=(Gt=class extends U{constructor(){super(...arguments),this.length=6,this.value="",this.label="",this.hint="",this.error="",this.masked=!1,this.disabled=!1,this.alphanumeric=!1}get chars(){const e=Math.max(4,Math.min(8,this.length)),t=this.value.slice(0,e).split("");for(;t.length<e;)t.push("");return t}focusCell(e){var i,a,s;const t=(i=this.shadowRoot)==null?void 0:i.querySelectorAll(".mi-cell");(a=t==null?void 0:t[e])==null||a.focus(),(s=t==null?void 0:t[e])==null||s.select()}sanitize(e){return this.alphanumeric?e.replace(/[^a-zA-Z0-9]/g,"").toUpperCase():e.replace(/\D/g,"")}commit(e){const t=e.join("");this.value=t,this.dispatchEvent(new CustomEvent("mi-input",{bubbles:!0,composed:!0,detail:{value:t}})),this.dispatchEvent(new CustomEvent("mi-change",{bubbles:!0,composed:!0,detail:{value:t}})),t.length===this.length&&!e.includes("")&&this.dispatchEvent(new CustomEvent("mi-complete",{bubbles:!0,composed:!0,detail:{value:t}}))}onInput(e,t){const i=t.target,a=this.sanitize(i.value),s=[...this.chars];if(a.length>1){for(let o=0;o<a.length&&e+o<s.length;o++)s[e+o]=a[o];this.commit(s),this.focusCell(Math.min(s.length-1,e+a.length));return}s[e]=a.slice(-1),i.value=s[e],this.commit(s),s[e]&&e<s.length-1&&this.focusCell(e+1)}onKeyDown(e,t){if(t.key==="Backspace"){const i=[...this.chars];!i[e]&&e>0&&(i[e-1]="",this.commit(i),this.focusCell(e-1),t.preventDefault())}else t.key==="ArrowLeft"&&e>0?(t.preventDefault(),this.focusCell(e-1)):t.key==="ArrowRight"&&e<this.length-1&&(t.preventDefault(),this.focusCell(e+1))}onPaste(e){var a;const t=this.sanitize(((a=e.clipboardData)==null?void 0:a.getData("text"))??"");if(!t)return;e.preventDefault();const i=[...this.chars];for(let s=0;s<i.length;s++)i[s]=t[s]??"";this.commit(i),this.focusCell(Math.min(i.length-1,t.length))}render(){const e=this.chars,t=e.length===6?3:e.length===8?4:-1;return c`
      <div part="base">
        ${this.label?c`<label class="mi-label">${this.label}</label>`:null}
        <div class="mi-cells" role="group" aria-label=${this.label||"Verification code"} @paste=${this.onPaste}>
          ${e.map((i,a)=>c`
              ${a===t?c`<span class="mi-sep" aria-hidden="true">–</span>`:null}
              <input
                part="cell"
                class=${`mi-cell ${i?"mi-cell--filled":""} ${this.error?"mi-cell--error":""}`}
                type=${this.masked?"password":"text"}
                inputmode=${this.alphanumeric?"text":"numeric"}
                autocomplete=${a===0?"one-time-code":"off"}
                maxlength="1"
                aria-label=${`Digit ${a+1} of ${e.length}`}
                .value=${i}
                ?disabled=${this.disabled}
                @input=${s=>this.onInput(a,s)}
                @keydown=${s=>this.onKeyDown(a,s)}
              />
            `)}
        </div>
        ${this.error?c`<p class="mi-error" role="alert">${this.error}</p>`:this.hint?c`<p class="mi-hint">${this.hint}</p>`:null}
      </div>
    `}},Gt.styles=K`
    :host {
      display: block;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
    }

    .mi-label {
      display: block;
      font-size: 0.8125rem;
      font-weight: 600;
      margin-bottom: 8px;
      color: var(--mi-text, #0F172A);
    }

    .mi-cells {
      display: inline-flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
    }

    .mi-cell {
      width: 44px;
      height: 50px;
      border-radius: var(--mi-radius-md, 10px);
      border: 1.5px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text, #0F172A);
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 1.25rem;
      font-weight: 700;
      text-align: center;
      outline: none;
      transition: border-color 140ms ease, box-shadow 140ms ease, transform 140ms ease;
    }

    .mi-cell:focus {
      border-color: var(--mi-primary, #7C3AED);
      box-shadow: 0 0 0 3px var(--mi-primary-glow, rgba(124, 58, 237, 0.22));
      transform: translateY(-1px);
    }

    .mi-cell--filled {
      border-color: color-mix(in srgb, var(--mi-primary, #7C3AED) 55%, var(--mi-border, #E2E8F0));
      background: color-mix(in srgb, var(--mi-primary-soft, #EDE9FE) 35%, var(--mi-background, #FFFFFF));
    }

    .mi-cell--error {
      border-color: var(--mi-danger, #DC2626);
      animation: mi-otp-shake 260ms ease;
    }

    .mi-cell:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }

    .mi-sep {
      color: var(--mi-text-muted, #64748B);
      font-weight: 600;
      user-select: none;
    }

    .mi-hint {
      margin: 8px 0 0;
      font-size: 0.78rem;
      color: var(--mi-text-muted, #64748B);
    }

    .mi-error {
      margin: 8px 0 0;
      font-size: 0.78rem;
      font-weight: 500;
      color: var(--mi-danger-text, #B91C1C);
    }

    @keyframes mi-otp-shake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-4px); }
      75% { transform: translateX(4px); }
    }
  `,Gt);l([m({type:Number})],Ne.prototype,"length");l([m({type:String})],Ne.prototype,"value");l([m({type:String})],Ne.prototype,"label");l([m({type:String})],Ne.prototype,"hint");l([m({type:String})],Ne.prototype,"error");l([m({type:Boolean})],Ne.prototype,"masked");l([m({type:Boolean})],Ne.prototype,"disabled");l([m({type:Boolean})],Ne.prototype,"alphanumeric");function ns(r="mi-otp-input"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,Ne)}var Yt,we=(Yt=class extends U{constructor(){super(...arguments),this.page=1,this.total=0,this.pageSize=10,this.siblings=1,this.showEdges=!0,this.showInfo=!0,this.showPageSize=!1,this.pageSizeOptions=[10,20,50,100],this.compact=!1,this.size="md"}get totalPages(){return Math.max(1,Math.ceil(this.total/Math.max(1,this.pageSize)))}get safePage(){return Math.min(Math.max(1,this.page),this.totalPages)}buildRange(){const e=this.totalPages,t=this.safePage,i=Math.max(0,this.siblings);if(e<=i*2+5)return Array.from({length:e},(n,d)=>d+1);const a=Math.max(2,t-i),s=Math.min(e-1,t+i),o=[1];a>2&&o.push("ellipsis");for(let n=a;n<=s;n++)o.push(n);return s<e-1&&o.push("ellipsis"),o.push(e),o}setPage(e){const t=Math.min(Math.max(1,e),this.totalPages);t!==this.page&&(this.page=t,this.emitChange())}handlePageSizeChange(e){const t=Number(e.target.value)||10;this.pageSize=t,this.page=1,this.emitChange()}emitChange(){this.dispatchEvent(new CustomEvent("mi-page-change",{bubbles:!0,composed:!0,detail:{page:this.safePage,pageSize:this.pageSize}}))}render(){const e=this.safePage,t=this.totalPages,i=this.total===0?0:(e-1)*this.pageSize+1,a=Math.min(this.total,e*this.pageSize),s=this.buildRange();return c`
      <nav part="base" class="mi-pag" aria-label="Pagination">
        ${this.showInfo?c`
              <span class="mi-info">
                Showing <strong>${i}–${a}</strong> of <strong>${this.total}</strong>
              </span>
            `:k}

        <div class="mi-controls" part="controls">
          ${this.showPageSize?c`
                <select
                  class="mi-size-select"
                  aria-label="Items per page"
                  .value=${String(this.pageSize)}
                  @change=${this.handlePageSizeChange}
                >
                  ${this.pageSizeOptions.map(o=>c`<option value=${String(o)} ?selected=${o===this.pageSize}>${o} / page</option>`)}
                </select>
              `:k}

          ${this.showEdges&&!this.compact?c`
                <button type="button" class="mi-btn" ?disabled=${e<=1} aria-label="First page" @click=${()=>this.setPage(1)}>
                  «
                </button>
              `:k}

          <button type="button" class="mi-btn" ?disabled=${e<=1} aria-label="Previous page" @click=${()=>this.setPage(e-1)}>
            Prev
          </button>

          ${this.compact?c`<span class="mi-info" style="padding: 0 8px;">Page <strong>${e}</strong> / ${t}</span>`:s.map(o=>o==="ellipsis"?c`<span class="mi-ellipsis" aria-hidden="true">…</span>`:c`
                      <button
                        type="button"
                        class="mi-btn ${o===e?"is-active":""}"
                        aria-current=${o===e?"page":k}
                        @click=${()=>this.setPage(o)}
                      >
                        ${o}
                      </button>
                    `)}

          <button type="button" class="mi-btn" ?disabled=${e>=t} aria-label="Next page" @click=${()=>this.setPage(e+1)}>
            Next
          </button>

          ${this.showEdges&&!this.compact?c`
                <button type="button" class="mi-btn" ?disabled=${e>=t} aria-label="Last page" @click=${()=>this.setPage(t)}>
                  »
                </button>
              `:k}
        </div>
      </nav>
    `}},Yt.styles=K`
    :host {
      display: block;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
    }

    .mi-pag {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      font-size: 0.8125rem;
    }

    .mi-info {
      color: var(--mi-text-muted, #64748B);
    }

    .mi-controls {
      display: inline-flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 5px;
    }

    .mi-btn {
      min-width: 34px;
      height: 34px;
      padding: 0 10px;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.8125rem;
      font-weight: 500;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: border-color 140ms ease, background-color 140ms ease, color 140ms ease;
    }

    :host([size='sm']) .mi-btn {
      min-width: 28px;
      height: 28px;
      padding: 0 8px;
      font-size: 0.75rem;
    }

    .mi-btn:hover:not(:disabled) {
      border-color: var(--mi-primary, #7C3AED);
      color: var(--mi-primary-text, var(--mi-primary, #6D28D9));
    }

    .mi-btn.is-active {
      background: var(--mi-primary, #7C3AED);
      border-color: var(--mi-primary, #7C3AED);
      color: #FFFFFF;
      font-weight: 600;
    }

    .mi-btn:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    .mi-btn:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-ellipsis {
      padding: 0 6px;
      color: var(--mi-text-muted, #64748B);
      user-select: none;
    }

    .mi-size-select {
      height: 34px;
      padding: 0 10px;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.8rem;
      cursor: pointer;
    }

    :host([size='sm']) .mi-size-select {
      height: 28px;
      font-size: 0.75rem;
    }
  `,Yt);l([m({type:Number})],we.prototype,"page");l([m({type:Number})],we.prototype,"total");l([m({type:Number,attribute:"page-size"})],we.prototype,"pageSize");l([m({type:Number})],we.prototype,"siblings");l([m({type:Boolean,attribute:"show-edges"})],we.prototype,"showEdges");l([m({type:Boolean,attribute:"show-info"})],we.prototype,"showInfo");l([m({type:Boolean,attribute:"show-page-size"})],we.prototype,"showPageSize");l([m({attribute:!1})],we.prototype,"pageSizeOptions");l([m({type:Boolean})],we.prototype,"compact");l([m({type:String,reflect:!0})],we.prototype,"size");function ls(r="mi-pagination"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,we)}var Qt,ke=(Qt=class extends U{constructor(){super(...arguments),this.value="",this.label="Password",this.placeholder="Enter strong password",this.error="",this.minLength=8,this.showMeter=!0,this.showRules=!0,this.generatable=!1,this.disabled=!1,this.revealed=!1}evaluate(e){const t={minLength:e.length>=this.minLength,uppercase:/[A-Z]/.test(e),number:/\d/.test(e),symbol:/[^A-Za-z0-9]/.test(e)};if(!e)return{score:0,label:"Empty",rules:t};const i=Object.values(t).filter(Boolean).length,a=Math.max(1,i);return{score:a,label:{1:"Weak",2:"Fair",3:"Good",4:"Strong"}[a],rules:t}}emitValue(e){this.value=e;const t=this.evaluate(e);this.dispatchEvent(new CustomEvent("mi-input",{bubbles:!0,composed:!0,detail:{value:e,strength:t}})),this.dispatchEvent(new CustomEvent("mi-change",{bubbles:!0,composed:!0,detail:{value:e,strength:t}}))}generatePassword(){const e=["ABCDEFGHJKLMNPQRSTUVWXYZ","abcdefghijkmnopqrstuvwxyz","23456789","!@#$%&*?"],t=e.join(""),i=e.map(a=>a[Math.floor(Math.random()*a.length)]);for(let a=i.length;a<Math.max(14,this.minLength);a++)i.push(t[Math.floor(Math.random()*t.length)]);for(let a=i.length-1;a>0;a--){const s=Math.floor(Math.random()*(a+1));[i[a],i[s]]=[i[s],i[a]]}this.revealed=!0,this.emitValue(i.join(""))}render(){const e=this.evaluate(this.value);return c`
      <div part="base">
        <div class="mi-label-row">
          ${this.label?c`<label class="mi-label" for="mi-password-field">${this.label}</label>`:c`<span></span>`}
          ${this.generatable?c`<button type="button" class="mi-gen-btn" ?disabled=${this.disabled} @click=${this.generatePassword}>Generate strong</button>`:null}
        </div>

        <div class="mi-field">
          <input
            id="mi-password-field"
            part="input"
            class=${`mi-input ${this.error?"mi-input--error":""}`}
            type=${this.revealed?"text":"password"}
            aria-label=${this.label?k:this.placeholder||"Password"}
            .value=${this.value}
            placeholder=${this.placeholder}
            autocomplete="new-password"
            ?disabled=${this.disabled}
            @input=${t=>this.emitValue(t.target.value)}
          />
          <button
            type="button"
            class="mi-eye"
            aria-label=${this.revealed?"Hide password":"Show password"}
            @click=${()=>this.revealed=!this.revealed}
          >
            ${this.revealed?c`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-6.5 0-10-8-10-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c6.5 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`:c`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`}
          </button>
        </div>

        ${this.showMeter?c`
              <div class="mi-meter-wrap">
                <div class="mi-bars" aria-hidden="true">
                  ${[1,2,3,4].map(t=>c`<span class=${`mi-bar ${e.score>=t?`mi-bar--${e.score}`:""}`}></span>`)}
                </div>
                <div class="mi-strength-meta">
                  <span>Password strength</span>
                  <strong>${e.label}</strong>
                </div>
                ${this.showRules?c`
                      <ul class="mi-rules">
                        <li class=${e.rules.minLength?"mi-rule--pass":""}>${e.rules.minLength?"✓":"○"} ${this.minLength}+ characters</li>
                        <li class=${e.rules.uppercase?"mi-rule--pass":""}>${e.rules.uppercase?"✓":"○"} Uppercase letter</li>
                        <li class=${e.rules.number?"mi-rule--pass":""}>${e.rules.number?"✓":"○"} Contains number</li>
                        <li class=${e.rules.symbol?"mi-rule--pass":""}>${e.rules.symbol?"✓":"○"} Special symbol</li>
                      </ul>
                    `:null}
              </div>
            `:null}

        ${this.error?c`<p class="mi-error" role="alert">${this.error}</p>`:null}
      </div>
    `}},Qt.styles=K`
    :host {
      display: block;
      width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
    }

    .mi-label-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 6px;
    }

    .mi-label {
      font-size: 0.8125rem;
      font-weight: 600;
    }

    .mi-gen-btn {
      border: none;
      background: transparent;
      color: var(--mi-primary-text, var(--mi-primary, #6D28D9));
      font-size: 0.75rem;
      font-weight: 600;
      cursor: pointer;
      padding: 2px 6px;
      border-radius: 6px;
    }

    .mi-gen-btn:hover {
      background: var(--mi-primary-soft, #EDE9FE);
    }

    .mi-field {
      position: relative;
      display: flex;
      align-items: center;
    }

    .mi-input {
      width: 100%;
      box-sizing: border-box;
      height: 40px;
      padding: 0 42px 0 12px;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.875rem;
      outline: none;
      transition: border-color 140ms ease, box-shadow 140ms ease;
    }

    .mi-input:focus {
      border-color: var(--mi-primary, #7C3AED);
      box-shadow: 0 0 0 3px var(--mi-primary-glow, rgba(124, 58, 237, 0.2));
    }

    .mi-input--error {
      border-color: var(--mi-danger, #DC2626);
    }

    .mi-eye {
      position: absolute;
      right: 6px;
      width: 30px;
      height: 30px;
      border: none;
      border-radius: 6px;
      background: transparent;
      color: var(--mi-text-muted, #64748B);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }

    .mi-eye:hover {
      color: var(--mi-text, #0F172A);
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-meter-wrap {
      margin-top: 8px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .mi-bars {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 6px;
    }

    .mi-bar {
      height: 5px;
      border-radius: 999px;
      background: var(--mi-border, #E2E8F0);
      transition: background-color 180ms ease;
    }

    .mi-bar--1 { background: var(--mi-danger, #DC2626); }
    .mi-bar--2 { background: var(--mi-warning, #D97706); }
    .mi-bar--3 { background: var(--mi-info, #0284C7); }
    .mi-bar--4 { background: var(--mi-success, #16A34A); }

    .mi-strength-meta {
      display: flex;
      justify-content: space-between;
      font-size: 0.74rem;
      color: var(--mi-text-muted, #64748B);
    }

    .mi-rules {
      margin: 4px 0 0;
      padding: 0;
      list-style: none;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(145px, 1fr));
      gap: 4px 10px;
      font-size: 0.74rem;
      color: var(--mi-text-muted, #64748B);
    }

    .mi-rule--pass {
      color: var(--mi-success-text, #15803D);
      font-weight: 500;
    }

    .mi-error {
      margin: 6px 0 0;
      font-size: 0.78rem;
      color: var(--mi-danger-text, #B91C1C);
    }
  `,Qt);l([m({type:String})],ke.prototype,"value");l([m({type:String})],ke.prototype,"label");l([m({type:String})],ke.prototype,"placeholder");l([m({type:String})],ke.prototype,"error");l([m({type:Number,attribute:"min-length"})],ke.prototype,"minLength");l([m({type:Boolean,attribute:"show-meter"})],ke.prototype,"showMeter");l([m({type:Boolean,attribute:"show-rules"})],ke.prototype,"showRules");l([m({type:Boolean})],ke.prototype,"generatable");l([m({type:Boolean})],ke.prototype,"disabled");l([P()],ke.prototype,"revealed");function ds(r="mi-password-input"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,ke)}var Xt,Fe=(Xt=class extends U{constructor(){super(...arguments),this.open=!1,this.placement="bottom-start",this.offset=8,this.width="",this.title="",this.closable=!1,this.closeOnOutsideClick=!0,this.closeOnEscape=!0,this.disabled=!1,this.previouslyFocused=null,this.onOutsidePointerDown=e=>{!this.open||!this.closeOnOutsideClick||e.composedPath().includes(this)||this.setOpen(!1,!1)},this.handleTriggerClick=()=>{this.disabled||this.toggle()}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&document.addEventListener("pointerdown",this.onOutsidePointerDown,!0)}disconnectedCallback(){typeof document<"u"&&document.removeEventListener("pointerdown",this.onOutsidePointerDown,!0),this.teardownOpenState(),super.disconnectedCallback()}updated(e){(e.has("open")||e.has("placement")||e.has("offset"))&&(this.open?this.setupOpenState():this.teardownOpenState())}setupOpenState(){this.teardownOpenState(),typeof document<"u"&&(this.previouslyFocused=document.activeElement),this.closeOnEscape&&(this.releaseOverlay=ue(()=>this.setOpen(!1,!0))),this.updateComplete.then(()=>{var i,a;if(!this.open||!this.isConnected)return;const e=(i=this.shadowRoot)==null?void 0:i.querySelector(".mi-trigger-wrap"),t=(a=this.shadowRoot)==null?void 0:a.querySelector(".mi-panel");e&&t&&(this.cleanupFloating=yt(e,t,{placement:this.placement,offset:this.offset}))})}teardownOpenState(){var e,t;(e=this.cleanupFloating)==null||e.call(this),this.cleanupFloating=void 0,(t=this.releaseOverlay)==null||t.call(this),this.releaseOverlay=void 0}setOpen(e,t=!1){var i,a,s;if(!(this.disabled&&e)&&this.open!==e&&(this.open=e,this.dispatchEvent(new CustomEvent("mi-open-change",{bubbles:!1,composed:!1,detail:{open:e}})),this.dispatchEvent(new CustomEvent(e?"mi-open":"mi-close",{bubbles:!1,composed:!1})),!e&&t)){const o=(i=this.shadowRoot)==null?void 0:i.querySelector('slot[name="trigger"]'),n=o==null?void 0:o.assignedElements({flatten:!0})[0],d=(a=n==null?void 0:n.matches)!=null&&a.call(n,"mi-button, button, a[href], [tabindex]")?n:(n==null?void 0:n.querySelector("mi-button, button, a[href], [tabindex]"))??this.previouslyFocused;(s=d==null?void 0:d.focus)==null||s.call(d),this.previouslyFocused=null}}toggle(){this.setOpen(!this.open,!1)}render(){const e=!!this.title||this.closable;return c`
      <span
        class="mi-trigger-wrap"
        part="trigger"
        @click=${this.handleTriggerClick}
      >
        <slot name="trigger"></slot>
      </span>

      ${this.open?c`
            <div
              part="panel"
              class="mi-panel"
              role="dialog"
              aria-modal="false"
              aria-label=${this.title||"Popover"}
              style=${this.width?`width: ${this.width};`:k}
            >
              ${e?c`
                    <div part="header" class="mi-header">
                      <h3 class="mi-title">${this.title}</h3>
                      ${this.closable?c`
                            <button
                              type="button"
                              class="mi-close"
                              aria-label="Close popover"
                              @click=${()=>this.setOpen(!1,!0)}
                            >
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
                            </button>
                          `:null}
                    </div>
                  `:c`<slot name="header"></slot>`}
              <div part="body" class="mi-body">
                <slot></slot>
              </div>
              <div part="footer" class="mi-footer">
                <slot name="footer"></slot>
              </div>
            </div>
          `:null}
    `}},Xt.styles=K`
    :host {
      display: inline-block;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    .mi-trigger-wrap {
      display: inline-flex;
      align-items: center;
    }

    .mi-panel {
      position: fixed;
      z-index: var(--mi-z-popover, 1300);
      min-width: 220px;
      max-width: calc(100vw - 16px);
      max-height: calc(100dvh - 24px);
      overflow: auto;
      border-radius: var(--mi-radius-lg, 12px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text, #0F172A);
      box-shadow: var(--mi-shadow-lg, 0 14px 36px rgb(15 23 42 / 16%));
      box-sizing: border-box;
      animation: mi-pop-in 130ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    @keyframes mi-pop-in {
      from { opacity: 0; transform: translateY(-4px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-panel { animation: none; }
    }

    .mi-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 14px 10px;
      border-bottom: 1px solid var(--mi-border, #E2E8F0);
    }

    .mi-title {
      margin: 0;
      font-size: 0.9rem;
      font-weight: 600;
      color: var(--mi-text, #0F172A);
    }

    .mi-close {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      border: none;
      border-radius: 6px;
      background: transparent;
      color: var(--mi-text-muted, #475569);
      cursor: pointer;
    }

    .mi-close:hover {
      background: var(--mi-surface-alt, #F1F5F9);
      color: var(--mi-text, #0F172A);
    }

    .mi-close:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-body {
      padding: 14px;
    }

    .mi-footer {
      padding: 10px 14px;
      border-top: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FAFC);
    }

    .mi-footer:empty {
      display: none;
    }
  `,Xt);l([m({type:Boolean,reflect:!0})],Fe.prototype,"open");l([m({type:String})],Fe.prototype,"placement");l([m({type:Number})],Fe.prototype,"offset");l([m({type:String})],Fe.prototype,"width");l([m({type:String})],Fe.prototype,"title");l([m({type:Boolean})],Fe.prototype,"closable");l([m({type:Boolean,attribute:"close-on-outside-click"})],Fe.prototype,"closeOnOutsideClick");l([m({type:Boolean,attribute:"close-on-escape"})],Fe.prototype,"closeOnEscape");l([m({type:Boolean,reflect:!0})],Fe.prototype,"disabled");function cs(r="mi-popover"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,Fe)}function un(r){const e=r.trim().split(/\s+/).filter(Boolean);return e.length===0?"AI":e.length===1?e[0].slice(0,2).toUpperCase():`${e[0][0]}${e[e.length-1][0]}`.toUpperCase()}function hn(r){const e=[],t=/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;let i=0,a;for(;(a=t.exec(r))!==null;){a.index>i&&e.push(r.slice(i,a.index));const s=a[0];if(s.startsWith("**")&&s.endsWith("**"))e.push(c`<strong>${s.slice(2,-2)}</strong>`);else if(s.startsWith("`")&&s.endsWith("`"))e.push(c`<code class="mi-inline-code">${s.slice(1,-1)}</code>`);else if(s.startsWith("[")){const o=/^\[([^\]]+)\]\(([^)]+)\)$/.exec(s);if(o){const n=fe(o[2]);n?e.push(c`<a class="mi-msg-link" href=${n} target="_blank" rel="noopener noreferrer">${o[1]}</a>`):e.push(o[1])}}i=a.index+s.length}return i<r.length&&e.push(r.slice(i)),e}function gn(r){const e=typeof r=="string"?r:"",t=[],i=/```([a-zA-Z0-9_-]*)\r?\n([\s\S]*?)```/g;let a=0,s;const o=n=>{const d=n.split(/\r?\n\s*\r?\n/).filter(u=>u.trim().length>0);for(const u of d){const h=u.split(/\r?\n/);t.push(c`<p class="mi-msg-p">
          ${h.map((f,v)=>c`${v>0?c`<br />`:k}${hn(f)}`)}
        </p>`)}};for(;(s=i.exec(e))!==null;){s.index>a&&o(e.slice(a,s.index));const n=s[1]||"code",d=s[2].replace(/\n$/,"");t.push(c`
        <div class="mi-code-wrap">
          <div class="mi-code-head"><span>${n}</span></div>
          <pre class="mi-code-pre"><code>${d}</code></pre>
        </div>
      `),a=s.index+s[0].length}return a<e.length&&o(e.slice(a)),t}var Jt,Ye=(Jt=class extends U{constructor(){super(...arguments),this.messages=[],this.maxHeight="420px",this.emptyText="Start a conversation below.",this.showActions=!0,this.autoScroll=!0,this.stickToBottom=!0,this.copiedId="",this.copyTimer=null,this.handleScroll=e=>{const t=e.currentTarget,i=t.scrollHeight-t.scrollTop-t.clientHeight;this.stickToBottom=i<64}}disconnectedCallback(){this.copyTimer!==null&&(window.clearTimeout(this.copyTimer),this.copyTimer=null),super.disconnectedCallback()}updated(e){e.has("messages")&&this.autoScroll&&this.stickToBottom&&this.scrollToBottom()}scrollToBottom(e=!1){var i;const t=(i=this.shadowRoot)==null?void 0:i.querySelector(".mi-feed");t&&(e&&typeof t.scrollTo=="function"?t.scrollTo({top:t.scrollHeight,behavior:"smooth"}):t.scrollTop=t.scrollHeight,this.stickToBottom=!0)}handleCopy(e){var t;typeof navigator<"u"&&((t=navigator.clipboard)!=null&&t.writeText)&&navigator.clipboard.writeText(e.content).catch(()=>{}),this.copiedId=e.id,this.copyTimer!==null&&window.clearTimeout(this.copyTimer),this.copyTimer=window.setTimeout(()=>{this.copiedId="",this.copyTimer=null},1500),this.emitAction("copy",e)}emitAction(e,t){this.dispatchEvent(new CustomEvent("mi-message-action",{bubbles:!0,composed:!0,detail:{action:e,message:t}}))}render(){const e=Array.isArray(this.messages)?this.messages:[];return c`
      <div part="base" class="mi-conv-shell">
        <div
          class="mi-feed"
          role="log"
          aria-live="polite"
          aria-label="Conversation messages"
          style=${this.maxHeight?`max-height: ${this.maxHeight};`:""}
          @scroll=${this.handleScroll}
        >
          ${e.length===0?c`<div class="mi-empty">${this.emptyText}</div>`:e.map(t=>{if(t.role==="system")return c`
                    <div class="mi-msg mi-msg--system">
                      <span class="mi-system-pill">${t.content}</span>
                    </div>
                  `;const i=t.author??(t.role==="user"?"You":"Mimas AI"),a=t.avatarSrc?fe(t.avatarSrc):"";return c`
                  <article class=${`mi-msg mi-msg--${t.role}`}>
                    <span class=${`mi-avatar ${t.role==="user"?"mi-avatar--user":""}`} aria-hidden="true">
                      ${a?c`<img src=${a} alt="" />`:un(i)}
                    </span>

                    <div class="mi-bubble-col">
                      <div class="mi-meta">
                        <span class="mi-author">${i}</span>
                        ${t.timestamp?c`<span>${t.timestamp}</span>`:k}
                      </div>

                      <div class="mi-bubble">
                        ${t.toolCalls&&t.toolCalls.length>0?c`
                              <div class="mi-tools">
                                ${t.toolCalls.map(s=>c`
                                    <span class="mi-tool-pill" title=${s.summary??s.name}>
                                      <span class=${`mi-tool-dot mi-tool-dot--${s.status}`} aria-hidden="true"></span>
                                      <span>${s.name}</span>
                                    </span>
                                  `)}
                              </div>
                            `:k}
                        ${gn(t.content)}
                        ${t.streaming?c`<span class="mi-cursor" role="status" aria-label="Streaming response"></span>`:k}
                      </div>

                      ${this.showActions&&t.role==="assistant"&&!t.streaming?c`
                            <div class="mi-msg-actions">
                              <button type="button" class="mi-act-btn" @click=${()=>this.handleCopy(t)}>
                                ${this.copiedId===t.id?"Copied":"Copy"}
                              </button>
                              <button type="button" class="mi-act-btn" @click=${()=>this.emitAction("retry",t)}>
                                Retry
                              </button>
                              <button type="button" class="mi-act-btn" aria-label="Helpful response" @click=${()=>this.emitAction("like",t)}>
                                Helpful
                              </button>
                            </div>
                          `:k}
                    </div>
                  </article>
                `})}
        </div>

        ${!this.stickToBottom&&e.length>0?c`
              <button type="button" class="mi-jump-btn" @click=${()=>this.scrollToBottom(!0)}>
                ↓ Jump to latest
              </button>
            `:k}
      </div>
    `}},Jt.styles=K`
    :host {
      display: block;
      min-width: 0;
      max-width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
    }

    .mi-conv-shell {
      position: relative;
      display: flex;
      flex-direction: column;
      border-radius: var(--mi-radius-xl, 16px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      overflow: hidden;
    }

    .mi-feed {
      overflow-y: auto;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 14px;
      box-sizing: border-box;
    }

    .mi-empty {
      padding: 32px 16px;
      text-align: center;
      font-size: 0.88rem;
      color: var(--mi-text-muted, #475569);
    }

    .mi-msg {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      max-width: 100%;
    }

    .mi-msg--user {
      flex-direction: row-reverse;
    }

    .mi-msg--system {
      justify-content: center;
    }

    .mi-avatar {
      width: 30px;
      height: 30px;
      border-radius: 999px;
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #6D28D9);
      font-size: 0.72rem;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      flex-shrink: 0;
    }

    .mi-avatar--user {
      background: var(--mi-surface-alt, #E2E8F0);
      color: var(--mi-text, #0F172A);
    }

    .mi-avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .mi-bubble-col {
      display: flex;
      flex-direction: column;
      gap: 5px;
      max-width: min(78%, 600px);
      min-width: 0;
    }

    @media (max-width: 640px) {
      .mi-bubble-col {
        max-width: 88%;
      }
    }

    .mi-msg--user .mi-bubble-col {
      align-items: flex-end;
    }

    .mi-meta {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 0.72rem;
      color: var(--mi-text-muted, #475569);
    }

    .mi-author {
      font-weight: 600;
      color: var(--mi-text-secondary, #334155);
    }

    .mi-bubble {
      padding: 10px 14px;
      border-radius: 14px;
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FAFC);
      color: var(--mi-text, #0F172A);
      font-size: 0.88rem;
      line-height: 1.55;
      word-break: break-word;
      max-width: 100%;
      min-width: 0;
      box-sizing: border-box;
    }

    .mi-msg--user .mi-bubble {
      background: var(--mi-primary, #7C3AED);
      border-color: var(--mi-primary, #7C3AED);
      color: var(--mi-primary-fg, #FFFFFF);
    }

    .mi-system-pill {
      font-size: 0.76rem;
      color: var(--mi-text-muted, #475569);
      padding: 4px 12px;
      border-radius: 999px;
      background: var(--mi-surface-alt, #F1F5F9);
      border: 1px solid var(--mi-border, #E2E8F0);
    }

    .mi-msg-p {
      margin: 0 0 8px;
    }

    .mi-msg-p:last-child {
      margin-bottom: 0;
    }

    .mi-inline-code {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.8em;
      padding: 1px 5px;
      border-radius: 5px;
      background: color-mix(in srgb, var(--mi-text, #0F172A) 10%, transparent);
    }

    .mi-msg--user .mi-inline-code {
      background: rgba(255, 255, 255, 0.2);
    }

    .mi-msg-link {
      color: var(--mi-primary-text, #6D28D9);
      text-decoration: underline;
    }

    .mi-msg--user .mi-msg-link {
      color: var(--mi-primary-fg, #FFFFFF);
    }

    .mi-code-wrap {
      margin: 8px 0;
      max-width: 100%;
      min-width: 0;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      overflow: hidden;
    }

    .mi-code-head {
      padding: 4px 10px;
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.7rem;
      font-weight: 600;
      color: var(--mi-text-muted, #475569);
      background: var(--mi-surface-alt, #F1F5F9);
      border-bottom: 1px solid var(--mi-border, #E2E8F0);
    }

    .mi-code-pre {
      margin: 0;
      padding: 10px 12px;
      overflow-x: auto;
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.78rem;
      line-height: 1.45;
      color: var(--mi-text, #0F172A);
    }

    .mi-tools {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-bottom: 6px;
    }

    .mi-tool-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 3px 9px;
      border-radius: 999px;
      font-size: 0.72rem;
      font-weight: 600;
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text-secondary, #334155);
    }

    .mi-tool-dot {
      width: 7px;
      height: 7px;
      border-radius: 999px;
    }

    .mi-tool-dot--running {
      background: var(--mi-primary, #7C3AED);
      animation: mi-conv-pulse 1.1s ease-in-out infinite;
    }

    .mi-tool-dot--done { background: var(--mi-success, #16A34A); }
    .mi-tool-dot--error { background: var(--mi-danger, #DC2626); }

    .mi-cursor {
      display: inline-block;
      width: 7px;
      height: 14px;
      margin-left: 3px;
      vertical-align: -2px;
      border-radius: 2px;
      background: var(--mi-primary, #7C3AED);
      animation: mi-conv-pulse 0.8s ease-in-out infinite;
    }

    @keyframes mi-conv-pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.3; }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-tool-dot--running,
      .mi-cursor { animation: none; }
      .mi-feed { scroll-behavior: auto; }
    }

    .mi-msg-actions {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    .mi-act-btn {
      padding: 3px 8px;
      border-radius: 6px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--mi-text-muted, #475569);
      font-family: inherit;
      font-size: 0.72rem;
      font-weight: 500;
      cursor: pointer;
    }

    .mi-act-btn:hover {
      background: var(--mi-surface-alt, #F1F5F9);
      border-color: var(--mi-border, #E2E8F0);
      color: var(--mi-text, #0F172A);
    }

    .mi-act-btn:focus-visible,
    .mi-jump-btn:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-jump-btn {
      position: absolute;
      bottom: 14px;
      left: 50%;
      transform: translateX(-50%);
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 14px;
      border-radius: 999px;
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.78rem;
      font-weight: 600;
      box-shadow: var(--mi-shadow-md, 0 8px 20px rgba(15, 23, 42, 0.16));
      cursor: pointer;
    }

    @media (pointer: coarse) {
      .mi-act-btn,
      .mi-jump-btn {
        min-height: 44px;
      }
    }
  `,Jt);l([m({attribute:!1})],Ye.prototype,"messages");l([m({type:String,attribute:"max-height"})],Ye.prototype,"maxHeight");l([m({type:String,attribute:"empty-text"})],Ye.prototype,"emptyText");l([m({type:Boolean,attribute:"show-actions"})],Ye.prototype,"showActions");l([m({type:Boolean,attribute:"auto-scroll"})],Ye.prototype,"autoScroll");l([P()],Ye.prototype,"stickToBottom");l([P()],Ye.prototype,"copiedId");function ms(r="mi-conversation"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,Ye)}var fn=/^(\d{4})-(\d{2})-(\d{2})$/;function ne(r){if(!r||typeof r!="string")return null;const e=fn.exec(r.trim());if(!e)return null;const t=Number(e[1]),i=Number(e[2]),a=Number(e[3]);if(i<1||i>12||a<1||a>31)return null;const s=new Date(t,i-1,a);return s.getFullYear()!==t||s.getMonth()!==i-1||s.getDate()!==a?null:{year:t,month:i,day:a}}function xe(r,e,t){const i=String(r).padStart(4,"0"),a=String(e).padStart(2,"0"),s=String(t).padStart(2,"0");return`${i}-${a}-${s}`}function Di(){const r=new Date;return xe(r.getFullYear(),r.getMonth()+1,r.getDate())}function De(r,e){const t=ne(r);if(!t)return Di();const i=new Date(t.year,t.month-1,t.day+e);return xe(i.getFullYear(),i.getMonth()+1,i.getDate())}function ct(r,e,t){const i=new Date(r,e-1+t,1);return{year:i.getFullYear(),month:i.getMonth()+1}}function Bi(r,e="en-US"){const t=ne(r);if(!t)return"";try{return new Intl.DateTimeFormat(e,{month:"short",day:"numeric",year:"numeric"}).format(new Date(t.year,t.month-1,t.day))}catch{return r}}var Zt,le=(Zt=class extends U{constructor(){super(...arguments),this.mode="single",this.value="",this.rangeStart="",this.rangeEnd="",this.months=1,this.min="",this.max="",this.disabledDates=[],this.weekStartsOn=0,this.locale="en-US",this.borderless=!1,this.viewYear=new Date().getFullYear(),this.viewMonth=new Date().getMonth()+1,this.focusedDate=Di(),this.hoverDate="",this.viewInitialized=!1,this.handleGridKeyDown=(e,t)=>{let i="";if(e.key==="ArrowRight")i=De(t,1);else if(e.key==="ArrowLeft")i=De(t,-1);else if(e.key==="ArrowDown")i=De(t,7);else if(e.key==="ArrowUp")i=De(t,-7);else if(e.key==="PageDown"){const a=ne(t),s=ct(a.year,a.month,1),o=new Date(s.year,s.month,0).getDate();i=xe(s.year,s.month,Math.min(a.day,o))}else if(e.key==="PageUp"){const a=ne(t),s=ct(a.year,a.month,-1),o=new Date(s.year,s.month,0).getDate();i=xe(s.year,s.month,Math.min(a.day,o))}else if(e.key==="Home"){const a=ne(t),s=new Date(a.year,a.month-1,a.day).getDay(),o=this.weekStartsOn===1?(s+6)%7:s;i=De(t,-o)}else if(e.key==="End"){const a=ne(t),s=new Date(a.year,a.month-1,a.day).getDay(),o=this.weekStartsOn===1?(s+6)%7:s;i=De(t,6-o)}i&&(e.preventDefault(),this.moveFocusTo(i))}}isDualMonthVisible(){return this.months!==2?!1:typeof window<"u"&&typeof window.matchMedia=="function"?!window.matchMedia("(max-width: 640px)").matches:!0}isYmVisible(e,t){const i=this.viewYear*12+this.viewMonth,a=e*12+t;if(a===i)return!0;if(this.isDualMonthVisible()){const s=ct(this.viewYear,this.viewMonth,1);return a===s.year*12+s.month}return!1}willUpdate(e){if(this.viewInitialized){if(e.has("value")&&this.mode==="single"){const t=ne(this.value);t&&(this.isYmVisible(t.year,t.month)||(this.viewYear=t.year,this.viewMonth=t.month),this.focusedDate=this.value)}else if(e.has("rangeStart")&&this.mode==="range"){const t=ne(this.rangeStart);t&&(this.isYmVisible(t.year,t.month)||(this.viewYear=t.year,this.viewMonth=t.month),this.focusedDate=this.rangeStart)}}else{this.viewInitialized=!0;const t=ne(this.mode==="range"?this.rangeStart:this.value)??ne(Di());this.viewYear=t.year,this.viewMonth=t.month,this.focusedDate=xe(t.year,t.month,t.day)}}get disabledSet(){return new Set(Array.isArray(this.disabledDates)?this.disabledDates:[])}isDateDisabled(e){var a,s;const t=(a=this.min)==null?void 0:a.trim(),i=(s=this.max)==null?void 0:s.trim();return t&&ne(t)&&e<t||i&&ne(i)&&e>i?!0:this.disabledSet.has(e)}getMonthNames(){const e=[];for(let t=0;t<12;t++)try{e.push(new Intl.DateTimeFormat(this.locale,{month:"long"}).format(new Date(2026,t,1)))}catch{e.push(String(t+1))}return e}getWeekdayLabels(){const e=[];for(let t=0;t<7;t++){const i=(t+(this.weekStartsOn===1?1:0))%7;try{e.push(new Intl.DateTimeFormat(this.locale,{weekday:"short"}).format(new Date(2026,0,4+i)).slice(0,2))}catch{e.push(["Su","Mo","Tu","We","Th","Fr","Sa"][i])}}return e}buildMonthCells(e,t){const i=new Date(e,t-1,1).getDay(),a=this.weekStartsOn===1?(i+6)%7:i,s=new Date(e,t,0).getDate(),o=ct(e,t,-1),n=new Date(o.year,o.month,0).getDate(),d=ct(e,t,1),u=[];for(let f=a-1;f>=0;f--){const v=n-f;u.push({iso:xe(o.year,o.month,v),day:v,outside:!0})}for(let f=1;f<=s;f++)u.push({iso:xe(e,t,f),day:f,outside:!1});let h=1;for(;u.length%7!==0;)u.push({iso:xe(d.year,d.month,h),day:h,outside:!0}),h++;return u}stepMonth(e){const t=ct(this.viewYear,this.viewMonth,e);this.viewYear=t.year,this.viewMonth=t.month,this.focusedDate=xe(t.year,t.month,1)}selectDate(e){if(!this.isDateDisabled(e)){if(this.focusedDate=e,this.mode==="range"){!this.rangeStart||this.rangeStart&&this.rangeEnd?(this.rangeStart=e,this.rangeEnd=""):e<this.rangeStart?(this.rangeEnd=this.rangeStart,this.rangeStart=e):this.rangeEnd=e,this.hoverDate="",this.dispatchEvent(new CustomEvent("mi-range-change",{bubbles:!0,composed:!0,detail:{start:this.rangeStart,end:this.rangeEnd}}));return}this.value=e,this.dispatchEvent(new CustomEvent("mi-change",{bubbles:!0,composed:!0,detail:{value:e}}))}}moveFocusTo(e){const t=ne(e);t&&(this.focusedDate=e,this.isYmVisible(t.year,t.month)||(this.viewYear=t.year,this.viewMonth=t.month),this.updateComplete.then(()=>{var a,s;if(!this.isConnected)return;const i=((a=this.shadowRoot)==null?void 0:a.querySelector(`button[data-iso="${e}"]:not(.mi-day--outside)`))??((s=this.shadowRoot)==null?void 0:s.querySelector(`button[data-iso="${e}"]`));i==null||i.focus()}))}renderMonth(e,t,i){var w;const a=this.getWeekdayLabels(),s=this.buildMonthCells(e,t),o=Di(),d=`${this.getMonthNames()[t-1]} ${e}`;let u=this.rangeStart,h=this.rangeEnd;this.mode==="range"&&this.rangeStart&&!this.rangeEnd&&this.hoverDate&&(this.hoverDate<this.rangeStart?(u=this.hoverDate,h=this.rangeStart):h=this.hoverDate);const f=s.some(C=>!C.outside&&C.iso===this.focusedDate)?this.focusedDate:((w=s.find(C=>!C.outside))==null?void 0:w.iso)??"",v=[];for(let C=0;C<s.length;C+=7)v.push(s.slice(C,C+7));return c`
      <div class=${`mi-month ${i?"mi-month--secondary":""}`}>
        ${this.months===2?c`<div class="mi-month-title">${d}</div>`:k}
        <div class="mi-grid" role="grid" aria-label=${d}>
          <div class="mi-row" role="row">
            ${a.map(C=>c`<div class="mi-weekday" role="columnheader" aria-label=${C}>${C}</div>`)}
          </div>
          ${v.map(C=>c`
              <div class="mi-row" role="row">
                ${C.map(M=>{const E=this.isDateDisabled(M.iso),b=M.iso===o,F=this.mode==="single"&&!M.outside&&M.iso===this.value,L=this.mode==="range"&&!M.outside&&!!u&&M.iso===u,J=this.mode==="range"&&!M.outside&&!!h&&M.iso===h,se=F||L||J,et=this.mode==="range"&&!M.outside&&!!u&&!!h&&M.iso>u&&M.iso<h,B=!i&&!M.outside&&M.iso===f,D=["mi-day",M.outside?"mi-day--outside":"",b?"mi-day--today":"",et?"mi-day--in-range":"",se?"mi-day--selected":"",L?"mi-day--range-start":"",J?"mi-day--range-end":""].filter(Boolean).join(" ");return c`
                    <div role="gridcell" aria-selected=${se?"true":"false"}>
                      <button
                        type="button"
                        class=${D}
                        data-iso=${M.iso}
                        tabindex=${B?"0":"-1"}
                        aria-label=${Bi(M.iso,this.locale)}
                        aria-pressed=${se?"true":"false"}
                        aria-current=${b?"date":k}
                        ?disabled=${E}
                        @mouseenter=${()=>{this.mode==="range"&&this.rangeStart&&!this.rangeEnd&&!E&&(this.hoverDate=M.iso)}}
                        @keydown=${I=>this.handleGridKeyDown(I,M.iso)}
                        @click=${()=>this.selectDate(M.iso)}
                      >
                        ${M.day}
                      </button>
                    </div>
                  `})}
              </div>
            `)}
        </div>
      </div>
    `}render(){var d,u;const e=this.getMonthNames(),t=((d=ne(this.min))==null?void 0:d.year)??this.viewYear-50,i=((u=ne(this.max))==null?void 0:u.year)??this.viewYear+20,a=Math.min(t,this.viewYear-5),s=Math.max(i,this.viewYear+5),o=[];for(let h=a;h<=s;h++)o.push(h);const n=ct(this.viewYear,this.viewMonth,1);return c`
      <div part="base" class="mi-cal" @mouseleave=${()=>this.hoverDate=""}>
        <div class="mi-cal-header">
          <button
            type="button"
            class="mi-nav-btn"
            aria-label="Previous month"
            @click=${()=>this.stepMonth(-1)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          <div class="mi-jump-group">
            <select
              class="mi-select-jump"
              aria-label="Select month"
              .value=${String(this.viewMonth)}
              @change=${h=>{this.viewMonth=Number(h.target.value),this.focusedDate=xe(this.viewYear,this.viewMonth,1)}}
            >
              ${e.map((h,f)=>c`<option value=${String(f+1)} ?selected=${f+1===this.viewMonth}>${h}</option>`)}
            </select>
            <select
              class="mi-select-jump"
              aria-label="Select year"
              .value=${String(this.viewYear)}
              @change=${h=>{this.viewYear=Number(h.target.value),this.focusedDate=xe(this.viewYear,this.viewMonth,1)}}
            >
              ${o.map(h=>c`<option value=${String(h)} ?selected=${h===this.viewYear}>${h}</option>`)}
            </select>
          </div>

          <button
            type="button"
            class="mi-nav-btn"
            aria-label="Next month"
            @click=${()=>this.stepMonth(1)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>

        <span class="mi-sr-only" aria-live="polite">${e[this.viewMonth-1]} ${this.viewYear}</span>

        <div class="mi-months">
          ${this.renderMonth(this.viewYear,this.viewMonth,!1)}
          ${this.months===2?this.renderMonth(n.year,n.month,!0):k}
        </div>
      </div>
    `}},Zt.styles=K`
    :host {
      display: inline-block;
      max-width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
    }

    .mi-cal {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 14px;
      border-radius: var(--mi-radius-lg, 12px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      box-shadow: var(--mi-shadow-sm, 0 1px 3px rgba(15, 23, 42, 0.06));
      box-sizing: border-box;
      user-select: none;
    }

    :host([borderless]) .mi-cal {
      border: none;
      box-shadow: none;
      padding: 4px;
      background: transparent;
    }

    .mi-cal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .mi-nav-btn {
      width: 32px;
      height: 32px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FAFC);
      color: var(--mi-text, #0F172A);
      cursor: pointer;
      flex-shrink: 0;
      transition: border-color 120ms ease, background-color 120ms ease;
    }

    .mi-nav-btn:hover {
      border-color: var(--mi-primary, #7C3AED);
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-nav-btn:focus-visible,
    .mi-select-jump:focus-visible,
    .mi-day:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-jump-group {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
      justify-content: center;
    }

    .mi-select-jump {
      height: 32px;
      padding: 0 8px;
      border-radius: var(--mi-radius-sm, 6px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FAFC);
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.82rem;
      font-weight: 600;
      cursor: pointer;
    }

    .mi-months {
      display: flex;
      gap: 18px;
    }

    .mi-month {
      display: flex;
      flex-direction: column;
      gap: 6px;
      min-width: 244px;
    }

    .mi-month-title {
      font-size: 0.82rem;
      font-weight: 700;
      text-align: center;
      color: var(--mi-text, #0F172A);
      margin-bottom: 2px;
    }

    .mi-grid {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .mi-row {
      display: grid;
      grid-template-columns: repeat(7, minmax(32px, 1fr));
      gap: 2px;
    }

    .mi-weekday {
      height: 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.72rem;
      font-weight: 600;
      color: var(--mi-text-muted, #475569);
    }

    .mi-day {
      position: relative;
      height: 34px;
      min-width: 34px;
      border: none;
      border-radius: var(--mi-radius-md, 8px);
      background: transparent;
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.82rem;
      font-weight: 500;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      transition: background-color 110ms ease, color 110ms ease;
    }

    .mi-day:hover:not(:disabled):not(.mi-day--selected) {
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-day--outside {
      color: var(--mi-text-muted, #475569);
      font-weight: 400;
    }

    .mi-day--today:not(.mi-day--selected) {
      box-shadow: inset 0 0 0 1.5px var(--mi-primary, #7C3AED);
      font-weight: 700;
      color: var(--mi-primary-text, #6D28D9);
    }

    .mi-day--in-range {
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #5B21B6);
      border-radius: 4px;
    }

    .mi-day--selected {
      background: var(--mi-primary, #7C3AED);
      color: var(--mi-primary-fg, #FFFFFF);
      font-weight: 700;
    }

    .mi-day--range-start {
      border-radius: var(--mi-radius-md, 8px) 4px 4px var(--mi-radius-md, 8px);
    }

    .mi-day--range-end {
      border-radius: 4px var(--mi-radius-md, 8px) var(--mi-radius-md, 8px) 4px;
    }

    .mi-day--range-start.mi-day--range-end {
      border-radius: var(--mi-radius-md, 8px);
    }

    .mi-day:disabled {
      opacity: 0.32;
      cursor: not-allowed;
      text-decoration: line-through;
    }

    .mi-sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    @media (max-width: 640px) {
      .mi-month--secondary {
        display: none;
      }
      .mi-month {
        min-width: 0;
        width: 100%;
      }
      .mi-row {
        grid-template-columns: repeat(7, minmax(0, 1fr));
      }
      .mi-day {
        min-width: 0;
        width: 100%;
      }
    }

    @media (pointer: coarse) {
      .mi-nav-btn {
        width: 40px;
        height: 40px;
      }
      .mi-select-jump {
        min-height: 40px;
        font-size: 1rem;
      }
      .mi-day {
        height: 40px;
        min-width: 36px;
      }
    }
  `,Zt);l([m({type:String})],le.prototype,"mode");l([m({type:String})],le.prototype,"value");l([m({type:String,attribute:"range-start"})],le.prototype,"rangeStart");l([m({type:String,attribute:"range-end"})],le.prototype,"rangeEnd");l([m({type:Number})],le.prototype,"months");l([m({type:String})],le.prototype,"min");l([m({type:String})],le.prototype,"max");l([m({attribute:!1})],le.prototype,"disabledDates");l([m({type:Number,attribute:"week-starts-on"})],le.prototype,"weekStartsOn");l([m({type:String})],le.prototype,"locale");l([m({type:Boolean,reflect:!0})],le.prototype,"borderless");l([P()],le.prototype,"viewYear");l([P()],le.prototype,"viewMonth");l([P()],le.prototype,"focusedDate");l([P()],le.prototype,"hoverDate");function Da(r="mi-calendar"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,le)}function bn(r){const e=Di(),t=new Date,i=xe(t.getFullYear(),t.getMonth()+1,1);return r==="range"?[{label:"Today",rangeStart:e,rangeEnd:e},{label:"Last 7 days",rangeStart:De(e,-6),rangeEnd:e},{label:"Last 30 days",rangeStart:De(e,-29),rangeEnd:e},{label:"This month",rangeStart:i,rangeEnd:e}]:[{label:"Today",value:e},{label:"Tomorrow",value:De(e,1)},{label:"In 7 days",value:De(e,7)}]}var ei,ie=(ei=class extends U{constructor(){super(...arguments),this.mode="single",this.value="",this.rangeStart="",this.rangeEnd="",this.months=1,this.label="",this.placeholder="Select date",this.hint="",this.error="",this.min="",this.max="",this.disabledDates=[],this.presets=[],this.showPresets=!1,this.clearable=!1,this.disabled=!1,this.required=!1,this.open=!1,this.placement="bottom-start",this.closeOnSelect=!0,this.weekStartsOn=0,this.locale="en-US",this.triggerId=`mi-dp-${Math.random().toString(36).slice(2,8)}`,this.onOutsidePointerDown=e=>{this.open&&(e.composedPath().includes(this)||this.setOpen(!1))}}connectedCallback(){super.connectedCallback(),Da(),typeof document<"u"&&document.addEventListener("pointerdown",this.onOutsidePointerDown,!0)}disconnectedCallback(){var e,t;typeof document<"u"&&document.removeEventListener("pointerdown",this.onOutsidePointerDown,!0),(e=this.cleanupFloating)==null||e.call(this),this.cleanupFloating=void 0,(t=this.releaseOverlay)==null||t.call(this),this.releaseOverlay=void 0,super.disconnectedCallback()}updated(e){var t,i,a;e.has("open")&&(this.open?((t=this.releaseOverlay)==null||t.call(this),this.releaseOverlay=ue(()=>this.setOpen(!1,!0)),this.updateComplete.then(()=>{var n,d,u;if(!this.open||!this.isConnected)return;const s=(n=this.shadowRoot)==null?void 0:n.querySelector(".mi-trigger"),o=(d=this.shadowRoot)==null?void 0:d.querySelector(".mi-popover");s&&o&&((u=this.cleanupFloating)==null||u.call(this),this.cleanupFloating=yt(s,o,{placement:this.placement,offset:6}))})):((i=this.cleanupFloating)==null||i.call(this),this.cleanupFloating=void 0,(a=this.releaseOverlay)==null||a.call(this),this.releaseOverlay=void 0))}setOpen(e,t=!1){this.disabled&&e||this.open!==e&&(this.open=e,this.dispatchEvent(new CustomEvent("mi-open-change",{bubbles:!1,composed:!1,detail:{open:e}})),!e&&t&&this.updateComplete.then(()=>{var i,a;!this.open&&this.isConnected&&((a=(i=this.shadowRoot)==null?void 0:i.querySelector(".mi-trigger"))==null||a.focus())}))}emitChange(){this.dispatchEvent(new CustomEvent("mi-change",{bubbles:!0,composed:!0,detail:{value:this.value,rangeStart:this.rangeStart,rangeEnd:this.rangeEnd}}))}handleSingleSelect(e){e.stopPropagation(),this.value=e.detail.value,this.emitChange(),this.closeOnSelect&&this.setOpen(!1,!0)}handleRangeSelect(e){e.stopPropagation(),this.rangeStart=e.detail.start,this.rangeEnd=e.detail.end,this.emitChange(),this.closeOnSelect&&this.rangeStart&&this.rangeEnd&&this.setOpen(!1,!0)}isIsoBlocked(e){var a,s;if(!e||!ne(e))return!0;const t=(a=this.min)==null?void 0:a.trim(),i=(s=this.max)==null?void 0:s.trim();return t&&ne(t)&&e<t||i&&ne(i)&&e>i?!0:Array.isArray(this.disabledDates)&&this.disabledDates.includes(e)}isPresetDisabled(e){if(this.mode==="range"){const i=e.rangeStart??e.value??"",a=e.rangeEnd??e.value??"";return this.isIsoBlocked(i)||this.isIsoBlocked(a)}const t=e.value??e.rangeStart??"";return this.isIsoBlocked(t)}applyPreset(e){this.isPresetDisabled(e)||(this.mode==="range"?(this.rangeStart=e.rangeStart??e.value??"",this.rangeEnd=e.rangeEnd??e.value??""):this.value=e.value??e.rangeStart??"",this.emitChange(),this.closeOnSelect&&this.setOpen(!1,!0))}handleClear(){this.value="",this.rangeStart="",this.rangeEnd="",this.emitChange(),this.dispatchEvent(new CustomEvent("mi-clear",{bubbles:!0,composed:!0}))}get displayText(){return this.mode==="range"?this.rangeStart&&this.rangeEnd?`${Bi(this.rangeStart,this.locale)} – ${Bi(this.rangeEnd,this.locale)}`:this.rangeStart?`${Bi(this.rangeStart,this.locale)} – ...`:"":this.value?Bi(this.value,this.locale):""}render(){const e=this.displayText,t=!!e,i=this.presets.length>0?this.presets:this.showPresets?bn(this.mode):[],a=`${this.triggerId}-panel`;return c`
      <div part="base" class="mi-field">
        ${this.label?c`
              <label class="mi-label" for=${this.triggerId}>
                ${this.label}${this.required?c`<span class="mi-req" aria-hidden="true">*</span>`:k}
              </label>
            `:k}

        <div class="mi-trigger-wrap">
          <button
            id=${this.triggerId}
            part="trigger"
            type="button"
            class=${`mi-trigger ${this.open?"mi-trigger--open":""} ${this.error?"mi-trigger--error":""} ${this.clearable&&t?"mi-trigger--clearable":""}`}
            ?disabled=${this.disabled}
            aria-haspopup="dialog"
            aria-expanded=${this.open?"true":"false"}
            aria-controls=${this.open?a:k}
            aria-label=${this.label?k:this.placeholder}
            @click=${()=>this.setOpen(!this.open)}
          >
            <svg class="mi-cal-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
            <span class=${`mi-display ${t?"":"mi-display--placeholder"}`}>
              ${t?e:this.placeholder}
            </span>
          </button>

          ${this.clearable&&t&&!this.disabled?c`
                <button
                  type="button"
                  class="mi-clear-btn"
                  aria-label="Clear selected date"
                  @click=${()=>this.handleClear()}
                >
                  ×
                </button>
              `:k}

          <svg class="mi-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>

        ${this.error?c`<span class="mi-error" role="alert">${this.error}</span>`:this.hint?c`<span class="mi-hint">${this.hint}</span>`:k}

        ${this.open?c`
              <div id=${a} part="panel" class="mi-popover" role="dialog" aria-label=${this.label||"Date picker"}>
                ${i.length>0?c`
                      <div class="mi-presets">
                        <div class="mi-presets-title">${this.mode==="range"?"Quick Range":"Quick Select"}</div>
                        ${i.map(s=>{const o=this.isPresetDisabled(s);return c`
                            <button
                              type="button"
                              class="mi-preset-btn"
                              ?disabled=${o}
                              @click=${()=>this.applyPreset(s)}
                            >
                              ${s.label}
                            </button>
                          `})}
                      </div>
                    `:k}
                <mi-calendar
                  borderless
                  .mode=${this.mode}
                  .value=${this.value}
                  .rangeStart=${this.rangeStart}
                  .rangeEnd=${this.rangeEnd}
                  .months=${this.months}
                  .min=${this.min}
                  .max=${this.max}
                  .disabledDates=${this.disabledDates}
                  .weekStartsOn=${this.weekStartsOn}
                  .locale=${this.locale}
                  @mi-change=${s=>this.handleSingleSelect(s)}
                  @mi-range-change=${s=>this.handleRangeSelect(s)}
                ></mi-calendar>
              </div>
            `:k}
      </div>
    `}},ei.styles=K`
    :host {
      display: block;
      position: relative;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
    }

    .mi-field {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .mi-label {
      font-size: 0.8125rem;
      font-weight: 600;
      color: var(--mi-text, #0F172A);
    }

    .mi-req {
      color: var(--mi-danger, #DC2626);
      margin-left: 2px;
    }

    .mi-trigger-wrap {
      position: relative;
      display: flex;
      align-items: center;
    }

    .mi-trigger {
      width: 100%;
      min-height: 40px;
      padding: 0 36px 0 12px;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.875rem;
      text-align: left;
      cursor: pointer;
      box-sizing: border-box;
      transition: border-color 140ms ease, box-shadow 140ms ease;
    }

    .mi-trigger--clearable {
      padding-right: 60px;
    }

    .mi-trigger:hover:not(:disabled) {
      border-color: var(--mi-border-strong, #CBD5E1);
    }

    .mi-trigger:focus-visible,
    .mi-trigger--open {
      outline: none;
      border-color: var(--mi-primary, #7C3AED);
      box-shadow: 0 0 0 3px var(--mi-primary-glow, rgba(124, 58, 237, 0.2));
    }

    .mi-trigger--error {
      border-color: var(--mi-danger, #DC2626);
    }

    .mi-trigger:disabled {
      opacity: 0.55;
      cursor: not-allowed;
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-cal-icon {
      color: var(--mi-text-muted, #475569);
      flex-shrink: 0;
    }

    .mi-display {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .mi-display--placeholder {
      color: var(--mi-text-muted, #475569);
    }

    .mi-clear-btn {
      position: absolute;
      right: 30px;
      top: 50%;
      transform: translateY(-50%);
      width: 24px;
      height: 24px;
      border: none;
      border-radius: 6px;
      background: transparent;
      color: var(--mi-text-muted, #475569);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 0.95rem;
    }

    .mi-clear-btn:hover {
      background: var(--mi-surface-alt, #F1F5F9);
      color: var(--mi-text, #0F172A);
    }

    .mi-clear-btn:focus-visible,
    .mi-preset-btn:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-chevron {
      position: absolute;
      right: 10px;
      top: 50%;
      transform: translateY(-50%);
      color: var(--mi-text-muted, #475569);
      pointer-events: none;
    }

    .mi-hint {
      font-size: 0.75rem;
      color: var(--mi-text-muted, #475569);
    }

    .mi-error {
      font-size: 0.75rem;
      color: var(--mi-danger-text, #B91C1C);
      font-weight: 500;
    }

    .mi-popover {
      position: fixed;
      top: 0;
      left: 0;
      z-index: var(--mi-z-popover, 1300);
      max-width: calc(100vw - 16px);
      max-height: calc(100dvh - 24px);
      overflow: auto;
      padding: 12px;
      border-radius: var(--mi-radius-xl, 14px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      box-shadow: var(--mi-shadow-lg, 0 18px 44px rgba(15, 23, 42, 0.18));
      box-sizing: border-box;
      display: flex;
      gap: 12px;
      animation: mi-dp-in 140ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    @keyframes mi-dp-in {
      from { opacity: 0; transform: translateY(-4px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-popover { animation: none; }
    }

    .mi-presets {
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-width: 126px;
      padding-right: 12px;
      border-right: 1px solid var(--mi-border, #E2E8F0);
    }

    .mi-presets-title {
      font-size: 0.7rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--mi-text-muted, #475569);
      padding: 4px 8px;
    }

    .mi-preset-btn {
      border: none;
      border-radius: var(--mi-radius-md, 8px);
      background: transparent;
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.8125rem;
      font-weight: 500;
      text-align: left;
      padding: 7px 10px;
      cursor: pointer;
      white-space: nowrap;
      transition: background-color 110ms ease;
    }

    .mi-preset-btn:hover:not(:disabled) {
      background: var(--mi-surface-alt, #F1F5F9);
      color: var(--mi-primary-text, #6D28D9);
    }

    .mi-preset-btn:disabled {
      opacity: 0.42;
      cursor: not-allowed;
    }

    @media (max-width: 640px) {
      .mi-popover {
        flex-direction: column;
      }
      .mi-presets {
        flex-direction: row;
        flex-wrap: wrap;
        border-right: none;
        border-bottom: 1px solid var(--mi-border, #E2E8F0);
        padding-right: 0;
        padding-bottom: 10px;
      }
      .mi-presets-title {
        width: 100%;
      }
      .mi-preset-btn {
        background: var(--mi-surface, #F8FAFC);
        border: 1px solid var(--mi-border, #E2E8F0);
      }
    }

    @media (pointer: coarse) {
      .mi-trigger {
        min-height: 44px;
        font-size: 1rem;
      }
      .mi-clear-btn {
        width: 32px;
        height: 32px;
      }
    }
  `,ei);l([m({type:String})],ie.prototype,"mode");l([m({type:String})],ie.prototype,"value");l([m({type:String,attribute:"range-start"})],ie.prototype,"rangeStart");l([m({type:String,attribute:"range-end"})],ie.prototype,"rangeEnd");l([m({type:Number})],ie.prototype,"months");l([m({type:String})],ie.prototype,"label");l([m({type:String})],ie.prototype,"placeholder");l([m({type:String})],ie.prototype,"hint");l([m({type:String})],ie.prototype,"error");l([m({type:String})],ie.prototype,"min");l([m({type:String})],ie.prototype,"max");l([m({attribute:!1})],ie.prototype,"disabledDates");l([m({attribute:!1})],ie.prototype,"presets");l([m({type:Boolean,attribute:"show-presets"})],ie.prototype,"showPresets");l([m({type:Boolean})],ie.prototype,"clearable");l([m({type:Boolean})],ie.prototype,"disabled");l([m({type:Boolean})],ie.prototype,"required");l([m({type:Boolean,reflect:!0})],ie.prototype,"open");l([m({type:String})],ie.prototype,"placement");l([m({type:Boolean,attribute:"close-on-select"})],ie.prototype,"closeOnSelect");l([m({type:Number,attribute:"week-starts-on"})],ie.prototype,"weekStartsOn");l([m({type:String})],ie.prototype,"locale");l([P()],ie.prototype,"triggerId");function ps(r="mi-date-picker"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,ie)}var ti,Ve=(ti=class extends U{constructor(){super(...arguments),this.open=!1,this.title="",this.description="",this.size="md",this.placement="center",this.closable=!0,this.closeOnBackdrop=!0,this.closeOnEscape=!0}updated(e){var t,i,a;e.has("open")&&(this.open?((t=this.releaseOverlay)==null||t.call(this),this.closeOnEscape&&(this.releaseOverlay=ue(()=>this.requestClose("escape"))),this.updateComplete.then(()=>{var o,n;if(!this.open||!this.isConnected)return;const s=(o=this.shadowRoot)==null?void 0:o.querySelector(".mi-panel");s&&((n=this.releaseFocusTrap)==null||n.call(this),this.releaseFocusTrap=Aa(s))})):((i=this.releaseOverlay)==null||i.call(this),this.releaseOverlay=void 0,(a=this.releaseFocusTrap)==null||a.call(this),this.releaseFocusTrap=void 0))}disconnectedCallback(){var e,t;(e=this.releaseOverlay)==null||e.call(this),this.releaseOverlay=void 0,(t=this.releaseFocusTrap)==null||t.call(this),super.disconnectedCallback()}requestClose(e){this.open=!1,this.dispatchEvent(new CustomEvent("mi-close",{bubbles:!1,composed:!1,detail:{reason:e}}))}render(){return this.open?c`
      <div
        part="overlay"
        class=${`mi-overlay mi-overlay--${this.placement}`}
        @click=${e=>{this.closeOnBackdrop&&e.target===e.currentTarget&&this.requestClose("backdrop")}}
      >
        <div
          part="base"
          class=${`mi-panel mi-panel--${this.size}`}
          role="dialog"
          aria-modal="true"
          aria-label=${this.title||"Dialog"}
        >
          <div part="header" class="mi-header">
            <div class="mi-title-wrap">
              ${this.title?c`<h2 class="mi-title">${this.title}</h2>`:c`<slot name="header"></slot>`}
              ${this.description?c`<p class="mi-desc">${this.description}</p>`:null}
            </div>
            ${this.closable?c`
                  <button
                    type="button"
                    class="mi-close"
                    aria-label="Close dialog"
                    @click=${()=>this.requestClose("close-button")}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  </button>
                `:null}
          </div>

          <div part="body" class="mi-body">
            <slot></slot>
          </div>

          <div part="footer" class="mi-footer">
            <slot name="footer"></slot>
          </div>
        </div>
      </div>
    `:null}},ti.styles=K`
    :host {
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    .mi-overlay {
      position: fixed;
      inset: 0;
      z-index: var(--mi-z-dialog, 1500);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      background: rgba(7, 11, 20, 0.58);
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
      animation: mi-fade-in 160ms ease;
    }

    .mi-panel {
      width: 100%;
      max-height: calc(100vh - 40px);
      display: flex;
      flex-direction: column;
      border-radius: var(--mi-radius-xl, 16px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text, #0F172A);
      box-shadow: var(--mi-shadow-lg, 0 20px 50px rgba(0, 0, 0, 0.28));
      overflow: hidden;
      animation: mi-spring-in 210ms cubic-bezier(0.2, 0.9, 0.3, 1.08);
    }

    .mi-overlay--center { align-items: center; justify-content: center; }
    .mi-overlay--top { align-items: flex-start; justify-content: center; }
    .mi-overlay--bottom { align-items: flex-end; justify-content: center; }
    .mi-overlay--top-right { align-items: flex-start; justify-content: flex-end; }
    .mi-overlay--top-left { align-items: flex-start; justify-content: flex-start; }
    .mi-overlay--bottom-right { align-items: flex-end; justify-content: flex-end; }
    .mi-overlay--bottom-left { align-items: flex-end; justify-content: flex-start; }

    .mi-panel--sm { max-width: 400px; }
    .mi-panel--md { max-width: 540px; }
    .mi-panel--lg { max-width: 740px; }
    .mi-panel--xl { max-width: 960px; }

    .mi-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 16px;
      padding: 18px 20px 14px;
      border-bottom: 1px solid var(--mi-border, #E2E8F0);
    }

    .mi-title-wrap {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .mi-title {
      margin: 0;
      font-size: 1.0625rem;
      font-weight: 700;
      line-height: 1.3;
    }

    .mi-desc {
      margin: 0;
      font-size: 0.8125rem;
      color: var(--mi-text-muted, #64748B);
    }

    .mi-close {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 30px;
      height: 30px;
      border: none;
      border-radius: 8px;
      background: transparent;
      color: var(--mi-text-muted, #64748B);
      cursor: pointer;
      flex-shrink: 0;
      transition: background-color 140ms ease, color 140ms ease;
    }

    .mi-close:hover {
      background: var(--mi-surface-alt, #F1F5F9);
      color: var(--mi-text, #0F172A);
    }

    .mi-close:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-body {
      padding: 18px 20px;
      overflow-y: auto;
      font-size: 0.875rem;
      line-height: 1.6;
      color: var(--mi-text-secondary, #334155);
    }

    .mi-footer {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 10px;
      padding: 14px 20px;
      border-top: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FBFF);
    }

    @keyframes mi-fade-in {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes mi-spring-in {
      from { opacity: 0; transform: scale(0.94) translateY(8px); }
      to { opacity: 1; transform: scale(1) translateY(0); }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-overlay,
      .mi-panel {
        animation: none;
      }
    }
  `,ti);l([m({type:Boolean,reflect:!0})],Ve.prototype,"open");l([m({type:String})],Ve.prototype,"title");l([m({type:String})],Ve.prototype,"description");l([m({type:String,reflect:!0})],Ve.prototype,"size");l([m({type:String,reflect:!0})],Ve.prototype,"placement");l([m({type:Boolean})],Ve.prototype,"closable");l([m({type:Boolean,attribute:"close-on-backdrop"})],Ve.prototype,"closeOnBackdrop");l([m({type:Boolean,attribute:"close-on-escape"})],Ve.prototype,"closeOnEscape");function us(r="mi-dialog"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,Ve)}var ii,Ue=(ii=class extends U{constructor(){super(...arguments),this.open=!1,this.side="right",this.size="md",this.title="",this.description="",this.closable=!0,this.closeOnBackdrop=!0,this.closeOnEscape=!0}updated(e){var t,i,a;e.has("open")&&(this.open?((t=this.releaseOverlay)==null||t.call(this),this.closeOnEscape&&(this.releaseOverlay=ue(()=>this.requestClose("escape"))),this.updateComplete.then(()=>{var o,n;if(!this.open||!this.isConnected)return;const s=(o=this.shadowRoot)==null?void 0:o.querySelector(".mi-sheet");s&&((n=this.releaseFocusTrap)==null||n.call(this),this.releaseFocusTrap=Aa(s))})):((i=this.releaseOverlay)==null||i.call(this),this.releaseOverlay=void 0,(a=this.releaseFocusTrap)==null||a.call(this),this.releaseFocusTrap=void 0))}disconnectedCallback(){var e,t;(e=this.releaseOverlay)==null||e.call(this),this.releaseOverlay=void 0,(t=this.releaseFocusTrap)==null||t.call(this),super.disconnectedCallback()}requestClose(e){this.open=!1,this.dispatchEvent(new CustomEvent("mi-close",{bubbles:!1,composed:!1,detail:{reason:e}}))}render(){return this.open?c`
      <div
        part="backdrop"
        class=${`mi-backdrop mi-backdrop--${this.side}`}
        @click=${e=>{this.closeOnBackdrop&&e.target===e.currentTarget&&this.requestClose("backdrop")}}
      >
        <aside
          part="base"
          class=${`mi-sheet mi-sheet--${this.side} mi-size--${this.size}`}
          role="dialog"
          aria-modal="true"
          aria-label=${this.title||"Drawer"}
        >
          <div part="header" class="mi-header">
            <div>
              ${this.title?c`<h2 class="mi-title">${this.title}</h2>`:c`<slot name="header"></slot>`}
              ${this.description?c`<p class="mi-desc">${this.description}</p>`:null}
            </div>
            ${this.closable?c`
                  <button type="button" class="mi-close" aria-label="Close drawer" @click=${()=>this.requestClose("close-button")}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  </button>
                `:null}
          </div>
          <div part="body" class="mi-body"><slot></slot></div>
          <div part="footer" class="mi-footer"><slot name="footer"></slot></div>
        </aside>
      </div>
    `:null}},ii.styles=K`
    :host {
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    .mi-backdrop {
      position: fixed;
      inset: 0;
      z-index: var(--mi-z-drawer, 1400);
      display: flex;
      background: rgba(7, 11, 20, 0.56);
      backdrop-filter: blur(5px);
      -webkit-backdrop-filter: blur(5px);
      animation: mi-drawer-fade 160ms ease;
    }

    .mi-backdrop--right { justify-content: flex-end; align-items: stretch; }
    .mi-backdrop--left { justify-content: flex-start; align-items: stretch; }
    .mi-backdrop--top { justify-content: stretch; align-items: flex-start; }
    .mi-backdrop--bottom { justify-content: stretch; align-items: flex-end; }

    .mi-sheet {
      display: flex;
      flex-direction: column;
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text, #0F172A);
      border: 1px solid var(--mi-border, #E2E8F0);
      box-shadow: var(--mi-shadow-lg, 0 20px 56px rgba(0, 0, 0, 0.3));
      overflow: hidden;
      box-sizing: border-box;
    }

    .mi-sheet--right {
      height: 100vh;
      height: 100dvh;
      max-width: 92vw;
      border-right: none;
      border-radius: var(--mi-radius-xl, 16px) 0 0 var(--mi-radius-xl, 16px);
      animation: mi-slide-right 220ms cubic-bezier(0.2, 0.9, 0.25, 1);
    }

    .mi-sheet--left {
      height: 100vh;
      height: 100dvh;
      max-width: 92vw;
      border-left: none;
      border-radius: 0 var(--mi-radius-xl, 16px) var(--mi-radius-xl, 16px) 0;
      animation: mi-slide-left 220ms cubic-bezier(0.2, 0.9, 0.25, 1);
    }

    .mi-sheet--top {
      width: 100vw;
      max-height: 85vh;
      max-height: 85dvh;
      border-top: none;
      border-radius: 0 0 var(--mi-radius-xl, 16px) var(--mi-radius-xl, 16px);
      animation: mi-slide-top 220ms cubic-bezier(0.2, 0.9, 0.25, 1);
    }

    .mi-sheet--bottom {
      width: 100vw;
      max-height: 85vh;
      max-height: 85dvh;
      border-bottom: none;
      border-radius: var(--mi-radius-xl, 16px) var(--mi-radius-xl, 16px) 0 0;
      animation: mi-slide-bottom 220ms cubic-bezier(0.2, 0.9, 0.25, 1);
    }

    .mi-sheet--right.mi-size--sm, .mi-sheet--left.mi-size--sm { width: 320px; }
    .mi-sheet--right.mi-size--md, .mi-sheet--left.mi-size--md { width: 440px; }
    .mi-sheet--right.mi-size--lg, .mi-sheet--left.mi-size--lg { width: 640px; }
    .mi-sheet--right.mi-size--xl, .mi-sheet--left.mi-size--xl { width: 880px; }
    .mi-sheet--right.mi-size--full, .mi-sheet--left.mi-size--full { width: 100%; max-width: 100%; border-radius: 0; }

    .mi-sheet--top.mi-size--sm, .mi-sheet--bottom.mi-size--sm { height: 240px; }
    .mi-sheet--top.mi-size--md, .mi-sheet--bottom.mi-size--md { height: 380px; }
    .mi-sheet--top.mi-size--lg, .mi-sheet--bottom.mi-size--lg { height: 540px; }
    .mi-sheet--top.mi-size--xl, .mi-sheet--bottom.mi-size--xl { height: 72vh; height: 72dvh; }
    .mi-sheet--top.mi-size--full, .mi-sheet--bottom.mi-size--full { height: 100vh; height: 100dvh; max-height: 100vh; max-height: 100dvh; border-radius: 0; }

    .mi-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 14px;
      padding: 18px 20px 14px;
      border-bottom: 1px solid var(--mi-border, #E2E8F0);
    }

    .mi-sheet--right .mi-header,
    .mi-sheet--left .mi-header,
    .mi-sheet--top .mi-header {
      padding-top: calc(18px + env(safe-area-inset-top, 0px));
    }

    .mi-title {
      margin: 0;
      font-size: 1.05rem;
      font-weight: 700;
    }

    .mi-desc {
      margin: 4px 0 0;
      font-size: 0.8125rem;
      color: var(--mi-text-muted, #64748B);
    }

    .mi-close {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border: none;
      border-radius: 8px;
      background: transparent;
      color: var(--mi-text-muted, #64748B);
      cursor: pointer;
    }

    .mi-close:hover {
      background: var(--mi-surface-alt, #F1F5F9);
      color: var(--mi-text, #0F172A);
    }

    .mi-close:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-body {
      flex: 1;
      padding: 18px 20px;
      overflow-y: auto;
      font-size: 0.875rem;
      line-height: 1.6;
      color: var(--mi-text-secondary, #334155);
    }

    .mi-footer {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 10px;
      padding: 14px 20px calc(14px + env(safe-area-inset-bottom, 0px));
      border-top: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FBFF);
    }

    @media (pointer: coarse) {
      .mi-close {
        width: 44px;
        height: 44px;
      }
    }

    @keyframes mi-drawer-fade { from { opacity: 0; } to { opacity: 1; } }
    @keyframes mi-slide-right { from { transform: translateX(100%); } to { transform: translateX(0); } }
    @keyframes mi-slide-left { from { transform: translateX(-100%); } to { transform: translateX(0); } }
    @keyframes mi-slide-top { from { transform: translateY(-100%); } to { transform: translateY(0); } }
    @keyframes mi-slide-bottom { from { transform: translateY(100%); } to { transform: translateY(0); } }

    @media (prefers-reduced-motion: reduce) {
      .mi-backdrop, .mi-sheet { animation: none; }
    }
  `,ii);l([m({type:Boolean,reflect:!0})],Ue.prototype,"open");l([m({type:String,reflect:!0})],Ue.prototype,"side");l([m({type:String,reflect:!0})],Ue.prototype,"size");l([m({type:String})],Ue.prototype,"title");l([m({type:String})],Ue.prototype,"description");l([m({type:Boolean})],Ue.prototype,"closable");l([m({type:Boolean,attribute:"close-on-backdrop"})],Ue.prototype,"closeOnBackdrop");l([m({type:Boolean,attribute:"close-on-escape"})],Ue.prototype,"closeOnEscape");function hs(r="mi-drawer"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,Ue)}var gs=K`
  .mi-menu {
    position: fixed;
    top: 0;
    left: 0;
    min-width: 210px;
    max-width: min(320px, calc(100vw - 16px));
    max-height: min(380px, calc(100dvh - 24px));
    overflow-y: auto;
    padding: 6px;
    border-radius: var(--mi-radius-lg, 12px);
    border: 1px solid var(--mi-border, #E2E8F0);
    background: var(--mi-background, #FFFFFF);
    color: var(--mi-text, #0F172A);
    box-shadow: var(--mi-shadow-lg, 0 14px 36px rgb(15 23 42 / 16%));
    z-index: var(--mi-z-popover, 1300);
    outline: none;
    box-sizing: border-box;
    animation: mi-menu-in 120ms cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  @keyframes mi-menu-in {
    from { opacity: 0; transform: translateY(-4px) scale(0.98); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }

  @media (prefers-reduced-motion: reduce) {
    .mi-menu { animation: none; }
  }

  .mi-menu-label {
    padding: 6px 10px 4px;
    font-size: 0.7rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--mi-text-muted, #475569);
  }

  .mi-menu-sep {
    height: 1px;
    margin: 5px 4px;
    background: var(--mi-border, #E2E8F0);
  }

  .mi-menu-item {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 8px 10px;
    min-height: 36px;
    border: none;
    border-radius: var(--mi-radius-md, 8px);
    background: transparent;
    color: var(--mi-text, #0F172A);
    font-family: inherit;
    font-size: 0.84rem;
    font-weight: 500;
    text-align: left;
    cursor: pointer;
    box-sizing: border-box;
    transition: background-color 110ms ease, color 110ms ease;
  }

  .mi-menu-item:hover:not(:disabled),
  .mi-menu-item:focus-visible:not(:disabled),
  .mi-menu-item--active:not(:disabled) {
    background: var(--mi-surface-alt, #F1F5F9);
    outline: none;
  }

  .mi-menu-item:focus-visible {
    box-shadow: inset 0 0 0 2px var(--mi-focus-ring, #A78BFA);
  }

  .mi-menu-item--danger {
    color: var(--mi-danger-text, #B91C1C);
  }

  .mi-menu-item--danger:hover:not(:disabled),
  .mi-menu-item--danger:focus-visible:not(:disabled) {
    background: var(--mi-danger-bg, #FEE2E2);
  }

  .mi-menu-item:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  .mi-menu-left {
    display: flex;
    align-items: center;
    gap: 9px;
    min-width: 0;
    flex: 1;
  }

  .mi-menu-text {
    display: flex;
    flex-direction: column;
    gap: 1px;
    min-width: 0;
  }

  .mi-menu-title {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .mi-menu-desc {
    font-size: 0.72rem;
    font-weight: 400;
    color: var(--mi-text-muted, #475569);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .mi-menu-check {
    width: 15px;
    height: 15px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 4px;
    border: 1.5px solid var(--mi-border-strong, #CBD5E1);
    color: var(--mi-primary-fg, #FFFFFF);
    flex-shrink: 0;
  }

  .mi-menu-check--on {
    border-color: var(--mi-primary, #7C3AED);
    background: var(--mi-primary, #7C3AED);
  }

  .mi-menu-kbd {
    font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
    font-size: 0.7rem;
    padding: 1px 5px;
    border-radius: 5px;
    border: 1px solid var(--mi-border, #E2E8F0);
    background: var(--mi-surface, #F8FAFC);
    color: var(--mi-text-muted, #475569);
    flex-shrink: 0;
  }

  .mi-menu-sub {
    padding-left: 14px;
    margin-top: 2px;
    border-left: 2px solid var(--mi-border, #E2E8F0);
    margin-left: 14px;
  }

  @media (pointer: coarse) {
    .mi-menu-item {
      min-height: 44px;
      padding: 10px 12px;
    }
  }
`;function Ia(r,e){let t;return{items:r.map(a=>{if(a.id===e){const s={...a,checked:!a.checked};return t=s,s}if(Array.isArray(a.children)&&a.children.length>0){const s=Ia(a.children,e);if(s.updatedItem)return t=s.updatedItem,{...a,children:s.items}}return a}),updatedItem:t}}function za(r,e){return r.map(t=>{const i=t.type??"item";if(i==="separator")return c`<div class="mi-menu-sep" role="separator"></div>`;if(i==="label")return c`<div class="mi-menu-label" role="presentation">${t.label}</div>`;const a=Array.isArray(t.children)&&t.children.length>0,s=a&&e.expandedSubId===t.id,o=i==="checkbox";return c`
      <div>
        <button
          part="item"
          type="button"
          class=${`mi-menu-item ${t.danger?"mi-menu-item--danger":""}`}
          role=${o?"menuitemcheckbox":"menuitem"}
          aria-checked=${o?t.checked?"true":"false":k}
          aria-expanded=${a?s?"true":"false":k}
          ?disabled=${!!t.disabled}
          @click=${()=>a?e.onToggleSub(t.id):e.onSelect(t)}
        >
          <span class="mi-menu-left">
            ${o?c`<span class=${`mi-menu-check ${t.checked?"mi-menu-check--on":""}`} aria-hidden="true">
                  ${t.checked?c`<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`:null}
                </span>`:null}
            <span class="mi-menu-text">
              <span class="mi-menu-title">${t.label??t.id}</span>
              ${t.description?c`<span class="mi-menu-desc">${t.description}</span>`:null}
            </span>
          </span>
          ${a?c`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style=${`transform: rotate(${s?"90deg":"0deg"}); transition: transform 120ms ease;`} aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`:t.shortcut?c`<kbd class="mi-menu-kbd">${t.shortcut}</kbd>`:null}
        </button>
        ${s?c`<div class="mi-menu-sub" role="group">
              ${za(t.children,{expandedSubId:"",onSelect:e.onSelect,onToggleSub:()=>{}})}
            </div>`:null}
      </div>
    `})}function fs(r,e){var s,o,n,d;if(!e)return;const t=Array.from(e.querySelectorAll("button.mi-menu-item:not(:disabled)"));if(t.length===0)return;const i=e.getRootNode().activeElement,a=t.indexOf(i);if(r.key==="ArrowDown")r.preventDefault(),(s=t[(a+1)%t.length])==null||s.focus();else if(r.key==="ArrowUp")r.preventDefault(),(o=t[a<=0?t.length-1:a-1])==null||o.focus();else if(r.key==="Home")r.preventDefault(),(n=t[0])==null||n.focus();else if(r.key==="End")r.preventDefault(),(d=t[t.length-1])==null||d.focus();else if(r.key.length===1&&!r.ctrlKey&&!r.metaKey&&!r.altKey){const u=r.key.toLowerCase(),h=t.find((f,v)=>{var w;return v>a&&((w=f.textContent)==null?void 0:w.trim().toLowerCase().startsWith(u))})??t.find(f=>{var v;return(v=f.textContent)==null?void 0:v.trim().toLowerCase().startsWith(u)});h==null||h.focus()}}var ai,He=(ai=class extends U{constructor(){super(...arguments),this.items=[],this.open=!1,this.placement="bottom-start",this.offset=6,this.disabled=!1,this.closeOnSelect=!0,this.label="Actions menu",this.expandedSubId="",this.previouslyFocused=null,this.onOutsidePointerDown=e=>{this.open&&(e.composedPath().includes(this)||this.setOpen(!1,!1))},this.handleSelect=e=>{if(e.disabled)return;let t=e,i=e.checked;if(e.type==="checkbox"){const s=Ia(this.items??[],e.id);this.items=s.items,s.updatedItem&&(t=s.updatedItem,i=s.updatedItem.checked)}const a={id:t.id,item:t,checked:i};this.dispatchEvent(new CustomEvent("mi-select",{bubbles:!0,composed:!0,detail:a})),this.closeOnSelect&&e.type!=="checkbox"&&this.setOpen(!1,!0)},this.handleKeyDown=e=>{var i;if(!this.open)return;const t=((i=this.shadowRoot)==null?void 0:i.querySelector(".mi-menu"))??null;fs(e,t)}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&document.addEventListener("pointerdown",this.onOutsidePointerDown,!0)}disconnectedCallback(){typeof document<"u"&&document.removeEventListener("pointerdown",this.onOutsidePointerDown,!0),this.teardownOpen(),super.disconnectedCallback()}updated(e){(e.has("open")||e.has("placement")||e.has("offset"))&&(this.open?this.setupOpen():this.teardownOpen())}setupOpen(){this.teardownOpen(),this.expandedSubId="",typeof document<"u"&&(this.previouslyFocused=document.activeElement),this.releaseOverlay=ue(()=>this.setOpen(!1,!0)),this.updateComplete.then(()=>{var i,a,s;if(!this.open||!this.isConnected)return;const e=(i=this.shadowRoot)==null?void 0:i.querySelector(".mi-trigger-wrap"),t=(a=this.shadowRoot)==null?void 0:a.querySelector(".mi-menu");e&&t&&(this.cleanupFloating=yt(e,t,{placement:this.placement,offset:this.offset}),(s=t.querySelector("button.mi-menu-item:not(:disabled)"))==null||s.focus())})}teardownOpen(){var e,t;(e=this.cleanupFloating)==null||e.call(this),this.cleanupFloating=void 0,(t=this.releaseOverlay)==null||t.call(this),this.releaseOverlay=void 0}setOpen(e,t=!1){var i,a,s;if(!(this.disabled&&e)&&this.open!==e&&(this.open=e,this.dispatchEvent(new CustomEvent("mi-open-change",{bubbles:!1,composed:!1,detail:{open:e}})),!e&&t)){const o=(i=this.shadowRoot)==null?void 0:i.querySelector('slot[name="trigger"]'),n=o==null?void 0:o.assignedElements({flatten:!0})[0],d=(a=n==null?void 0:n.matches)!=null&&a.call(n,"mi-button, button, a[href], [tabindex]")?n:(n==null?void 0:n.querySelector("mi-button, button, a[href], [tabindex]"))??this.previouslyFocused;(s=d==null?void 0:d.focus)==null||s.call(d),this.previouslyFocused=null}}render(){return c`
      <span
        class="mi-trigger-wrap"
        part="trigger"
        @click=${()=>!this.disabled&&this.setOpen(!this.open,!1)}
      >
        <slot name="trigger"></slot>
      </span>

      ${this.open?c`
            <div
              part="menu"
              class="mi-menu"
              role="menu"
              aria-label=${this.label}
              tabindex="-1"
              @keydown=${this.handleKeyDown}
            >
              ${za(this.items??[],{expandedSubId:this.expandedSubId,onSelect:this.handleSelect,onToggleSub:e=>{this.expandedSubId=this.expandedSubId===e?"":e}})}
            </div>
          `:null}
    `}},ai.styles=[gs,K`
      :host {
        display: inline-block;
        font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      }

      .mi-trigger-wrap {
        display: inline-flex;
        align-items: center;
      }
    `],ai);l([m({type:Array})],He.prototype,"items");l([m({type:Boolean,reflect:!0})],He.prototype,"open");l([m({type:String})],He.prototype,"placement");l([m({type:Number})],He.prototype,"offset");l([m({type:Boolean,reflect:!0})],He.prototype,"disabled");l([m({type:Boolean,attribute:"close-on-select"})],He.prototype,"closeOnSelect");l([m({type:String})],He.prototype,"label");l([P()],He.prototype,"expandedSubId");function bs(r="mi-dropdown-menu"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,He)}var ri,Ee=(ri=class extends U{constructor(){super(...arguments),this.label="",this.accept="",this.multiple=!1,this.maxSizeMb=10,this.hint="Drag & drop files here, or click to browse",this.disabled=!1,this.dragging=!1,this.items=[],this.validationError=""}formatBytes(e){return e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}addFiles(e){if(!e||this.disabled)return;this.validationError="";const t=this.maxSizeMb*1024*1024,i=[];for(const a of Array.from(e)){if(a.size>t){this.validationError=`${a.name} exceeds the ${this.maxSizeMb} MB limit.`;continue}i.push({name:a.name,size:a.size,type:a.type,file:a})}i.length!==0&&(this.items=this.multiple?[...this.items,...i]:[i[0]],this.emitFiles())}removeIndex(e){this.items=this.items.filter((t,i)=>i!==e),this.emitFiles()}emitFiles(){this.dispatchEvent(new CustomEvent("mi-files-change",{bubbles:!0,composed:!0,detail:{files:this.items.map(e=>e.file),items:this.items}}))}openPicker(){var e,t;this.disabled||(t=(e=this.shadowRoot)==null?void 0:e.querySelector('input[type="file"]'))==null||t.click()}render(){return c`
      <div part="base">
        ${this.label?c`<label class="mi-label">${this.label}</label>`:null}
        <div
          part="dropzone"
          class=${`mi-zone ${this.dragging?"mi-zone--drag":""} ${this.disabled?"mi-zone--disabled":""}`}
          role="button"
          tabindex=${this.disabled?"-1":"0"}
          @click=${this.openPicker}
          @keydown=${e=>{(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.openPicker())}}
          @dragover=${e=>{e.preventDefault(),this.disabled||(this.dragging=!0)}}
          @dragleave=${()=>this.dragging=!1}
          @drop=${e=>{var t;e.preventDefault(),this.dragging=!1,this.addFiles(((t=e.dataTransfer)==null?void 0:t.files)??null)}}
        >
          <span class="mi-icon-box" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
          </span>
          <div class="mi-title">${this.hint}</div>
          <div class="mi-hint">
            ${this.accept?`Accepted: ${this.accept} · `:""}Max ${this.maxSizeMb} MB${this.multiple?" per file":""}
          </div>
          <input
            type="file"
            accept=${this.accept}
            ?multiple=${this.multiple}
            ?disabled=${this.disabled}
            @change=${e=>{const t=e.target;this.addFiles(t.files),t.value=""}}
          />
        </div>

        ${this.validationError?c`<p class="mi-error" role="alert">${this.validationError}</p>`:null}

        ${this.items.length>0?c`
              <div class="mi-list">
                ${this.items.map((e,t)=>c`
                    <div class="mi-file">
                      <div class="mi-file-meta">
                        <span class="mi-file-name">${e.name}</span>
                        <span class="mi-file-size">${this.formatBytes(e.size)}</span>
                      </div>
                      <button type="button" class="mi-remove" aria-label=${`Remove ${e.name}`} @click=${()=>this.removeIndex(t)}>
                        ×
                      </button>
                    </div>
                  `)}
              </div>
            `:null}
      </div>
    `}},ri.styles=K`
    :host {
      display: block;
      width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
    }

    .mi-label {
      display: block;
      font-size: 0.8125rem;
      font-weight: 600;
      margin-bottom: 6px;
    }

    .mi-zone {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 26px 18px;
      border-radius: var(--mi-radius-lg, 14px);
      border: 1.5px dashed var(--mi-border-strong, #CBD5E1);
      background: var(--mi-surface, #F8FBFF);
      text-align: center;
      cursor: pointer;
      transition: border-color 150ms ease, background-color 150ms ease;
    }

    .mi-zone:hover,
    .mi-zone--drag {
      border-color: var(--mi-primary, #7C3AED);
      background: color-mix(in srgb, var(--mi-primary-soft, #EDE9FE) 45%, var(--mi-surface, #F8FBFF));
    }

    .mi-zone--disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }

    .mi-icon-box {
      width: 42px;
      height: 42px;
      border-radius: 12px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, var(--mi-primary, #6D28D9));
    }

    .mi-title {
      font-size: 0.875rem;
      font-weight: 600;
    }

    .mi-hint {
      font-size: 0.78rem;
      color: var(--mi-text-muted, #64748B);
    }

    input[type='file'] {
      display: none;
    }

    .mi-error {
      margin: 8px 0 0;
      font-size: 0.78rem;
      color: var(--mi-danger-text, #B91C1C);
    }

    .mi-list {
      margin-top: 12px;
      display: grid;
      gap: 8px;
    }

    .mi-file {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 9px 12px;
      border-radius: var(--mi-radius-md, 10px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      font-size: 0.8125rem;
    }

    .mi-file-meta {
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .mi-file-name {
      font-weight: 600;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .mi-file-size {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.72rem;
      color: var(--mi-text-muted, #64748B);
    }

    .mi-remove {
      border: none;
      background: transparent;
      color: var(--mi-text-muted, #64748B);
      width: 26px;
      height: 26px;
      border-radius: 6px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .mi-remove:hover {
      background: var(--mi-danger-bg, #FEE2E2);
      color: var(--mi-danger-text, #B91C1C);
    }
  `,ri);l([m({type:String})],Ee.prototype,"label");l([m({type:String})],Ee.prototype,"accept");l([m({type:Boolean})],Ee.prototype,"multiple");l([m({type:Number,attribute:"max-size-mb"})],Ee.prototype,"maxSizeMb");l([m({type:String})],Ee.prototype,"hint");l([m({type:Boolean})],Ee.prototype,"disabled");l([P()],Ee.prototype,"dragging");l([P()],Ee.prototype,"items");l([P()],Ee.prototype,"validationError");function vs(r="mi-file-upload"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,Ee)}var si,kt=(si=class extends U{constructor(){super(...arguments),this.placement="bottom",this.openDelay=160,this.closeDelay=200,this.width="290px",this.isOpen=!1,this.timer=null}disconnectedCallback(){this.clearTimer(),super.disconnectedCallback()}clearTimer(){this.timer!==null&&(window.clearTimeout(this.timer),this.timer=null)}scheduleOpen(){this.clearTimer(),this.timer=window.setTimeout(()=>{this.isOpen=!0,this.dispatchEvent(new CustomEvent("mi-open-change",{bubbles:!0,composed:!0,detail:{open:!0}}))},this.openDelay)}scheduleClose(){this.clearTimer(),this.timer=window.setTimeout(()=>{this.isOpen=!1,this.dispatchEvent(new CustomEvent("mi-open-change",{bubbles:!0,composed:!0,detail:{open:!1}}))},this.closeDelay)}render(){return c`
      <span
        class="mi-trigger"
        part="trigger"
        @mouseenter=${this.scheduleOpen}
        @mouseleave=${this.scheduleClose}
        @focusin=${this.scheduleOpen}
        @focusout=${this.scheduleClose}
      >
        <slot></slot>
      </span>
      ${this.isOpen?c`
            <div
              part="content"
              class=${`mi-popover mi-popover--${this.placement}`}
              style=${`width: ${this.width};`}
              role="dialog"
              @mouseenter=${this.scheduleOpen}
              @mouseleave=${this.scheduleClose}
            >
              <slot name="content"></slot>
            </div>
          `:null}
    `}},si.styles=K`
    :host {
      position: relative;
      display: inline-block;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    .mi-trigger {
      display: inline-flex;
      align-items: center;
      cursor: pointer;
    }

    .mi-popover {
      position: absolute;
      z-index: var(--mi-z-popover, 1300);
      min-width: 240px;
      max-width: 340px;
      padding: 14px 16px;
      border-radius: var(--mi-radius-lg, 14px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text, #0F172A);
      box-shadow: var(--mi-shadow-lg, 0 16px 40px rgba(15, 23, 42, 0.22));
      font-size: 0.84rem;
      line-height: 1.5;
      animation: mi-hc-in 160ms cubic-bezier(0.2, 0.9, 0.25, 1);
    }

    .mi-popover--bottom { top: calc(100% + 10px); left: 50%; transform: translateX(-50%); }
    .mi-popover--top { bottom: calc(100% + 10px); left: 50%; transform: translateX(-50%); }
    .mi-popover--right { left: calc(100% + 10px); top: 50%; transform: translateY(-50%); }
    .mi-popover--left { right: calc(100% + 10px); top: 50%; transform: translateY(-50%); }

    @keyframes mi-hc-in {
      from { opacity: 0; filter: blur(2px); }
      to { opacity: 1; filter: blur(0); }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-popover { animation: none; }
    }
  `,si);l([m({type:String,reflect:!0})],kt.prototype,"placement");l([m({type:Number,attribute:"open-delay"})],kt.prototype,"openDelay");l([m({type:Number,attribute:"close-delay"})],kt.prototype,"closeDelay");l([m({type:String})],kt.prototype,"width");l([P()],kt.prototype,"isOpen");function ys(r="mi-hover-card"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,kt)}var vn=["profile","settings","login","logout","lock","unlock","shield","eye","eye-off","search","bell","check","close","plus","minus","trash","edit","copy","download","upload","sparkles","chart","table","moon","sun","home","folder","mail","calendar","filter","sliders","chevron-right","chevron-down","arrow-right","info","warning","error","external-link"],gr={profile:Q`<circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 0 0-16 0"/>`,settings:Q`<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/>`,login:Q`<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/>`,logout:Q`<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>`,lock:Q`<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>`,unlock:Q`<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>`,shield:Q`<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>`,eye:Q`<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>`,"eye-off":Q`<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-6.5 0-10-8-10-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c6.5 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/>`,search:Q`<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>`,bell:Q`<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>`,check:Q`<polyline points="20 6 9 17 4 12"/>`,close:Q`<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>`,plus:Q`<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>`,minus:Q`<line x1="5" y1="12" x2="19" y2="12"/>`,trash:Q`<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>`,edit:Q`<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5Z"/>`,copy:Q`<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>`,download:Q`<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>`,upload:Q`<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>`,sparkles:Q`<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/>`,chart:Q`<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>`,table:Q`<rect x="3" y="4" width="18" height="16" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="9" y1="4" x2="9" y2="20"/>`,moon:Q`<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/>`,sun:Q`<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>`,home:Q`<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><polyline points="9 22 9 12 15 12 15 22"/>`,folder:Q`<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2Z"/>`,mail:Q`<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>`,calendar:Q`<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>`,filter:Q`<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>`,sliders:Q`<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>`,"chevron-right":Q`<polyline points="9 18 15 12 9 6"/>`,"chevron-down":Q`<polyline points="6 9 12 15 18 9"/>`,"arrow-right":Q`<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>`,info:Q`<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>`,warning:Q`<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>`,error:Q`<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>`,"external-link":Q`<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>`},oi,Ci=(oi=class extends U{constructor(){super(...arguments),this.name="sparkles",this.size=18,this.strokeWidth=1.85,this.label=""}render(){const e=gr[this.name]??gr.sparkles;return c`
      <svg
        part="svg"
        width=${this.size}
        height=${this.size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width=${this.strokeWidth}
        stroke-linecap="round"
        stroke-linejoin="round"
        role=${this.label?"img":k}
        aria-label=${this.label||k}
        aria-hidden=${this.label?k:"true"}
      >
        ${e}
      </svg>
    `}},oi.styles=K`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      line-height: 1;
      vertical-align: middle;
    }
    svg {
      display: block;
      flex-shrink: 0;
    }
  `,oi);l([m({type:String,reflect:!0})],Ci.prototype,"name");l([m({type:Number})],Ci.prototype,"size");l([m({type:Number,attribute:"stroke-width"})],Ci.prototype,"strokeWidth");l([m({type:String})],Ci.prototype,"label");function xs(r="mi-icon"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,Ci)}var ni,$t=(ni=class extends U{constructor(){super(...arguments),this.items=[],this.separator="/",this.maxItems=0,this.label="Breadcrumb",this.expanded=!1}willUpdate(e){e.has("items")&&(this.expanded=!1)}handleSelect(e,t,i,a){if(t.disabled){e.preventDefault();return}const s=new CustomEvent("mi-navigate",{bubbles:!0,composed:!0,cancelable:!0,detail:{item:t,index:i}});this.dispatchEvent(s),(s.defaultPrevented||!a)&&e.preventDefault()}renderSeparator(){return this.separator==="chevron"?c`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`:c`<span aria-hidden="true">${this.separator}</span>`}render(){const e=this.items??[];if(e.length===0)return null;const t=!this.expanded&&this.maxItems>=2&&e.length>this.maxItems,i=[];if(t){i.push({type:"item",item:e[0],index:0}),i.push({type:"ellipsis"});const a=Math.max(1,this.maxItems-1);for(let s=e.length-a;s<e.length;s++)i.push({type:"item",item:e[s],index:s})}else e.forEach((a,s)=>i.push({type:"item",item:a,index:s}));return c`
      <nav part="base" aria-label=${this.label}>
        <ol>
          ${i.map((a,s)=>{const o=s===i.length-1;if(a.type==="ellipsis")return c`
                <li>
                  <button
                    type="button"
                    class="mi-ellipsis"
                    aria-label="Show full breadcrumb path"
                    @click=${()=>this.expanded=!0}
                  >
                    &hellip;
                  </button>
                  <span class="mi-sep">${this.renderSeparator()}</span>
                </li>
              `;const{item:n,index:d}=a,u=n.href?fe(n.href):"",h=d===e.length-1;return c`
              <li>
                ${h?c`<span part="current" class="mi-current" aria-current="page">${n.label}</span>`:n.disabled?c`<span part="link" class="mi-btn mi-disabled" aria-disabled="true">${n.label}</span>`:u?c`
                          <a
                            part="link"
                            class="mi-link"
                            href=${u}
                            target=${n.target??k}
                            rel=${n.target==="_blank"?"noopener noreferrer":k}
                            @click=${f=>this.handleSelect(f,n,d,!0)}
                          >
                            ${n.label}
                          </a>
                        `:c`
                          <button
                            part="link"
                            type="button"
                            class="mi-btn"
                            @click=${f=>this.handleSelect(f,n,d,!1)}
                          >
                            ${n.label}
                          </button>
                        `}
                ${o?null:c`<span class="mi-sep">${this.renderSeparator()}</span>`}
              </li>
            `})}
        </ol>
      </nav>
    `}},ni.styles=K`
    :host {
      display: block;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    ol {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      list-style: none;
      margin: 0;
      padding: 0;
      font-size: 0.85rem;
      line-height: 1.4;
    }

    li {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
    }

    .mi-link,
    .mi-btn,
    .mi-ellipsis {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 3px 6px;
      border-radius: var(--mi-radius-sm, 6px);
      border: none;
      background: transparent;
      color: var(--mi-text-muted, #475569);
      text-decoration: none;
      font: inherit;
      cursor: pointer;
      transition: color 120ms ease, background-color 120ms ease;
    }

    .mi-link:hover,
    .mi-btn:hover,
    .mi-ellipsis:hover {
      color: var(--mi-text, #0F172A);
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-link:focus-visible,
    .mi-btn:focus-visible,
    .mi-ellipsis:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-current {
      padding: 3px 6px;
      font-weight: 600;
      color: var(--mi-text, #0F172A);
    }

    .mi-disabled {
      opacity: 0.5;
      cursor: not-allowed;
      pointer-events: none;
    }

    .mi-sep {
      color: var(--mi-text-muted, #475569);
      opacity: 0.7;
      user-select: none;
      display: inline-flex;
      align-items: center;
    }

    @media (pointer: coarse) {
      .mi-link,
      .mi-btn,
      .mi-ellipsis {
        min-height: 44px;
        padding: 8px 10px;
      }
    }
  `,ni);l([m({type:Array})],$t.prototype,"items");l([m({type:String})],$t.prototype,"separator");l([m({type:Number,attribute:"max-items"})],$t.prototype,"maxItems");l([m({type:String})],$t.prototype,"label");l([P()],$t.prototype,"expanded");function ws(r="mi-breadcrumb"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,$t)}var ht,Ae=(ht=class extends U{constructor(){super(...arguments),this.variant="primary",this.size="md",this.type="button",this.disabled=!1,this.loading=!1,this.pill=!1,this.fullWidth=!1,this.sound=!1,this.ariaLabel=null}handleFocus(e){this.dispatchEvent(new CustomEvent("mi-focus",{bubbles:!0,composed:!0,detail:{originalEvent:e}}))}handleBlur(e){this.dispatchEvent(new CustomEvent("mi-blur",{bubbles:!0,composed:!0,detail:{originalEvent:e}}))}handleClick(e){var i;if(this.disabled||this.loading){e.preventDefault(),e.stopPropagation();return}this.sound&&Oe("click");const t=new CustomEvent("mi-click",{bubbles:!0,composed:!0,cancelable:!0,detail:{originalEvent:e}});if(this.dispatchEvent(t),!t.defaultPrevented)if(this.type==="submit"){const a=this.closest("form");a&&(typeof a.requestSubmit=="function"?a.requestSubmit():a.submit())}else this.type==="reset"&&((i=this.closest("form"))==null||i.reset())}render(){const e=["mi-btn",`mi-btn--${this.variant}`,`mi-btn--${this.size}`,this.pill?"mi-btn--pill":"",this.loading?"mi-btn--loading":""].filter(Boolean).join(" ");return c`
      <button
        part="base"
        class=${e}
        type=${this.type}
        ?disabled=${this.disabled||this.loading}
        aria-busy=${this.loading?"true":"false"}
        aria-label=${this.ariaLabel||k}
        @click=${this.handleClick}
        @focus=${this.handleFocus}
        @blur=${this.handleBlur}
      >
        ${this.loading?c`
              <svg
                part="spinner"
                class="mi-btn__spinner"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  stroke="currentColor"
                  stroke-opacity="0.25"
                  stroke-width="3"
                />
                <path
                  d="M21 12a9 9 0 0 0-9-9"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                />
              </svg>
            `:null}
        <span part="label" class="mi-btn__content">
          <slot name="prefix"></slot>
          <slot></slot>
          <slot name="suffix"></slot>
        </span>
      </button>
    `}},ht.shadowRootOptions={...U.shadowRootOptions,delegatesFocus:!0},ht.styles=K`
    :host {
      display: inline-block;
      vertical-align: middle;
      --mi-btn-font: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      --mi-btn-radius: var(--mi-radius-md, 8px);
      --mi-btn-transition: var(--mi-transition-fast, 150ms cubic-bezier(0.2, 0.8, 0.2, 1));
    }

    :host([full-width]) {
      display: block;
      width: 100%;
    }

    .mi-btn {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      width: 100%;
      box-sizing: border-box;
      margin: 0;
      border: 1px solid transparent;
      border-radius: var(--mi-btn-radius);
      font-family: var(--mi-btn-font);
      font-weight: 500;
      line-height: 1;
      letter-spacing: -0.01em;
      text-decoration: none;
      white-space: nowrap;
      cursor: pointer;
      user-select: none;
      -webkit-tap-highlight-color: transparent;
      transition:
        background-color var(--mi-btn-transition),
        border-color var(--mi-btn-transition),
        color var(--mi-btn-transition),
        box-shadow var(--mi-btn-transition),
        transform var(--mi-btn-transition);
    }

    /* Sizes (40px default matching Mimas spec) */
    .mi-btn--sm {
      height: var(--mi-btn-height, 32px);
      padding: 0 12px;
      font-size: 0.8125rem;
    }

    .mi-btn--md {
      height: var(--mi-btn-height, 40px);
      padding: 0 16px;
      font-size: 0.875rem;
    }

    .mi-btn--lg {
      height: var(--mi-btn-height, 48px);
      padding: 0 22px;
      font-size: 1rem;
    }

    .mi-btn--pill {
      border-radius: var(--mi-radius-full, 9999px);
    }

    /* Variants */
    .mi-btn--primary {
      background: var(--mi-btn-bg, var(--mi-primary, #7C3AED));
      color: var(--mi-btn-color, var(--mi-primary-fg, #FFFFFF));
      box-shadow: var(--mi-shadow-sm, 0 1px 2px rgb(15 23 42 / 6%));
    }

    .mi-btn--primary:hover:not(:disabled) {
      background: var(--mi-btn-bg-hover, var(--mi-primary-hover, #6D28D9));
      box-shadow: 0 6px 18px var(--mi-primary-glow, rgba(124, 58, 237, 0.25));
      transform: translateY(-1px);
    }

    .mi-btn--primary:active:not(:disabled) {
      background: var(--mi-primary-active, #5B21B6);
      transform: translateY(0) scale(0.985);
    }

    .mi-btn--secondary {
      background: var(--mi-btn-bg, var(--mi-surface, #F8FAFC));
      color: var(--mi-btn-color, var(--mi-text, #0F172A));
      border-color: var(--mi-border, #E2E8F0);
      box-shadow: var(--mi-shadow-sm, 0 1px 2px rgb(15 23 42 / 6%));
    }

    .mi-btn--secondary:hover:not(:disabled) {
      background: var(--mi-btn-bg-hover, var(--mi-surface-alt, #F1F5F9));
      border-color: var(--mi-border-strong, #CBD5E1);
      transform: translateY(-1px);
    }

    .mi-btn--secondary:active:not(:disabled) {
      transform: translateY(0) scale(0.985);
    }

    .mi-btn--outline {
      background: var(--mi-btn-bg, transparent);
      color: var(--mi-btn-color, var(--mi-primary-text, #6D28D9));
      border-color: var(--mi-primary, #7C3AED);
    }

    .mi-btn--outline:hover:not(:disabled) {
      background: var(--mi-btn-bg-hover, var(--mi-primary-soft, #EDE9FE));
      transform: translateY(-1px);
    }

    .mi-btn--outline:active:not(:disabled) {
      transform: translateY(0) scale(0.985);
    }

    .mi-btn--soft {
      background: var(--mi-btn-bg, var(--mi-primary-soft, #EDE9FE));
      color: var(--mi-btn-color, var(--mi-primary-text, #6D28D9));
    }

    .mi-btn--soft:hover:not(:disabled) {
      filter: brightness(0.96);
      transform: translateY(-1px);
    }

    .mi-btn--soft:active:not(:disabled) {
      transform: translateY(0) scale(0.985);
    }

    .mi-btn--ghost {
      background: var(--mi-btn-bg, transparent);
      color: var(--mi-btn-color, var(--mi-text-secondary, #334155));
    }

    .mi-btn--ghost:hover:not(:disabled) {
      background: var(--mi-btn-bg-hover, var(--mi-surface-alt, #F1F5F9));
      color: var(--mi-text, #0F172A);
    }

    .mi-btn--ghost:active:not(:disabled) {
      transform: scale(0.985);
    }

    .mi-btn--cancel {
      background: var(--mi-btn-bg, var(--mi-surface-alt, #F1F5F9));
      color: var(--mi-btn-color, var(--mi-text-secondary, #334155));
      border-color: var(--mi-border, #E2E8F0);
    }

    .mi-btn--cancel:hover:not(:disabled) {
      background: var(--mi-btn-bg-hover, var(--mi-danger-bg, #FEE2E2));
      color: var(--mi-danger-text, #B91C1C);
      border-color: color-mix(in srgb, var(--mi-danger, #DC2626) 35%, var(--mi-border, #E2E8F0));
    }

    .mi-btn--cancel:active:not(:disabled) {
      transform: scale(0.985);
    }

    .mi-btn--danger {
      background: var(--mi-btn-bg, var(--mi-danger, #DC2626));
      color: var(--mi-btn-color, #FFFFFF);
      box-shadow: var(--mi-shadow-sm, 0 1px 2px rgb(15 23 42 / 6%));
    }

    .mi-btn--danger:hover:not(:disabled) {
      background: var(--mi-btn-bg-hover, var(--mi-danger-hover, #B91C1C));
      box-shadow: 0 6px 18px rgba(220, 38, 38, 0.24);
      transform: translateY(-1px);
    }

    .mi-btn--danger:active:not(:disabled) {
      transform: translateY(0) scale(0.985);
    }

    /* Accessible Focus Ring (WCAG 2.2 AA) */
    .mi-btn:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    /* Disabled & Loading States */
    .mi-btn:disabled {
      opacity: 0.55;
      cursor: not-allowed;
      transform: none;
      box-shadow: none;
    }

    .mi-btn--loading {
      cursor: progress;
    }

    .mi-btn__content {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      transition: opacity var(--mi-btn-transition);
    }

    .mi-btn--loading .mi-btn__content {
      opacity: 0;
    }

    .mi-btn__spinner {
      position: absolute;
      width: 1em;
      height: 1em;
      animation: mi-spin 0.7s linear infinite;
    }

    @keyframes mi-spin {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(360deg);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-btn,
      .mi-btn__content {
        transition: none;
      }
      .mi-btn:hover:not(:disabled),
      .mi-btn:active:not(:disabled) {
        transform: none;
      }
    }
  `,ht);l([m({type:String,reflect:!0})],Ae.prototype,"variant");l([m({type:String,reflect:!0})],Ae.prototype,"size");l([m({type:String})],Ae.prototype,"type");l([m({type:Boolean,reflect:!0})],Ae.prototype,"disabled");l([m({type:Boolean,reflect:!0})],Ae.prototype,"loading");l([m({type:Boolean,reflect:!0})],Ae.prototype,"pill");l([m({type:Boolean,reflect:!0,attribute:"full-width"})],Ae.prototype,"fullWidth");l([m({type:Boolean,reflect:!0})],Ae.prototype,"sound");l([m({type:String,attribute:"aria-label"})],Ae.prototype,"ariaLabel");function ks(r="mi-button"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,Ae)}var li,Ri=(li=class extends U{constructor(){super(...arguments),this.orientation="horizontal",this.attached=!0,this.label="Button group"}render(){return c`
      <div
        part="base"
        role="group"
        aria-label=${this.label}
        class=${`mi-group mi-group--${this.orientation} ${this.attached?"mi-group--attached":"mi-group--spaced"}`}
      >
        <slot></slot>
      </div>
    `}},li.styles=K`
    :host {
      display: inline-flex;
      vertical-align: middle;
      max-width: 100%;
    }

    .mi-group {
      display: inline-flex;
      align-items: stretch;
      max-width: 100%;
    }

    .mi-group--horizontal {
      flex-direction: row;
      flex-wrap: wrap;
    }

    .mi-group--vertical {
      flex-direction: column;
    }

    .mi-group--spaced {
      gap: 8px;
    }

    /* Seamless attached radii via --mi-btn-radius CSS token inheritance */
    .mi-group--attached.mi-group--horizontal {
      padding: 1px 0 0 1px;
    }
    .mi-group--attached.mi-group--horizontal ::slotted(mi-button) {
      --mi-btn-radius: 0px;
      margin-left: -1px;
      margin-top: -1px;
    }
    .mi-group--attached.mi-group--horizontal ::slotted(mi-button:first-child) {
      --mi-btn-radius: var(--mi-radius-md, 8px) 0 0 var(--mi-radius-md, 8px);
    }
    .mi-group--attached.mi-group--horizontal ::slotted(mi-button:last-child) {
      --mi-btn-radius: 0 var(--mi-radius-md, 8px) var(--mi-radius-md, 8px) 0;
    }
    .mi-group--attached.mi-group--horizontal ::slotted(mi-button:only-child) {
      --mi-btn-radius: var(--mi-radius-md, 8px);
    }

    .mi-group--attached.mi-group--vertical ::slotted(mi-button) {
      --mi-btn-radius: 0px;
      margin-top: -1px;
    }
    .mi-group--attached.mi-group--vertical ::slotted(mi-button:first-child) {
      --mi-btn-radius: var(--mi-radius-md, 8px) var(--mi-radius-md, 8px) 0 0;
      margin-top: 0;
    }
    .mi-group--attached.mi-group--vertical ::slotted(mi-button:last-child) {
      --mi-btn-radius: 0 0 var(--mi-radius-md, 8px) var(--mi-radius-md, 8px);
    }
  `,li);l([m({type:String,reflect:!0})],Ri.prototype,"orientation");l([m({type:Boolean,reflect:!0})],Ri.prototype,"attached");l([m({type:String})],Ri.prototype,"label");function $s(r="mi-button-group"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,Ri)}var di,Mi=(di=class extends U{constructor(){super(...arguments),this.variant="default",this.padding="md",this.hasHeader=!1,this.hasFooter=!1}onHeaderSlotChange(e){const t=e.target;this.hasHeader=t.assignedNodes({flatten:!0}).length>0}onFooterSlotChange(e){const t=e.target;this.hasFooter=t.assignedNodes({flatten:!0}).length>0}render(){const e=`mi-card mi-card--${this.variant} mi-pad--${this.padding}`;return c`
      <div part="base" class=${e}>
        <div
          part="header"
          class=${this.hasHeader?"mi-card__header":"mi-card__header mi-card__header--hidden"}
        >
          <slot name="header" @slotchange=${this.onHeaderSlotChange}></slot>
        </div>

        <div part="body" class="mi-card__body">
          <slot></slot>
        </div>

        <div
          part="footer"
          class=${this.hasFooter?"mi-card__footer":"mi-card__footer mi-card__footer--hidden"}
        >
          <slot name="footer" @slotchange=${this.onFooterSlotChange}></slot>
        </div>
      </div>
    `}},di.styles=K`
    :host {
      display: block;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      --mi-card-radius: var(--mi-radius-lg, 12px);
      --mi-card-transition: var(--mi-transition, 200ms cubic-bezier(0.2, 0.8, 0.2, 1));
    }

    .mi-card {
      display: flex;
      flex-direction: column;
      border-radius: var(--mi-card-radius);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-card-bg, var(--mi-background, #FFFFFF));
      color: var(--mi-text, #0F172A);
      overflow: hidden;
      transition:
        transform var(--mi-card-transition),
        border-color var(--mi-card-transition),
        box-shadow var(--mi-card-transition);
    }

    .mi-card--elevated {
      box-shadow: var(--mi-shadow-md, 0 4px 12px rgb(15 23 42 / 8%));
    }

    .mi-card--glass {
      background: var(--mi-glass-bg, rgba(255, 255, 255, 0.72));
      border-color: var(--mi-glass-border, rgba(226, 232, 240, 0.9));
      backdrop-filter: blur(var(--mi-glass-blur, 12px));
      -webkit-backdrop-filter: blur(var(--mi-glass-blur, 12px));
      box-shadow: var(--mi-shadow-sm, 0 1px 2px rgb(15 23 42 / 6%));
    }

    .mi-card--interactive {
      cursor: pointer;
      box-shadow: var(--mi-shadow-sm, 0 1px 2px rgb(15 23 42 / 6%));
    }

    .mi-card--interactive:hover {
      transform: translateY(-2px);
      border-color: var(--mi-primary, #7C3AED);
      box-shadow: 0 12px 28px var(--mi-primary-glow, rgba(124, 58, 237, 0.18));
    }

    .mi-card__header {
      border-bottom: 1px solid var(--mi-border, #E2E8F0);
      font-weight: 600;
      font-size: 0.9375rem;
    }

    .mi-card__footer {
      border-top: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FBFF);
    }

    .mi-card__header--hidden,
    .mi-card__footer--hidden {
      display: none;
    }

    /* Padding scales */
    .mi-pad--none .mi-card__header,
    .mi-pad--none .mi-card__body,
    .mi-pad--none .mi-card__footer {
      padding: 0;
    }

    .mi-pad--sm .mi-card__header,
    .mi-pad--sm .mi-card__footer {
      padding: 10px 14px;
    }
    .mi-pad--sm .mi-card__body {
      padding: 14px;
    }

    .mi-pad--md .mi-card__header,
    .mi-pad--md .mi-card__footer {
      padding: 14px 18px;
    }
    .mi-pad--md .mi-card__body {
      padding: 18px;
    }

    .mi-pad--lg .mi-card__header,
    .mi-pad--lg .mi-card__footer {
      padding: 16px 24px;
    }
    .mi-pad--lg .mi-card__body {
      padding: 24px;
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-card {
        transition: none;
      }
      .mi-card--interactive:hover {
        transform: none;
      }
    }
  `,di);l([m({type:String,reflect:!0})],Mi.prototype,"variant");l([m({type:String,reflect:!0})],Mi.prototype,"padding");l([P()],Mi.prototype,"hasHeader");l([P()],Mi.prototype,"hasFooter");function Cs(r="mi-card"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,Mi)}var ci,Qe=(ci=class extends U{constructor(){super(...arguments),this.checked=!1,this.indeterminate=!1,this.label="",this.description="",this.size="md",this.disabled=!1,this.sound=!1}handleChange(e){if(this.disabled)return;const t=e.target;this.indeterminate=!1,this.checked=t.checked,this.sound&&Oe("click"),this.dispatchEvent(new CustomEvent("mi-change",{bubbles:!0,composed:!0,detail:{checked:this.checked}}))}handleBlur(){this.dispatchEvent(new CustomEvent("mi-blur",{bubbles:!0,composed:!0}))}render(){const e=this.checked||this.indeterminate;return c`
      <label class=${this.disabled?"mi-check mi-check--disabled":"mi-check"}>
        <input
          class="mi-native"
          type="checkbox"
          .checked=${this.checked}
          .indeterminate=${this.indeterminate}
          ?disabled=${this.disabled}
          @change=${this.handleChange}
          @blur=${this.handleBlur}
        />
        <span
          part="base"
          class=${`mi-box mi-box--${this.size} ${e?"mi-box--active":""}`}
          aria-hidden="true"
        >
          ${this.indeterminate?c`
                <svg class="mi-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
                  <line x1="3.5" y1="8" x2="12.5" y2="8" />
                </svg>
              `:this.checked?c`
                  <svg class="mi-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="3.5 8.5 6.5 11.5 12.5 4.5" />
                  </svg>
                `:null}
        </span>

        <span class="mi-text">
          <span part="label" class="mi-label">
            ${this.label?this.label:c`<slot></slot>`}
          </span>
          ${this.description?c`<span class="mi-desc">${this.description}</span>`:null}
        </span>
      </label>
    `}},ci.styles=K`
    :host {
      display: inline-block;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      --mi-check-transition: var(--mi-transition-fast, 150ms cubic-bezier(0.2, 0.8, 0.2, 1));
    }

    .mi-check {
      display: inline-flex;
      align-items: flex-start;
      gap: 10px;
      cursor: pointer;
      user-select: none;
    }

    .mi-check--disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }

    .mi-native {
      position: absolute;
      opacity: 0;
      width: 0;
      height: 0;
      margin: 0;
    }

    .mi-box {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      margin-top: 1px;
      border-radius: 6px;
      border: 1.5px solid var(--mi-border-strong, #CBD5E1);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-primary-fg, #FFFFFF);
      transition:
        background-color var(--mi-check-transition),
        border-color var(--mi-check-transition),
        box-shadow var(--mi-check-transition),
        transform var(--mi-check-transition);
    }

    .mi-box--sm {
      width: 16px;
      height: 16px;
      border-radius: 5px;
    }

    .mi-box--md {
      width: 20px;
      height: 20px;
    }

    .mi-check:hover:not(.mi-check--disabled) .mi-box {
      border-color: var(--mi-primary, #7C3AED);
    }

    .mi-native:focus-visible + .mi-box {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-box--active {
      background: var(--mi-primary, #7C3AED);
      border-color: var(--mi-primary, #7C3AED);
      box-shadow: 0 2px 8px var(--mi-primary-glow, rgba(124, 58, 237, 0.25));
    }

    .mi-check:active:not(.mi-check--disabled) .mi-box {
      transform: scale(0.92);
    }

    .mi-icon {
      width: 72%;
      height: 72%;
    }

    .mi-text {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .mi-label {
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--mi-text, #0F172A);
      line-height: 1.4;
    }

    .mi-desc {
      font-size: 0.75rem;
      color: var(--mi-text-muted, #64748B);
      line-height: 1.4;
    }
  `,ci);l([m({type:Boolean,reflect:!0})],Qe.prototype,"checked");l([m({type:Boolean,reflect:!0})],Qe.prototype,"indeterminate");l([m({type:String})],Qe.prototype,"label");l([m({type:String})],Qe.prototype,"description");l([m({type:String,reflect:!0})],Qe.prototype,"size");l([m({type:Boolean,reflect:!0})],Qe.prototype,"disabled");l([m({type:Boolean,reflect:!0})],Qe.prototype,"sound");function Ms(r="mi-checkbox"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,Qe)}var mi,Be=(mi=class extends U{constructor(){super(...arguments),this.open=!1,this.items=[],this.placeholder="Type a command or search...",this.rootLabel="Home",this.emptyText="No matching commands found.",this.shortcut="k",this.query="",this.activeIndex=0,this.pageStack=[],this.previouslyFocused=null,this.onGlobalKeyDown=e=>{this.shortcut==="none"||!this.shortcut||e.altKey||e.shiftKey||(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()===this.shortcut.toLowerCase()&&(e.preventDefault(),this.setOpen(!this.open))},this.handleKeyDown=e=>{var i,a,s,o;if(e.key==="Tab"){const n=(i=this.shadowRoot)==null?void 0:i.querySelector(".mi-panel"),d=n?Array.from(n.querySelectorAll("button:not(:disabled), input:not(:disabled)")):[];if(d.length>0){const u=(a=this.shadowRoot)==null?void 0:a.activeElement,h=u?d.indexOf(u):-1;e.preventDefault();const f=e.shiftKey?h<=0?d.length-1:h-1:h<0||h>=d.length-1?0:h+1;d[f].focus()}return}const{ordered:t}=this.getGroupedData();e.key==="ArrowDown"?(e.preventDefault(),t.length>0&&(this.activeIndex=this.findNextEnabledIndex(t,this.activeIndex,1),this.scrollActiveIntoView())):e.key==="ArrowUp"?(e.preventDefault(),t.length>0&&(this.activeIndex=this.findNextEnabledIndex(t,this.activeIndex,-1),this.scrollActiveIntoView())):e.key==="Enter"&&((o=(s=this.shadowRoot)==null?void 0:s.activeElement)==null?void 0:o.tagName)!=="BUTTON"&&this.activeIndex>=0&&t[this.activeIndex]?(e.preventDefault(),this.selectItem(t[this.activeIndex])):e.key==="Backspace"&&!this.query&&this.pageStack.length>0&&(this.pageStack=this.pageStack.slice(0,-1),this.activeIndex=this.findFirstEnabledIndex(this.getGroupedData().ordered),this.focusInput())}}connectedCallback(){super.connectedCallback(),typeof window<"u"&&window.addEventListener("keydown",this.onGlobalKeyDown)}disconnectedCallback(){var e;typeof window<"u"&&window.removeEventListener("keydown",this.onGlobalKeyDown),(e=this.releaseOverlay)==null||e.call(this),this.releaseOverlay=void 0,super.disconnectedCallback()}updated(e){var t,i;if(e.has("open"))if(this.open)typeof document<"u"&&(this.previouslyFocused=document.activeElement),this.query="",this.pageStack=[],this.activeIndex=this.findFirstEnabledIndex(this.getGroupedData().ordered),(t=this.releaseOverlay)==null||t.call(this),this.releaseOverlay=ue(()=>this.handleEscape()),this.focusInput();else{(i=this.releaseOverlay)==null||i.call(this),this.releaseOverlay=void 0;const a=this.previouslyFocused;this.previouslyFocused=null,a&&this.updateComplete.then(()=>{var s;!this.open&&this.isConnected&&((s=a.focus)==null||s.call(a))})}}focusInput(){this.updateComplete.then(()=>{var e,t;!this.open||!this.isConnected||(t=(e=this.shadowRoot)==null?void 0:e.querySelector(".mi-input"))==null||t.focus()})}get currentItems(){return this.pageStack.length>0?this.pageStack[this.pageStack.length-1].items:this.items??[]}get filteredItems(){const e=this.query.trim().toLowerCase(),t=this.currentItems;return e?t.filter(i=>[i.label,i.group,i.description,...i.keywords??[]].filter(Boolean).join(" ").toLowerCase().includes(e)):t}getGroupedData(){const e=[];for(const a of this.filteredItems){const s=a.group??"Commands";let o=e.find(n=>n.name===s);o||(o={name:s,items:[]},e.push(o)),o.items.push(a)}const t=[];return{groups:e.map(a=>({name:a.name,entries:a.items.map(s=>{const o=t.length;return t.push(s),{item:s,flatIndex:o}})})),ordered:t}}findFirstEnabledIndex(e){return e.findIndex(t=>!t.disabled)}setOpen(e){this.open!==e&&(this.open=e,this.dispatchEvent(new CustomEvent("mi-open-change",{bubbles:!1,composed:!1,detail:{open:e}})))}handleEscape(){if(this.pageStack.length>0){this.pageStack=this.pageStack.slice(0,-1),this.query="",this.activeIndex=this.findFirstEnabledIndex(this.getGroupedData().ordered),this.focusInput();return}this.setOpen(!1)}selectItem(e){if(e.disabled)return;if(Array.isArray(e.children)&&e.children.length>0){this.pageStack=[...this.pageStack,{id:e.id,label:e.label,items:e.children}],this.query="",this.activeIndex=this.findFirstEnabledIndex(this.getGroupedData().ordered),this.focusInput();return}const t=[...this.pageStack.map(i=>i.id),e.id];this.dispatchEvent(new CustomEvent("mi-select",{bubbles:!0,composed:!0,detail:{id:e.id,item:e,path:t}})),this.setOpen(!1)}findNextEnabledIndex(e,t,i){if(e.length===0)return-1;const a=t<0?i===1?-1:0:t;for(let s=1;s<=e.length;s++){const o=(a+i*s+e.length)%e.length;if(!e[o].disabled)return o}return-1}scrollActiveIntoView(){this.activeIndex<0||this.updateComplete.then(()=>{var e,t;!this.open||!this.isConnected||(t=(e=this.shadowRoot)==null?void 0:e.querySelector(`#mi-cmd-opt-${this.activeIndex}`))==null||t.scrollIntoView({block:"nearest"})})}render(){if(!this.open)return null;const{groups:e,ordered:t}=this.getGroupedData(),i=this.activeIndex>=0?t[this.activeIndex]:void 0,a=i&&!i.disabled?`mi-cmd-opt-${this.activeIndex}`:k;return c`
      <div
        part="backdrop"
        class="mi-backdrop"
        @click=${s=>{s.target===s.currentTarget&&this.setOpen(!1)}}
      >
        <div
          part="panel"
          class="mi-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          @keydown=${this.handleKeyDown}
        >
          <div class="mi-top">
            <div class="mi-crumbs">
              <button
                type="button"
                class="mi-crumb"
                @click=${()=>{this.pageStack=[],this.query="",this.activeIndex=this.findFirstEnabledIndex(this.getGroupedData().ordered),this.focusInput()}}
              >
                ${this.rootLabel}
              </button>
              ${this.pageStack.map((s,o)=>c`
                  <button
                    type="button"
                    class="mi-crumb"
                    @click=${()=>{this.pageStack=this.pageStack.slice(0,o+1),this.query="",this.activeIndex=this.findFirstEnabledIndex(this.getGroupedData().ordered),this.focusInput()}}
                  >
                    ${s.label}
                  </button>
                `)}
            </div>

            <div class="mi-search-row">
              <svg class="mi-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
              </svg>
              <input
                class="mi-input"
                type="text"
                role="combobox"
                aria-autocomplete="list"
                aria-expanded="true"
                aria-controls="mi-cmd-listbox"
                aria-activedescendant=${a}
                aria-label="Search commands"
                placeholder=${this.placeholder}
                .value=${this.query}
                @input=${s=>{this.query=s.target.value,this.activeIndex=this.findFirstEnabledIndex(this.getGroupedData().ordered)}}
              />
              <button type="button" class="mi-esc" aria-label="Close or go back" @click=${()=>this.handleEscape()}>
                Esc
              </button>
            </div>
          </div>

          <div id="mi-cmd-listbox" class="mi-list" role="listbox" aria-label="Command results">
            ${t.length===0?c`<div class="mi-empty">${this.emptyText}</div>`:e.map((s,o)=>c`
                    <div role="group" aria-labelledby=${`mi-cmd-grp-${o}`}>
                      <div id=${`mi-cmd-grp-${o}`} class="mi-group-label">${s.name}</div>
                      ${s.entries.map(({item:n,flatIndex:d})=>{var f;const u=d===this.activeIndex,h=Array.isArray(n.children)&&n.children.length>0;return c`
                          <div
                            id=${`mi-cmd-opt-${d}`}
                            part="item"
                            role="option"
                            class=${`mi-item ${u?"mi-item--active":""} ${n.disabled?"mi-item--disabled":""}`}
                            aria-selected=${u?"true":"false"}
                            aria-disabled=${n.disabled?"true":"false"}
                            @mouseenter=${()=>{n.disabled||(this.activeIndex=d)}}
                            @click=${()=>this.selectItem(n)}
                          >
                            <span class="mi-item-left">
                              <span class="mi-item-title">${n.label}</span>
                              ${n.description?c`<span class="mi-item-desc">${n.description}</span>`:null}
                            </span>
                            <span class="mi-item-right">
                              ${n.trailing?c`<span class="mi-trailing">${n.trailing}</span>`:null}
                              ${(f=n.shortcut)==null?void 0:f.map(v=>c`<kbd class="mi-kbd">${v}</kbd>`)}
                              ${h?c`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`:null}
                            </span>
                          </div>
                        `})}
                    </div>
                  `)}
          </div>
        </div>
      </div>
    `}},mi.styles=K`
    :host {
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    .mi-backdrop {
      position: fixed;
      inset: 0;
      z-index: var(--mi-z-dialog, 1500);
      background: rgba(15, 23, 42, 0.56);
      backdrop-filter: blur(6px);
      display: flex;
      align-items: flex-start;
      justify-content: center;
      padding: min(12vh, 96px) 16px 24px;
      box-sizing: border-box;
      animation: mi-cmd-fade 130ms ease;
    }

    @media (max-width: 640px) {
      .mi-backdrop {
        padding: calc(12px + env(safe-area-inset-top, 0px)) 10px 16px;
      }
    }

    .mi-panel {
      width: min(580px, 100%);
      max-height: min(520px, calc(100dvh - 48px));
      display: flex;
      flex-direction: column;
      border-radius: var(--mi-radius-xl, 16px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text, #0F172A);
      box-shadow: var(--mi-shadow-lg, 0 24px 60px rgba(15, 23, 42, 0.28));
      overflow: hidden;
      animation: mi-cmd-in 150ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    @keyframes mi-cmd-fade {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes mi-cmd-in {
      from { opacity: 0; transform: translateY(-8px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-backdrop, .mi-panel { animation: none; }
    }

    .mi-top {
      padding: 12px 14px 10px;
      border-bottom: 1px solid var(--mi-border, #E2E8F0);
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .mi-crumbs {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }

    .mi-crumb {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 8px;
      border-radius: 6px;
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface-alt, #F1F5F9);
      color: var(--mi-text-secondary, #334155);
      font-size: 0.72rem;
      font-weight: 600;
      cursor: pointer;
    }

    .mi-crumb:hover {
      border-color: var(--mi-primary, #7C3AED);
      color: var(--mi-text, #0F172A);
    }

    .mi-crumb:focus-visible,
    .mi-esc:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-search-row {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .mi-search-icon {
      color: var(--mi-text-muted, #475569);
      flex-shrink: 0;
    }

    .mi-input {
      flex: 1;
      min-width: 0;
      border: none;
      background: transparent;
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.95rem;
      outline: none;
      padding: 4px 0;
    }

    .mi-input::placeholder {
      color: var(--mi-text-muted, #475569);
    }

    @media (max-width: 640px) {
      .mi-input { font-size: 1rem; }
    }

    .mi-esc {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.72rem;
      padding: 3px 7px;
      border-radius: 6px;
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FAFC);
      color: var(--mi-text-muted, #475569);
      cursor: pointer;
    }

    .mi-list {
      overflow-y: auto;
      padding: 8px;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .mi-group-label {
      padding: 8px 10px 4px;
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--mi-text-muted, #475569);
    }

    .mi-item {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 9px 10px;
      min-height: 40px;
      border: none;
      border-radius: var(--mi-radius-md, 8px);
      background: transparent;
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.875rem;
      text-align: left;
      cursor: pointer;
      box-sizing: border-box;
      transition: background-color 100ms ease;
    }

    .mi-item--active,
    .mi-item:hover:not(.mi-item--disabled) {
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-item--active {
      box-shadow: inset 0 0 0 1px var(--mi-border-strong, #CBD5E1);
    }

    .mi-item--disabled {
      opacity: 0.45;
      cursor: not-allowed;
      pointer-events: none;
    }

    .mi-item-left {
      display: flex;
      flex-direction: column;
      gap: 1px;
      min-width: 0;
    }

    .mi-item-title {
      font-weight: 500;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .mi-item-desc {
      font-size: 0.75rem;
      color: var(--mi-text-muted, #475569);
    }

    .mi-item-right {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      flex-shrink: 0;
    }

    .mi-kbd {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.7rem;
      min-width: 22px;
      height: 22px;
      padding: 0 5px;
      border-radius: 5px;
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FAFC);
      color: var(--mi-text-muted, #475569);
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .mi-trailing {
      font-size: 0.78rem;
      font-weight: 600;
      color: var(--mi-text-muted, #475569);
    }

    .mi-empty {
      padding: 28px 16px;
      text-align: center;
      font-size: 0.85rem;
      color: var(--mi-text-muted, #475569);
    }

    @media (pointer: coarse) {
      .mi-item {
        min-height: 44px;
      }
      .mi-crumb,
      .mi-esc {
        min-height: 36px;
        padding: 4px 10px;
      }
    }
  `,mi);l([m({type:Boolean,reflect:!0})],Be.prototype,"open");l([m({type:Array})],Be.prototype,"items");l([m({type:String})],Be.prototype,"placeholder");l([m({type:String,attribute:"root-label"})],Be.prototype,"rootLabel");l([m({type:String,attribute:"empty-text"})],Be.prototype,"emptyText");l([m({type:String})],Be.prototype,"shortcut");l([P()],Be.prototype,"query");l([P()],Be.prototype,"activeIndex");l([P()],Be.prototype,"pageStack");function Ss(r="mi-command-palette"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,Be)}var pi,nt=(pi=class extends U{constructor(){super(...arguments),this.items=[],this.open=!1,this.disabled=!1,this.label="Context menu",this.point={x:0,y:0},this.expandedSubId="",this.onOutsidePointerDown=e=>{this.open&&(e.composedPath().includes(this)||this.setOpen(!1))},this.handleContextMenu=e=>{this.disabled||(e.preventDefault(),this.openAt(e.clientX,e.clientY))},this.handleTouchStart=e=>{if(this.disabled||e.touches.length!==1)return;const t=e.touches[0];this.touchOrigin={x:t.clientX,y:t.clientY},this.clearLongPress(),this.longPressTimer=setTimeout(()=>{this.touchOrigin&&this.openAt(this.touchOrigin.x,this.touchOrigin.y)},500)},this.handleTouchMove=e=>{if(!this.touchOrigin||e.touches.length!==1){this.clearLongPress();return}const t=e.touches[0];Math.hypot(t.clientX-this.touchOrigin.x,t.clientY-this.touchOrigin.y)>10&&this.clearLongPress()},this.clearLongPress=()=>{this.longPressTimer&&(clearTimeout(this.longPressTimer),this.longPressTimer=void 0)},this.handleSelect=e=>{if(e.disabled)return;let t=e,i=e.checked;if(e.type==="checkbox"){const s=Ia(this.items??[],e.id);this.items=s.items,s.updatedItem&&(t=s.updatedItem,i=s.updatedItem.checked)}const a={id:t.id,item:t,checked:i};this.dispatchEvent(new CustomEvent("mi-select",{bubbles:!0,composed:!0,detail:a})),e.type!=="checkbox"&&this.setOpen(!1)},this.handleKeyDown=e=>{var i;if(!this.open)return;const t=((i=this.shadowRoot)==null?void 0:i.querySelector(".mi-menu"))??null;fs(e,t)}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&document.addEventListener("pointerdown",this.onOutsidePointerDown,!0)}disconnectedCallback(){var e;typeof document<"u"&&document.removeEventListener("pointerdown",this.onOutsidePointerDown,!0),this.clearLongPress(),(e=this.releaseOverlay)==null||e.call(this),this.releaseOverlay=void 0,super.disconnectedCallback()}updated(e){var t,i;e.has("open")||e.has("point")?this.open?((t=this.releaseOverlay)==null||t.call(this),this.releaseOverlay=ue(()=>this.setOpen(!1)),this.updateComplete.then(()=>{var s,o;if(!this.open||!this.isConnected)return;const a=(s=this.shadowRoot)==null?void 0:s.querySelector(".mi-menu");a&&(ar(this.point,a),(o=a.querySelector("button.mi-menu-item:not(:disabled)"))==null||o.focus())})):((i=this.releaseOverlay)==null||i.call(this),this.releaseOverlay=void 0):e.has("expandedSubId")&&this.open&&this.updateComplete.then(()=>{var s;if(!this.open||!this.isConnected)return;const a=(s=this.shadowRoot)==null?void 0:s.querySelector(".mi-menu");a&&ar(this.point,a)})}setOpen(e){this.disabled&&e||this.open!==e&&(this.open=e,e||(this.expandedSubId=""),this.dispatchEvent(new CustomEvent("mi-open-change",{bubbles:!1,composed:!1,detail:{open:e}})))}openAt(e,t){this.disabled||(this.point={x:e,y:t},this.expandedSubId="",this.open?this.requestUpdate():this.setOpen(!0))}render(){return c`
      <div
        class="mi-target"
        part="target"
        @contextmenu=${this.handleContextMenu}
        @touchstart=${this.handleTouchStart}
        @touchmove=${this.handleTouchMove}
        @touchend=${this.clearLongPress}
        @touchcancel=${this.clearLongPress}
      >
        <slot></slot>
      </div>

      ${this.open?c`
            <div
              part="menu"
              class="mi-menu"
              role="menu"
              aria-label=${this.label}
              tabindex="-1"
              @keydown=${this.handleKeyDown}
            >
              ${za(this.items??[],{expandedSubId:this.expandedSubId,onSelect:this.handleSelect,onToggleSub:e=>{this.expandedSubId=this.expandedSubId===e?"":e}})}
            </div>
          `:null}
    `}},pi.styles=[gs,K`
      :host {
        display: block;
        font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      }

      .mi-target {
        display: block;
      }
    `],pi);l([m({type:Array})],nt.prototype,"items");l([m({type:Boolean,reflect:!0})],nt.prototype,"open");l([m({type:Boolean,reflect:!0})],nt.prototype,"disabled");l([m({type:String})],nt.prototype,"label");l([P()],nt.prototype,"point");l([P()],nt.prototype,"expandedSubId");function Fs(r="mi-context-menu"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,nt)}var ui,Ct=(ui=class extends U{constructor(){super(...arguments),this.items=[],this.value=[],this.multiple=!1,this.variant="bordered",this.sound=!1}toggle(e){if(e.disabled)return;const t=this.value.includes(e.id);let i;t?i=this.value.filter(a=>a!==e.id):i=this.multiple?[...this.value,e.id]:[e.id],this.value=i,this.sound&&Oe("click"),this.dispatchEvent(new CustomEvent("mi-change",{bubbles:!0,composed:!0,detail:{openIds:i,toggledId:e.id,isOpen:!t}}))}render(){return c`
      <div part="base" class=${`mi-acc mi-acc--${this.variant}`}>
        ${this.items.map(e=>{const t=this.value.includes(e.id),i=`mi-acc-panel-${e.id}`;return c`
            <div part="item" class=${t?"mi-item mi-item--open":"mi-item"}>
              <button
                part="trigger"
                type="button"
                class="mi-trigger"
                aria-expanded=${t?"true":"false"}
                aria-controls=${i}
                ?disabled=${e.disabled}
                @click=${()=>this.toggle(e)}
              >
                <span class="mi-title-wrap">
                  <span class="mi-title">${e.title}</span>
                  ${e.subtitle?c`<span class="mi-subtitle">${e.subtitle}</span>`:null}
                </span>
                <span class="mi-right">
                  ${e.badge?c`<span class="mi-badge">${e.badge}</span>`:null}
                  <svg
                    class="mi-chevron"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </span>
              </button>
              <div id=${i} role="region" class="mi-collapse">
                <div class="mi-collapse-inner">
                  <div part="content" class="mi-content">
                    ${e.content}
                    <slot name=${`panel-${e.id}`}></slot>
                  </div>
                </div>
              </div>
            </div>
          `})}
      </div>
    `}},ui.styles=K`
    :host {
      display: block;
      width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      --mi-acc-transition: 220ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    .mi-acc {
      display: flex;
      flex-direction: column;
    }

    .mi-acc--bordered {
      border: 1px solid var(--mi-border, #E2E8F0);
      border-radius: var(--mi-radius-lg, 12px);
      background: var(--mi-background, #FFFFFF);
      overflow: hidden;
    }

    .mi-acc--separated {
      gap: 10px;
    }

    .mi-item {
      border-bottom: 1px solid var(--mi-border, #E2E8F0);
    }

    .mi-acc--bordered .mi-item:last-child {
      border-bottom: none;
    }

    .mi-acc--separated .mi-item {
      border: 1px solid var(--mi-border, #E2E8F0);
      border-radius: var(--mi-radius-lg, 12px);
      background: var(--mi-background, #FFFFFF);
      overflow: hidden;
      transition: border-color var(--mi-acc-transition);
    }

    .mi-acc--separated .mi-item--open {
      border-color: var(--mi-primary, #7C3AED);
    }

    .mi-trigger {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      width: 100%;
      padding: 14px 16px;
      border: none;
      background: transparent;
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      text-align: left;
      cursor: pointer;
      transition: background-color 140ms ease;
    }

    .mi-trigger:hover:not(:disabled) {
      background: var(--mi-surface, #F8FBFF);
    }

    .mi-trigger:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: -2px;
    }

    .mi-trigger:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .mi-title-wrap {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .mi-title {
      font-size: 0.9375rem;
      font-weight: 600;
      line-height: 1.35;
    }

    .mi-subtitle {
      font-size: 0.8125rem;
      color: var(--mi-text-muted, #64748B);
    }

    .mi-right {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
    }

    .mi-badge {
      padding: 2px 8px;
      border-radius: 9999px;
      font-size: 0.7rem;
      font-weight: 600;
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #6D28D9);
    }

    .mi-chevron {
      color: var(--mi-text-muted, #64748B);
      transition: transform var(--mi-acc-transition), color var(--mi-acc-transition);
    }

    .mi-item--open .mi-chevron {
      transform: rotate(180deg);
      color: var(--mi-primary-text, #6D28D9);
    }

    .mi-collapse {
      display: grid;
      grid-template-rows: 0fr;
      transition: grid-template-rows var(--mi-acc-transition);
    }

    .mi-item--open .mi-collapse {
      grid-template-rows: 1fr;
    }

    .mi-collapse-inner {
      overflow: hidden;
    }

    .mi-content {
      padding: 0 16px 16px;
      font-size: 0.875rem;
      line-height: 1.6;
      color: var(--mi-text-secondary, #334155);
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-collapse,
      .mi-chevron {
        transition: none;
      }
    }
  `,ui);l([m({type:Array})],Ct.prototype,"items");l([m({type:Array})],Ct.prototype,"value");l([m({type:Boolean,reflect:!0})],Ct.prototype,"multiple");l([m({type:String,reflect:!0})],Ct.prototype,"variant");l([m({type:Boolean,reflect:!0})],Ct.prototype,"sound");function Es(r="mi-accordion"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,Ct)}var hi,de=(hi=class extends U{constructor(){super(...arguments),this.value="",this.placeholder="Ask Mimas AI anything... Type / for skills or @ for context",this.disabled=!1,this.streaming=!1,this.models=[],this.selectedModel="",this.slashCommands=[],this.mentions=[],this.attachments=[],this.showAttach=!0,this.showVoice=!0,this.listening=!1,this.popupMode="",this.popupQuery="",this.activeSuggestion=0,this.onOutsidePointerDown=e=>{this.popupMode&&(e.composedPath().includes(this)||this.closePopup())}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&document.addEventListener("pointerdown",this.onOutsidePointerDown,!0)}disconnectedCallback(){typeof document<"u"&&document.removeEventListener("pointerdown",this.onOutsidePointerDown,!0),this.closePopup(),super.disconnectedCallback()}get filteredSuggestions(){const e=this.popupMode==="/"?this.slashCommands:this.popupMode==="@"?this.mentions:[],t=Array.isArray(e)?e:[],i=this.popupQuery.trim().toLowerCase();return i?t.filter(a=>`${a.label} ${a.description??""}`.toLowerCase().includes(i)):t}countMatches(e,t){const i=e==="/"?this.slashCommands:this.mentions,a=Array.isArray(i)?i:[],s=t.trim().toLowerCase();return s?a.filter(o=>`${o.label} ${o.description??""}`.toLowerCase().includes(s)).length:a.length}openPopup(e,t){var a;if(this.countMatches(e,t)===0){this.closePopup();return}const i=!!this.popupMode;this.popupMode=e,this.popupQuery=t,this.activeSuggestion=0,i||((a=this.releaseOverlay)==null||a.call(this),this.releaseOverlay=ue(()=>this.closePopup()),this.updateComplete.then(()=>{var n,d,u;if(!this.popupMode||!this.isConnected)return;const s=(n=this.shadowRoot)==null?void 0:n.querySelector(".mi-composer"),o=(d=this.shadowRoot)==null?void 0:d.querySelector(".mi-popup");s&&o&&((u=this.cleanupFloating)==null||u.call(this),this.cleanupFloating=yt(s,o,{placement:"top-start",offset:8}))}))}closePopup(){var e,t;this.popupMode="",this.popupQuery="",(e=this.cleanupFloating)==null||e.call(this),this.cleanupFloating=void 0,(t=this.releaseOverlay)==null||t.call(this),this.releaseOverlay=void 0}syncTextareaHeight(e){var i;const t=e??((i=this.shadowRoot)==null?void 0:i.querySelector(".mi-textarea"));t&&(t.style.height="auto",t.style.height=`${Math.min(180,Math.max(44,t.scrollHeight))}px`)}handleInput(e){const t=e.target;this.value=t.value,this.syncTextareaHeight(t),this.dispatchEvent(new CustomEvent("mi-input",{bubbles:!0,composed:!0,detail:{value:this.value}}));const i=this.value.slice(0,t.selectionStart??this.value.length),a=/(?:^|\s)([/@])([^\s/@]*)$/.exec(i);if(a){const s=a[1],o=a[2];if(this.countMatches(s,o)>0){this.openPopup(s,o);return}}this.popupMode&&this.closePopup()}applySuggestion(e){var s;const t=(s=this.shadowRoot)==null?void 0:s.querySelector(".mi-textarea"),i=e.insertText??`${this.popupMode}${e.label} `;let a=0;if(t){const o=t.selectionStart??this.value.length,n=this.value.slice(0,o),d=this.value.slice(o),u=/(^|\s)([/@])([^\s/@]*)$/;if(u.test(n)){const h=n.replace(u,(f,v)=>`${v}${i}`);this.value=`${h}${d}`,a=h.length}else{const h=n.length>0&&!/\s$/.test(n)?`${n} `:n;this.value=`${h}${i}${d}`,a=h.length+i.length}}else{const o=this.value.length>0&&!/\s$/.test(this.value)?`${this.value} `:this.value;this.value=`${o}${i}`,a=this.value.length}this.closePopup(),this.dispatchEvent(new CustomEvent("mi-input",{bubbles:!0,composed:!0,detail:{value:this.value}})),this.updateComplete.then(()=>{var n;const o=(n=this.shadowRoot)==null?void 0:n.querySelector(".mi-textarea");this.syncTextareaHeight(o),o&&(o.focus(),o.setSelectionRange(a,a))})}handleKeyDown(e){if(e.isComposing||e.keyCode===229)return;const t=this.filteredSuggestions;if(this.popupMode&&t.length>0){if(e.key==="ArrowDown"){e.preventDefault(),this.activeSuggestion=(this.activeSuggestion+1)%t.length;return}if(e.key==="ArrowUp"){e.preventDefault(),this.activeSuggestion=this.activeSuggestion<=0?t.length-1:this.activeSuggestion-1;return}if(e.key==="Enter"&&!e.shiftKey){e.preventDefault(),this.applySuggestion(t[this.activeSuggestion]);return}}e.key==="Enter"&&!e.shiftKey&&(e.preventDefault(),this.submit())}submit(){var s;if(this.disabled)return;if(this.streaming){this.dispatchEvent(new CustomEvent("mi-stop",{bubbles:!0,composed:!0}));return}const e=this.value.trim();if(!e)return;const t=Array.isArray(this.models)?this.models:[],i=Array.isArray(this.attachments)?this.attachments:[],a=this.selectedModel||((s=t[0])==null?void 0:s.id)||"";this.dispatchEvent(new CustomEvent("mi-submit",{bubbles:!0,composed:!0,detail:{value:e,model:a,attachments:[...i]}})),this.value="",this.closePopup(),this.updateComplete.then(()=>this.syncTextareaHeight())}removeAttachment(e){const t=Array.isArray(this.attachments)?this.attachments:[];this.attachments=t.filter(i=>i!==e),this.dispatchEvent(new CustomEvent("mi-attachments-change",{bubbles:!0,composed:!0,detail:{attachments:this.attachments}}))}render(){var o;const e=this.filteredSuggestions,t=Array.isArray(this.models)?this.models:[],i=Array.isArray(this.slashCommands)?this.slashCommands:[],a=Array.isArray(this.attachments)?this.attachments:[],s=this.selectedModel||((o=t[0])==null?void 0:o.id)||"";return c`
      <div part="base" class="mi-composer">
        ${a.length>0?c`
              <div class="mi-chips">
                ${a.map(n=>c`
                    <span class="mi-chip">
                      <span>${n}</span>
                      <button
                        type="button"
                        class="mi-chip-rm"
                        aria-label=${`Remove ${n}`}
                        @click=${()=>this.removeAttachment(n)}
                      >
                        ×
                      </button>
                    </span>
                  `)}
              </div>
            `:k}

        <textarea
          class="mi-textarea"
          rows="1"
          aria-label="AI prompt input"
          placeholder=${this.placeholder}
          .value=${this.value}
          ?disabled=${this.disabled}
          @input=${n=>this.handleInput(n)}
          @keydown=${n=>this.handleKeyDown(n)}
        ></textarea>

        <div class="mi-bar">
          <div class="mi-bar-left">
            ${this.showAttach?c`
                  <button
                    type="button"
                    class="mi-icon-btn"
                    aria-label="Attach context"
                    ?disabled=${this.disabled}
                    @click=${()=>this.dispatchEvent(new CustomEvent("mi-attach",{bubbles:!0,composed:!0}))}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                    <span>Attach</span>
                  </button>
                `:k}

            ${i.length>0?c`
                  <button
                    type="button"
                    class="mi-icon-btn"
                    aria-label="Insert slash skill"
                    ?disabled=${this.disabled}
                    @click=${()=>this.openPopup("/","")}
                  >
                    / Skills
                  </button>
                `:k}

            ${t.length>0?c`
                  <select
                    class="mi-model-select"
                    aria-label="Select AI model"
                    .value=${s}
                    ?disabled=${this.disabled}
                    @change=${n=>{const d=n.target.value;this.selectedModel=d,this.dispatchEvent(new CustomEvent("mi-model-change",{bubbles:!0,composed:!0,detail:{model:d}}))}}
                  >
                    ${t.map(n=>c`<option value=${n.id} ?selected=${n.id===s}>${n.label}</option>`)}
                  </select>
                `:k}
          </div>

          <div class="mi-bar-right">
            ${this.showVoice?c`
                  <button
                    type="button"
                    class=${`mi-icon-btn ${this.listening?"mi-icon-btn--listening":""}`}
                    aria-label=${this.listening?"Stop voice input":"Start voice input"}
                    aria-pressed=${this.listening?"true":"false"}
                    ?disabled=${this.disabled}
                    @click=${()=>this.dispatchEvent(new CustomEvent("mi-voice-toggle",{bubbles:!0,composed:!0,detail:{listening:!this.listening}}))}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                      <path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3" />
                    </svg>
                  </button>
                `:k}

            <button
              type="button"
              class=${`mi-send-btn ${this.streaming?"mi-send-btn--stop":""}`}
              ?disabled=${this.disabled||!this.streaming&&!this.value.trim()}
              @click=${()=>this.submit()}
            >
              ${this.streaming?"Stop":"Send"}
            </button>
          </div>
        </div>
      </div>

      ${this.popupMode&&e.length>0?c`
            <div class="mi-popup">
              <div id="mi-comp-pop-head" class="mi-popup-head">${this.popupMode==="/"?"Slash Skills":"Context Mentions"}</div>
              <div role="listbox" aria-labelledby="mi-comp-pop-head">
                ${e.map((n,d)=>c`
                    <div
                      role="option"
                      aria-selected=${d===this.activeSuggestion?"true":"false"}
                      class=${`mi-sug-item ${d===this.activeSuggestion?"mi-sug-item--active":""}`}
                      @mousedown=${u=>u.preventDefault()}
                      @mouseenter=${()=>this.activeSuggestion=d}
                      @click=${()=>this.applySuggestion(n)}
                    >
                      <span class="mi-sug-label">${this.popupMode}${n.label}</span>
                      ${n.description?c`<span class="mi-sug-desc">${n.description}</span>`:k}
                    </div>
                  `)}
              </div>
            </div>
          `:k}
    `}},hi.styles=K`
    :host {
      display: block;
      min-width: 0;
      max-width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
    }

    .mi-composer {
      border-radius: var(--mi-radius-xl, 16px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      box-shadow: var(--mi-shadow-md, 0 6px 22px rgba(15, 23, 42, 0.08));
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      transition: border-color 140ms ease, box-shadow 140ms ease;
    }

    .mi-composer:focus-within {
      border-color: var(--mi-primary, #7C3AED);
      box-shadow: 0 0 0 3px var(--mi-primary-glow, rgba(124, 58, 237, 0.16));
    }

    .mi-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .mi-chip {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 2px 8px;
      border-radius: 999px;
      font-size: 0.74rem;
      font-weight: 600;
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #6D28D9);
    }

    .mi-chip-rm {
      border: none;
      background: transparent;
      color: inherit;
      cursor: pointer;
      padding: 0 3px;
      border-radius: 4px;
      font-size: 0.88rem;
      line-height: 1;
    }

    .mi-chip-rm:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-textarea {
      width: 100%;
      box-sizing: border-box;
      min-height: 44px;
      max-height: 180px;
      resize: none;
      border: none;
      background: transparent;
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.92rem;
      line-height: 1.5;
      padding: 4px 2px;
      outline: none;
    }

    .mi-textarea::placeholder {
      color: var(--mi-text-muted, #475569);
    }

    @media (max-width: 640px) {
      .mi-textarea { font-size: 1rem; }
    }

    .mi-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 8px;
      padding-top: 6px;
      border-top: 1px solid color-mix(in srgb, var(--mi-border, #E2E8F0) 75%, transparent);
    }

    .mi-bar-left,
    .mi-bar-right {
      display: inline-flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 6px;
      min-width: 0;
      max-width: 100%;
    }

    .mi-icon-btn {
      min-width: 34px;
      height: 34px;
      padding: 0 8px;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FAFC);
      color: var(--mi-text-secondary, #334155);
      font-family: inherit;
      font-size: 0.78rem;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      cursor: pointer;
      transition: border-color 120ms ease, background-color 120ms ease, color 120ms ease;
    }

    .mi-icon-btn:hover:not(:disabled) {
      border-color: var(--mi-primary, #7C3AED);
      color: var(--mi-primary-text, #6D28D9);
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-icon-btn--listening {
      border-color: var(--mi-danger, #DC2626);
      background: var(--mi-danger-bg, #FEE2E2);
      color: var(--mi-danger-text, #B91C1C);
    }

    .mi-model-select {
      height: 34px;
      max-width: 100%;
      padding: 0 8px;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FAFC);
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.78rem;
      font-weight: 600;
      cursor: pointer;
    }

    .mi-send-btn {
      height: 34px;
      padding: 0 14px;
      border-radius: var(--mi-radius-md, 8px);
      border: none;
      background: var(--mi-primary, #7C3AED);
      color: var(--mi-primary-fg, #FFFFFF);
      font-family: inherit;
      font-size: 0.82rem;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      cursor: pointer;
      transition: background-color 120ms ease;
    }

    .mi-send-btn:hover:not(:disabled) {
      background: var(--mi-primary-hover, #6D28D9);
    }

    .mi-send-btn--stop {
      border: 1px solid var(--mi-danger, #DC2626);
      background: var(--mi-danger-bg, #FEE2E2);
      color: var(--mi-danger-text, #B91C1C);
    }

    .mi-send-btn--stop:hover:not(:disabled) {
      background: var(--mi-danger-bg, #FEE2E2);
      border-color: var(--mi-danger-text, #B91C1C);
    }

    .mi-send-btn:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    .mi-icon-btn:focus-visible,
    .mi-model-select:focus-visible,
    .mi-send-btn:focus-visible,
    .mi-sug-item:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    /* Floating Slash / Mention Popup */
    .mi-popup {
      position: fixed;
      top: 0;
      left: 0;
      z-index: var(--mi-z-popover, 1300);
      width: min(320px, calc(100vw - 24px));
      max-height: 240px;
      overflow-y: auto;
      padding: 6px;
      border-radius: var(--mi-radius-lg, 12px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      box-shadow: var(--mi-shadow-lg, 0 16px 40px rgba(15, 23, 42, 0.2));
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .mi-popup-head {
      padding: 4px 8px 6px;
      font-size: 0.7rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--mi-text-muted, #475569);
    }

    .mi-sug-item {
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: 1px;
      padding: 8px 10px;
      border: none;
      border-radius: var(--mi-radius-md, 8px);
      background: transparent;
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      text-align: left;
      cursor: pointer;
    }

    .mi-sug-item--active,
    .mi-sug-item:hover {
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-sug-label {
      font-size: 0.84rem;
      font-weight: 600;
    }

    .mi-sug-desc {
      font-size: 0.74rem;
      color: var(--mi-text-muted, #475569);
    }

    @media (pointer: coarse) {
      .mi-icon-btn,
      .mi-send-btn,
      .mi-model-select {
        min-height: 44px;
      }
      .mi-chip-rm {
        min-width: 28px;
        min-height: 28px;
      }
      .mi-model-select {
        font-size: 1rem;
      }
    }
  `,hi);l([m({type:String})],de.prototype,"value");l([m({type:String})],de.prototype,"placeholder");l([m({type:Boolean})],de.prototype,"disabled");l([m({type:Boolean})],de.prototype,"streaming");l([m({attribute:!1})],de.prototype,"models");l([m({type:String,attribute:"selected-model"})],de.prototype,"selectedModel");l([m({attribute:!1})],de.prototype,"slashCommands");l([m({attribute:!1})],de.prototype,"mentions");l([m({attribute:!1})],de.prototype,"attachments");l([m({type:Boolean,attribute:"show-attach"})],de.prototype,"showAttach");l([m({type:Boolean,attribute:"show-voice"})],de.prototype,"showVoice");l([m({type:Boolean})],de.prototype,"listening");l([P()],de.prototype,"popupMode");l([P()],de.prototype,"popupQuery");l([P()],de.prototype,"activeSuggestion");function As(r="mi-ai-composer"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,de)}var Bs=new Set(["P","BR","STRONG","B","EM","I","U","S","CODE"]);function yn(r){const e=document.createDocumentFragment();if(!r)return e;if(typeof DOMParser>"u"){const a=document.createElement("p");return a.textContent=r,e.appendChild(a),e}const t=new DOMParser().parseFromString(r,"text/html"),i=(a,s)=>{for(const o of Array.from(a.childNodes))if(o.nodeType===Node.TEXT_NODE)s.appendChild(document.createTextNode(o.textContent??""));else if(o.nodeType===Node.ELEMENT_NODE){const n=o,d=n.tagName.toUpperCase();if(d==="SCRIPT"||d==="STYLE"||d==="IFRAME"||d==="OBJECT")continue;if(Bs.has(d)){const u=document.createElement(d.toLowerCase());i(n,u),s.appendChild(u)}else i(n,s)}};return i(t.body,e),e}function fr(r){const e=i=>i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),t=i=>{if(i.nodeType===Node.TEXT_NODE)return e(i.textContent??"");if(i.nodeType!==Node.ELEMENT_NODE)return"";const a=i,s=a.tagName.toUpperCase();if(s==="BR")return"<br>";const o=Array.from(a.childNodes).map(t).join("");if(Bs.has(s)){const n=s.toLowerCase();return`<${n}>${o}</${n}>`}return s==="DIV"?o?`<p>${o}</p>`:"":o};return Array.from(r.childNodes).map(t).join("")}var gi,_e=(gi=class extends U{constructor(){super(...arguments),this.value="",this.label="AI Writing Canvas",this.hint="Select any text to launch Ask AI & formatting",this.aiLabel="Ask AI",this.readonly=!1,this.toolbarVisible=!1,this.toolbarTop=0,this.toolbarLeft=0,this.selectedText="",this.savedRange=null,this.lastSerialized="",this.onOutsidePointerDown=e=>{this.toolbarVisible&&(e.composedPath().includes(this)||this.hideToolbar())},this.onViewportChange=()=>{this.toolbarVisible&&this.hideToolbar()},this.onSelectionChange=()=>{var i,a;const e=(i=this.shadowRoot)==null?void 0:i.querySelector(".mi-surface");if(!e)return;const t=this.getActiveRange();if(!t){((a=this.shadowRoot)==null?void 0:a.activeElement)===e&&(this.selectedText="",this.savedRange=null,this.hideToolbar());return}e.contains(t.commonAncestorContainer)&&this.checkSelection()},this.checkSelection=()=>{var u,h;const e=(u=this.shadowRoot)==null?void 0:u.querySelector(".mi-surface"),t=this.getActiveRange();if(!e||!t||t.collapsed){this.selectedText="",this.savedRange=null,this.hideToolbar();return}if(!e.contains(t.commonAncestorContainer)){this.hideToolbar();return}const i=t.toString().trim();if(!i){this.selectedText="",this.savedRange=null,this.hideToolbar();return}this.selectedText=i,this.savedRange=t.cloneRange();const a=t.getBoundingClientRect(),s=typeof window<"u"?window.innerWidth:1280,o=typeof window<"u"?window.innerHeight:800,n=280,d=a.top<56?Math.min(o-48,Math.round(a.bottom+8)):Math.round(a.top-48);this.toolbarTop=Math.max(8,d),this.toolbarLeft=Math.max(8,Math.min(Math.round(a.left+a.width/2-n/2),s-n-8)),this.toolbarVisible=!0,(h=this.releaseOverlay)==null||h.call(this),this.releaseOverlay=ue(()=>this.hideToolbar())},this.handlePaste=e=>{var a;if(e.preventDefault(),this.readonly)return;const t=((a=e.clipboardData)==null?void 0:a.getData("text/plain"))??"";if(!t)return;const i=this.getActiveSelection();if(i&&i.rangeCount>0){const s=i.getRangeAt(0);s.deleteContents();const o=document.createTextNode(t);s.insertNode(o),s.setStartAfter(o),s.collapse(!0),i.removeAllRanges(),i.addRange(s),this.emitChange()}}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(document.addEventListener("pointerdown",this.onOutsidePointerDown,!0),document.addEventListener("selectionchange",this.onSelectionChange)),typeof window<"u"&&(window.addEventListener("scroll",this.onViewportChange,!0),window.addEventListener("resize",this.onViewportChange))}firstUpdated(){this.syncContentFromProp()}updated(e){e.has("value")&&this.value!==this.lastSerialized&&this.syncContentFromProp()}disconnectedCallback(){typeof document<"u"&&(document.removeEventListener("pointerdown",this.onOutsidePointerDown,!0),document.removeEventListener("selectionchange",this.onSelectionChange)),typeof window<"u"&&(window.removeEventListener("scroll",this.onViewportChange,!0),window.removeEventListener("resize",this.onViewportChange)),this.hideToolbar(),super.disconnectedCallback()}syncContentFromProp(){var t;const e=(t=this.shadowRoot)==null?void 0:t.querySelector(".mi-surface");e&&(e.replaceChildren(yn(this.value)),this.lastSerialized=fr(e))}hideToolbar(){var e;this.toolbarVisible=!1,(e=this.releaseOverlay)==null||e.call(this),this.releaseOverlay=void 0}getActiveSelection(){const e=this.shadowRoot;if(e&&typeof e.getSelection=="function"){const t=e.getSelection();if(t&&t.rangeCount>0)return t}return typeof window<"u"?window.getSelection():null}getActiveRange(){const e=this.getActiveSelection();if(!e)return null;const t=e;if(this.shadowRoot&&typeof t.getComposedRanges=="function")try{const i=t.getComposedRanges({shadowRoots:[this.shadowRoot]});if(i.length>0&&!i[0].collapsed){const a=document.createRange();return a.setStart(i[0].startContainer,i[0].startOffset),a.setEnd(i[0].endContainer,i[0].endOffset),a}}catch{}return e.rangeCount>0?e.getRangeAt(0):null}emitChange(){var i;const e=(i=this.shadowRoot)==null?void 0:i.querySelector(".mi-surface");if(!e)return;const t=fr(e);this.lastSerialized=t,this.value=t,this.dispatchEvent(new CustomEvent("mi-change",{bubbles:!0,composed:!0,detail:{text:e.textContent??"",html:t}}))}applyFormat(e){var h;if(this.readonly)return;const t=this.savedRange,i=(h=this.shadowRoot)==null?void 0:h.querySelector(".mi-surface");if(!t||t.collapsed||!i||!i.contains(t.commonAncestorContainer))return;const a={bold:"strong",italic:"em",underline:"u",strike:"s",code:"code"};if(t.cloneContents().querySelector("p, div")){const f=t.toString();if(!f)return;t.deleteContents();const v=document.createElement(a[e]);v.textContent=f,t.insertNode(v);const w=document.createRange();w.selectNodeContents(v),this.savedRange=w.cloneRange(),this.selectedText=f.trim();const C=this.getActiveSelection();C&&(C.removeAllRanges(),C.addRange(w)),this.emitChange();return}const o=document.createElement(a[e]),n=t.extractContents();o.appendChild(n),t.insertNode(o);const d=document.createRange();d.selectNodeContents(o),this.savedRange=d.cloneRange(),this.selectedText=(o.textContent??"").trim();const u=this.getActiveSelection();u&&(u.removeAllRanges(),u.addRange(d)),this.emitChange()}triggerAi(){var t,i;const e=this.selectedText||(((i=(t=this.shadowRoot)==null?void 0:t.querySelector(".mi-surface"))==null?void 0:i.textContent)??"").trim();e&&(this.dispatchEvent(new CustomEvent("mi-ai-request",{bubbles:!0,composed:!0,detail:{selectedText:e,action:"improve"}})),this.hideToolbar())}replaceSelection(e){var s;const t=this.savedRange,i=(s=this.shadowRoot)==null?void 0:s.querySelector(".mi-surface");if(!t||!i||!i.contains(t.commonAncestorContainer))return;t.deleteContents();const a=document.createTextNode(e);t.insertNode(a),this.savedRange=null,this.emitChange()}renderToolbarControls(){return c`
      <button type="button" class="mi-ai-btn" @mousedown=${e=>e.preventDefault()} @click=${()=>this.triggerAi()}>
        <span aria-hidden="true">✦</span>
        <span>${this.aiLabel}</span>
      </button>
      <span class="mi-sep" aria-hidden="true"></span>
      <button type="button" class="mi-fmt-btn" aria-label="Bold" @mousedown=${e=>e.preventDefault()} @click=${()=>this.applyFormat("bold")}><strong>B</strong></button>
      <button type="button" class="mi-fmt-btn" aria-label="Italic" @mousedown=${e=>e.preventDefault()} @click=${()=>this.applyFormat("italic")}><em>I</em></button>
      <button type="button" class="mi-fmt-btn" aria-label="Underline" @mousedown=${e=>e.preventDefault()} @click=${()=>this.applyFormat("underline")}><u>U</u></button>
      <button type="button" class="mi-fmt-btn" aria-label="Strikethrough" @mousedown=${e=>e.preventDefault()} @click=${()=>this.applyFormat("strike")}><s>S</s></button>
      <button type="button" class="mi-fmt-btn" aria-label="Inline code" @mousedown=${e=>e.preventDefault()} @click=${()=>this.applyFormat("code")}>&lt;/&gt;</button>
    `}render(){return c`
      <div part="base" class="mi-editor-shell">
        <div class="mi-editor-head">
          <span class="mi-editor-label">${this.label}</span>
          <span>${this.hint}</span>
        </div>

        ${this.readonly?k:c`
              <div class="mi-sticky-bar" role="toolbar" aria-label="Editor formatting and AI actions">
                ${this.renderToolbarControls()}
              </div>
            `}

        <div
          class="mi-surface"
          role="textbox"
          aria-multiline="true"
          aria-label=${this.label}
          contenteditable=${this.readonly?"false":"true"}
          @mouseup=${this.checkSelection}
          @keyup=${this.checkSelection}
          @input=${()=>this.emitChange()}
          @paste=${this.handlePaste}
        ></div>
      </div>

      ${this.toolbarVisible&&!this.readonly?c`
            <div
              class="mi-toolbar"
              role="toolbar"
              aria-label="Selection formatting and Ask AI"
              style=${`top: ${this.toolbarTop}px; left: ${this.toolbarLeft}px;`}
            >
              ${this.renderToolbarControls()}
            </div>
          `:k}
    `}},gi.styles=K`
    :host {
      display: block;
      min-width: 0;
      max-width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
    }

    .mi-editor-shell {
      position: relative;
      border-radius: var(--mi-radius-xl, 16px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      box-shadow: var(--mi-shadow-sm, 0 1px 3px rgba(15, 23, 42, 0.06));
      overflow: hidden;
    }

    .mi-editor-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 8px 14px;
      border-bottom: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FAFC);
      font-size: 0.78rem;
      color: var(--mi-text-muted, #475569);
    }

    .mi-editor-label {
      font-weight: 600;
      color: var(--mi-text, #0F172A);
    }

    .mi-toolbar {
      position: fixed;
      top: 0;
      left: 0;
      z-index: var(--mi-z-popover, 1300);
      display: inline-flex;
      align-items: center;
      gap: 2px;
      padding: 4px 6px;
      border-radius: 999px;
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      box-shadow: var(--mi-shadow-lg, 0 14px 36px rgba(15, 23, 42, 0.22));
      animation: mi-ed-in 120ms ease;
    }

    @keyframes mi-ed-in {
      from { opacity: 0; transform: translateY(4px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-toolbar { animation: none; }
    }

    .mi-sticky-bar {
      display: none;
      align-items: center;
      flex-wrap: wrap;
      gap: 4px;
      padding: 6px 10px;
      border-bottom: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface-alt, #F1F5F9);
    }

    @media (pointer: coarse) {
      .mi-toolbar { display: none; }
      .mi-sticky-bar { display: flex; }
    }

    .mi-ai-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      height: 30px;
      padding: 0 10px;
      border: none;
      border-radius: 999px;
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #6D28D9);
      font-family: inherit;
      font-size: 0.78rem;
      font-weight: 700;
      cursor: pointer;
    }

    .mi-ai-btn:hover {
      background: var(--mi-primary, #7C3AED);
      color: var(--mi-primary-fg, #FFFFFF);
    }

    .mi-sep {
      width: 1px;
      height: 18px;
      background: var(--mi-border, #E2E8F0);
      margin: 0 4px;
    }

    .mi-fmt-btn {
      min-width: 28px;
      height: 28px;
      padding: 0 6px;
      border: none;
      border-radius: 6px;
      background: transparent;
      color: var(--mi-text, #0F172A);
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.78rem;
      font-weight: 600;
      cursor: pointer;
    }

    .mi-fmt-btn:hover {
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-ai-btn:focus-visible,
    .mi-fmt-btn:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-surface {
      min-height: 140px;
      padding: 16px;
      outline: none;
      font-size: 0.94rem;
      line-height: 1.65;
      color: var(--mi-text, #0F172A);
    }

    .mi-surface p {
      margin: 0 0 10px;
    }

    .mi-surface p:last-child {
      margin-bottom: 0;
    }

    .mi-surface code {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.84em;
      padding: 1px 5px;
      border-radius: 5px;
      background: var(--mi-surface-alt, #F1F5F9);
    }

    @media (pointer: coarse) {
      .mi-ai-btn,
      .mi-fmt-btn {
        min-height: 44px;
        min-width: 44px;
      }
      .mi-surface {
        font-size: 1rem;
      }
    }
  `,gi);l([m({type:String})],_e.prototype,"value");l([m({type:String})],_e.prototype,"label");l([m({type:String})],_e.prototype,"hint");l([m({type:String,attribute:"ai-label"})],_e.prototype,"aiLabel");l([m({type:Boolean})],_e.prototype,"readonly");l([P()],_e.prototype,"toolbarVisible");l([P()],_e.prototype,"toolbarTop");l([P()],_e.prototype,"toolbarLeft");l([P()],_e.prototype,"selectedText");function _s(r="mi-ai-editor"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,_e)}var fi,$e=(fi=class extends U{constructor(){super(...arguments),this.open=!1,this.variant="info",this.confirmVariant="auto",this.title="",this.message="",this.confirmText="OK",this.cancelText="Cancel",this.showCancel=!1,this.sound=!0,this.closeOnBackdrop=!0}updated(e){var t,i,a;e.has("open")&&(this.open?(this.sound&&Oe({success:"success",error:"error",warning:"warning",info:"info",confirm:"info"}[this.variant]),(t=this.releaseOverlay)==null||t.call(this),this.releaseOverlay=ue(()=>this.handleCancel()),this.updateComplete.then(()=>{var o,n;if(!this.open||!this.isConnected)return;const s=(o=this.shadowRoot)==null?void 0:o.querySelector(".mi-card");s&&((n=this.releaseFocusTrap)==null||n.call(this),this.releaseFocusTrap=Aa(s))})):((i=this.releaseOverlay)==null||i.call(this),this.releaseOverlay=void 0,(a=this.releaseFocusTrap)==null||a.call(this),this.releaseFocusTrap=void 0))}disconnectedCallback(){var e,t;(e=this.releaseOverlay)==null||e.call(this),this.releaseOverlay=void 0,(t=this.releaseFocusTrap)==null||t.call(this),super.disconnectedCallback()}handleConfirm(){this.open=!1,this.dispatchEvent(new CustomEvent("mi-confirm",{bubbles:!0,composed:!0}))}handleCancel(){this.open=!1,this.dispatchEvent(new CustomEvent("mi-cancel",{bubbles:!0,composed:!0}))}renderIcon(){switch(this.variant){case"success":return c`
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        `;case"error":return c`
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        `;case"warning":return c`
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 9v4" />
            <path d="M12 17h.01" />
            <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          </svg>
        `;case"confirm":return c`
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <path d="M12 17h.01" />
          </svg>
        `;default:return c`
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4" />
            <path d="M12 8h.01" />
          </svg>
        `}}resolveConfirmTone(){return this.confirmVariant==="primary"||this.confirmVariant==="danger"||this.confirmVariant==="warning"||this.confirmVariant==="success"?this.confirmVariant:this.variant==="error"?"danger":this.variant==="warning"?"warning":"primary"}render(){if(!this.open)return null;const e=this.resolveConfirmTone(),t=e==="primary"?"mi-btn mi-btn--confirm":`mi-btn mi-btn--confirm mi-btn--${e}`;return c`
      <div
        part="overlay"
        class="mi-overlay"
        @click=${i=>{this.closeOnBackdrop&&i.target===i.currentTarget&&this.handleCancel()}}
      >
        <div part="base" class="mi-card" role="alertdialog" aria-modal="true" aria-label=${this.title}>
          <div part="icon" class=${`mi-halo mi-halo--${this.variant}`} aria-hidden="true">
            ${this.renderIcon()}
          </div>
          <h3 part="title" class="mi-title">${this.title}</h3>
          ${this.message?c`<p part="message" class="mi-message">${this.message}</p>`:null}
          <slot></slot>
          <div class="mi-actions">
            ${this.showCancel?c`
                  <button type="button" class="mi-btn mi-btn--cancel" @click=${this.handleCancel}>
                    ${this.cancelText}
                  </button>
                `:null}
            <button
              type="button"
              class=${t}
              @click=${this.handleConfirm}
            >
              ${this.confirmText}
            </button>
          </div>
        </div>
      </div>
    `}},fi.styles=K`
    :host {
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    .mi-overlay {
      position: fixed;
      inset: 0;
      z-index: var(--mi-z-alert, 1600);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      background: rgba(7, 11, 20, 0.62);
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
      animation: mi-fade-in 150ms ease;
    }

    .mi-card {
      width: 100%;
      max-width: 420px;
      padding: 28px 24px 24px;
      border-radius: var(--mi-radius-xl, 16px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text, #0F172A);
      box-shadow: var(--mi-shadow-lg, 0 24px 56px rgba(0, 0, 0, 0.32));
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
      animation: mi-alert-spring 240ms cubic-bezier(0.18, 0.96, 0.32, 1.12);
    }

    .mi-halo {
      width: 60px;
      height: 60px;
      border-radius: 9999px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 4px;
      animation: mi-halo-pop 340ms cubic-bezier(0.2, 1.1, 0.35, 1.15);
    }

    .mi-halo--success {
      background: var(--mi-success-bg, #DCFCE7);
      color: var(--mi-success-text, #15803D);
      box-shadow: 0 0 0 8px rgba(34, 197, 94, 0.12);
    }

    .mi-halo--error {
      background: var(--mi-danger-bg, #FEE2E2);
      color: var(--mi-danger-text, #B91C1C);
      box-shadow: 0 0 0 8px rgba(239, 68, 68, 0.12);
    }

    .mi-halo--warning {
      background: var(--mi-warning-bg, #FEF3C7);
      color: var(--mi-warning-text, #B45309);
      box-shadow: 0 0 0 8px rgba(245, 158, 11, 0.12);
    }

    .mi-halo--info {
      background: var(--mi-info-bg, #E0F2FE);
      color: var(--mi-info-text, #0369A1);
      box-shadow: 0 0 0 8px rgba(56, 189, 248, 0.14);
    }

    .mi-halo--confirm {
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #6D28D9);
      box-shadow: 0 0 0 8px var(--mi-primary-glow, rgba(124, 58, 237, 0.16));
    }

    .mi-title {
      margin: 0;
      font-size: 1.125rem;
      font-weight: 700;
      line-height: 1.3;
    }

    .mi-message {
      margin: 0;
      font-size: 0.875rem;
      line-height: 1.55;
      color: var(--mi-text-secondary, #334155);
      max-width: 36ch;
    }

    .mi-actions {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      width: 100%;
      margin-top: 10px;
    }

    .mi-btn {
      flex: 1;
      max-width: 170px;
      height: 40px;
      padding: 0 18px;
      border-radius: var(--mi-radius-md, 8px);
      font-family: inherit;
      font-size: 0.875rem;
      font-weight: 600;
      cursor: pointer;
      transition: transform 140ms ease, filter 140ms ease, background-color 140ms ease;
    }

    .mi-btn:active {
      transform: scale(0.98);
    }

    .mi-btn:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-btn--cancel {
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FBFF);
      color: var(--mi-text, #0F172A);
    }

    .mi-btn--cancel:hover {
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-btn--confirm {
      border: none;
      background: var(--mi-primary, #7C3AED);
      color: #FFFFFF;
    }

    .mi-btn--confirm:hover {
      background: var(--mi-primary-hover, #6D28D9);
    }

    .mi-btn--danger {
      background: var(--mi-danger, #DC2626);
    }

    .mi-btn--danger:hover {
      background: var(--mi-danger-hover, #B91C1C);
    }

    .mi-btn--warning {
      background: var(--mi-alert-warning-bg, #B45309);
      color: var(--mi-primary-fg, #FFFFFF);
    }

    .mi-btn--warning:hover {
      background: var(--mi-alert-warning-hover, #92400E);
    }

    .mi-btn--success {
      background: var(--mi-alert-success-bg, #15803D);
      color: var(--mi-primary-fg, #FFFFFF);
    }

    .mi-btn--success:hover {
      background: var(--mi-alert-success-hover, #166534);
    }

    @media (pointer: coarse) {
      .mi-btn {
        min-height: 44px;
      }
    }

    @keyframes mi-fade-in {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes mi-alert-spring {
      from { opacity: 0; transform: scale(0.9) translateY(10px); }
      to { opacity: 1; transform: scale(1) translateY(0); }
    }

    @keyframes mi-halo-pop {
      0% { transform: scale(0.6); opacity: 0; }
      70% { transform: scale(1.08); opacity: 1; }
      100% { transform: scale(1); }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-overlay,
      .mi-card,
      .mi-halo {
        animation: none;
      }
    }
  `,fi);l([m({type:Boolean,reflect:!0})],$e.prototype,"open");l([m({type:String,reflect:!0})],$e.prototype,"variant");l([m({type:String,attribute:"confirm-variant"})],$e.prototype,"confirmVariant");l([m({type:String})],$e.prototype,"title");l([m({type:String})],$e.prototype,"message");l([m({type:String,attribute:"confirm-text"})],$e.prototype,"confirmText");l([m({type:String,attribute:"cancel-text"})],$e.prototype,"cancelText");l([m({type:Boolean,attribute:"show-cancel"})],$e.prototype,"showCancel");l([m({type:Boolean})],$e.prototype,"sound");l([m({type:Boolean,attribute:"close-on-backdrop"})],$e.prototype,"closeOnBackdrop");function Pa(r="mi-alert"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,$e)}function Ts(r){return typeof document>"u"?Promise.resolve(!1):(Pa(),new Promise(e=>{const t=document.createElement("mi-alert");t.variant=r.variant??"info",t.confirmVariant=r.confirmVariant??"auto",t.title=r.title,t.message=r.message??"",t.confirmText=r.confirmText??"OK",t.cancelText=r.cancelText??"Cancel",t.showCancel=r.showCancel??!1,t.sound=r.sound??!0,t.closeOnBackdrop=r.closeOnBackdrop??!0;const i=a=>{t.remove(),e(a)};t.addEventListener("mi-confirm",()=>i(!0),{once:!0}),t.addEventListener("mi-cancel",()=>i(!1),{once:!0}),document.body.appendChild(t),requestAnimationFrame(()=>{t.open=!0})}))}var bi,Xe=(bi=class extends U{constructor(){super(...arguments),this.src="",this.name="",this.alt="",this.size="md",this.shape="circle",this.status="none",this.imgError=!1}willUpdate(e){e.has("src")&&(this.imgError=!1)}get initials(){const e=this.name.trim();if(!e)return"?";const t=e.split(/\s+/);return t.length===1?t[0].slice(0,2).toUpperCase():(t[0][0]+t[t.length-1][0]).toUpperCase()}render(){const e=fe(this.src,{allowDataImage:!0}),t=!!e&&!this.imgError;return c`
      <span
        part="base"
        class=${`mi-avatar mi-avatar--${this.shape} mi-size--${this.size}`}
        role="img"
        aria-label=${this.alt||this.name||"User avatar"}
      >
        ${t?c`<img src=${e} alt=${this.alt||this.name} @error=${()=>this.imgError=!0} />`:c`<span>${this.initials}</span>`}
      </span>
      ${this.status!=="none"?c`<span part="status" role="img" class=${`mi-status mi-status--${this.status}`} aria-label=${`Status: ${this.status}`}></span>`:null}
    `}},bi.styles=K`
    :host {
      display: inline-flex;
      position: relative;
      vertical-align: middle;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    .mi-avatar {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      font-weight: 700;
      letter-spacing: 0.02em;
      user-select: none;
      background: linear-gradient(135deg, var(--mi-primary, #7C3AED), var(--mi-accent, #38BDF8));
      color: #FFFFFF;
      border: 2px solid var(--mi-background, #FFFFFF);
      box-shadow: var(--mi-shadow-sm);
    }

    .mi-avatar--circle { border-radius: 9999px; }
    .mi-avatar--rounded { border-radius: var(--mi-radius-md, 10px); }

    .mi-size--xs { width: 24px; height: 24px; font-size: 0.65rem; }
    .mi-size--sm { width: 32px; height: 32px; font-size: 0.75rem; }
    .mi-size--md { width: 40px; height: 40px; font-size: 0.875rem; }
    .mi-size--lg { width: 52px; height: 52px; font-size: 1.05rem; }
    .mi-size--xl { width: 68px; height: 68px; font-size: 1.35rem; }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .mi-status {
      position: absolute;
      right: 0;
      bottom: 0;
      width: 28%;
      height: 28%;
      min-width: 9px;
      min-height: 9px;
      border-radius: 9999px;
      border: 2px solid var(--mi-background, #FFFFFF);
    }

    .mi-status--online { background: var(--mi-success, #22C55E); }
    .mi-status--busy { background: var(--mi-danger, #DC2626); }
    .mi-status--away { background: var(--mi-warning, #F59E0B); }
    .mi-status--offline { background: var(--mi-text-muted, #64748B); }
  `,bi);l([m({type:String})],Xe.prototype,"src");l([m({type:String})],Xe.prototype,"name");l([m({type:String})],Xe.prototype,"alt");l([m({type:String,reflect:!0})],Xe.prototype,"size");l([m({type:String,reflect:!0})],Xe.prototype,"shape");l([m({type:String,reflect:!0})],Xe.prototype,"status");l([P()],Xe.prototype,"imgError");function Ds(r="mi-avatar"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,Xe)}var vi,Je=(vi=class extends U{constructor(){super(...arguments),this.variant="primary",this.appearance="soft",this.size="md",this.pill=!0,this.dot=!1,this.pulse=!1,this.dismissible=!1}handleDismiss(){this.dispatchEvent(new CustomEvent("mi-dismiss",{bubbles:!0,composed:!0}))}render(){const e=["mi-badge",`mi-badge--${this.appearance}`,`mi-badge--${this.variant}`,`mi-badge--${this.size}`,this.pill?"mi-badge--pill":""].filter(Boolean).join(" ");return c`
      <span part="base" class=${e}>
        ${this.dot||this.pulse?c`<span class=${this.pulse?"mi-dot mi-dot--pulse":"mi-dot"} aria-hidden="true"></span>`:null}
        <slot></slot>
        ${this.dismissible?c`
              <button type="button" class="mi-dismiss" aria-label="Dismiss badge" @click=${this.handleDismiss}>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            `:null}
      </span>
    `}},vi.styles=K`
    :host {
      display: inline-flex;
      vertical-align: middle;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    .mi-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-weight: 600;
      line-height: 1;
      border-radius: var(--mi-radius-sm, 6px);
      border: 1px solid transparent;
      white-space: nowrap;
    }

    .mi-badge--pill {
      border-radius: 9999px;
    }

    .mi-badge--sm {
      height: 22px;
      padding: 0 8px;
      font-size: 0.7rem;
    }

    .mi-badge--md {
      height: 26px;
      padding: 0 10px;
      font-size: 0.75rem;
    }

    /* Soft variants (WCAG AA pill pairs) */
    .mi-badge--soft.mi-badge--primary {
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #6D28D9);
    }
    .mi-badge--soft.mi-badge--success {
      background: var(--mi-success-bg, #DCFCE7);
      color: var(--mi-success-text, #15803D);
    }
    .mi-badge--soft.mi-badge--warning {
      background: var(--mi-warning-bg, #FEF3C7);
      color: var(--mi-warning-text, #B45309);
    }
    .mi-badge--soft.mi-badge--danger {
      background: var(--mi-danger-bg, #FEE2E2);
      color: var(--mi-danger-text, #B91C1C);
    }
    .mi-badge--soft.mi-badge--info {
      background: var(--mi-info-bg, #E0F2FE);
      color: var(--mi-info-text, #0369A1);
    }
    .mi-badge--soft.mi-badge--neutral {
      background: var(--mi-surface-alt, #F1F5F9);
      color: var(--mi-text-secondary, #334155);
    }

    /* Solid variants */
    .mi-badge--solid.mi-badge--primary {
      background: var(--mi-primary, #7C3AED);
      color: #FFFFFF;
    }
    .mi-badge--solid.mi-badge--success {
      background: #15803D;
      color: #FFFFFF;
    }
    .mi-badge--solid.mi-badge--warning {
      background: #B45309;
      color: #FFFFFF;
    }
    .mi-badge--solid.mi-badge--danger {
      background: var(--mi-danger, #DC2626);
      color: #FFFFFF;
    }
    .mi-badge--solid.mi-badge--info {
      background: #0369A1;
      color: #FFFFFF;
    }
    .mi-badge--solid.mi-badge--neutral {
      background: var(--mi-text, #0F172A);
      color: var(--mi-background, #FFFFFF);
    }

    /* Outline variants */
    .mi-badge--outline {
      background: transparent;
    }
    .mi-badge--outline.mi-badge--primary {
      border-color: var(--mi-primary, #7C3AED);
      color: var(--mi-primary-text, #6D28D9);
    }
    .mi-badge--outline.mi-badge--success {
      border-color: var(--mi-success, #16A34A);
      color: var(--mi-success-text, #15803D);
    }
    .mi-badge--outline.mi-badge--warning {
      border-color: var(--mi-warning, #D97706);
      color: var(--mi-warning-text, #B45309);
    }
    .mi-badge--outline.mi-badge--danger {
      border-color: var(--mi-danger, #DC2626);
      color: var(--mi-danger-text, #B91C1C);
    }
    .mi-badge--outline.mi-badge--info {
      border-color: var(--mi-info, #0284C7);
      color: var(--mi-info-text, #0369A1);
    }
    .mi-badge--outline.mi-badge--neutral {
      border-color: var(--mi-border-strong, #CBD5E1);
      color: var(--mi-text-secondary, #334155);
    }

    .mi-dot {
      position: relative;
      width: 6px;
      height: 6px;
      border-radius: 9999px;
      background: currentColor;
    }

    .mi-dot--pulse::after {
      content: '';
      position: absolute;
      inset: -2px;
      border-radius: 9999px;
      background: currentColor;
      opacity: 0.55;
      animation: mi-ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
    }

    @keyframes mi-ping {
      75%, 100% {
        transform: scale(2.1);
        opacity: 0;
      }
    }

    .mi-dismiss {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 14px;
      height: 14px;
      margin-right: -3px;
      padding: 0;
      border: none;
      border-radius: 9999px;
      background: transparent;
      color: currentColor;
      opacity: 0.72;
      cursor: pointer;
    }

    .mi-dismiss:hover {
      opacity: 1;
      background: rgba(15, 23, 42, 0.1);
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-dot--pulse::after {
        animation: none;
      }
    }
  `,vi);l([m({type:String,reflect:!0})],Je.prototype,"variant");l([m({type:String,reflect:!0})],Je.prototype,"appearance");l([m({type:String,reflect:!0})],Je.prototype,"size");l([m({type:Boolean,reflect:!0})],Je.prototype,"pill");l([m({type:Boolean,reflect:!0})],Je.prototype,"dot");l([m({type:Boolean,reflect:!0})],Je.prototype,"pulse");l([m({type:Boolean,reflect:!0})],Je.prototype,"dismissible");function Is(r="mi-badge"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,Je)}var yi,lt=(yi=class extends U{constructor(){super(...arguments),this.variant="info",this.appearance="soft",this.title="",this.message="",this.dismissible=!1,this.dismissed=!1}renderGlyph(){return this.variant==="success"?c`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`:this.variant==="warning"?c`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/></svg>`:this.variant==="danger"?c`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/></svg>`:c`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>`}handleDismiss(){this.dismissed=!0,this.dispatchEvent(new CustomEvent("mi-dismiss",{bubbles:!0,composed:!0}))}render(){return this.dismissed?null:c`
      <div
        part="base"
        class=${`mi-alert mi-alert--${this.appearance} mi-v--${this.variant}`}
        role=${this.variant==="danger"||this.variant==="warning"?"alert":"status"}
      >
        <span class="mi-icon" aria-hidden="true">${this.renderGlyph()}</span>
        <div class="mi-body">
          ${this.title?c`<div class="mi-title">${this.title}</div>`:null}
          <div class="mi-desc">${this.message}<slot></slot></div>
        </div>
        <div class="mi-actions">
          <slot name="action"></slot>
          ${this.dismissible?c`
                <button type="button" class="mi-dismiss" aria-label="Dismiss alert" @click=${this.handleDismiss}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
                </button>
              `:null}
        </div>
      </div>
    `}},yi.styles=K`
    :host {
      display: block;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    .mi-alert {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 13px 15px;
      border-radius: var(--mi-radius-lg, 12px);
      border: 1px solid transparent;
      font-size: 0.875rem;
      line-height: 1.5;
    }

    .mi-alert--accent {
      border-left-width: 4px;
    }

    /* Soft */
    .mi-alert--soft.mi-v--info, .mi-alert--accent.mi-v--info {
      background: var(--mi-info-bg, #E0F2FE); color: var(--mi-info-text, #075985); border-color: color-mix(in srgb, var(--mi-info, #0284C7) 35%, transparent);
    }
    .mi-alert--soft.mi-v--success, .mi-alert--accent.mi-v--success {
      background: var(--mi-success-bg, #DCFCE7); color: var(--mi-success-text, #15803D); border-color: color-mix(in srgb, var(--mi-success, #16A34A) 35%, transparent);
    }
    .mi-alert--soft.mi-v--warning, .mi-alert--accent.mi-v--warning {
      background: var(--mi-warning-bg, #FEF3C7); color: var(--mi-warning-text, #B45309); border-color: color-mix(in srgb, var(--mi-warning, #D97706) 35%, transparent);
    }
    .mi-alert--soft.mi-v--danger, .mi-alert--accent.mi-v--danger {
      background: var(--mi-danger-bg, #FEE2E2); color: var(--mi-danger-text, #B91C1C); border-color: color-mix(in srgb, var(--mi-danger, #DC2626) 35%, transparent);
    }
    .mi-alert--soft.mi-v--neutral, .mi-alert--accent.mi-v--neutral {
      background: var(--mi-surface-alt, #F1F5F9); color: var(--mi-text, #0F172A); border-color: var(--mi-border, #E2E8F0);
    }

    /* Solid */
    .mi-alert--solid.mi-v--info { background: #0369A1; color: #FFFFFF; }
    .mi-alert--solid.mi-v--success { background: #15803D; color: #FFFFFF; }
    .mi-alert--solid.mi-v--warning { background: #B45309; color: #FFFFFF; }
    .mi-alert--solid.mi-v--danger { background: #DC2626; color: #FFFFFF; }
    .mi-alert--solid.mi-v--neutral { background: #334155; color: #FFFFFF; }

    .mi-icon {
      display: inline-flex;
      margin-top: 2px;
      flex-shrink: 0;
    }

    .mi-body {
      flex: 1;
      min-width: 0;
    }

    .mi-title {
      font-weight: 700;
      margin: 0 0 2px;
    }

    .mi-desc {
      margin: 0;
    }

    .mi-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
    }

    .mi-dismiss {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 26px;
      height: 26px;
      border: none;
      border-radius: 6px;
      background: transparent;
      color: currentColor;
      opacity: 0.75;
      cursor: pointer;
    }

    .mi-dismiss:hover { opacity: 1; background: rgba(15, 23, 42, 0.08); }
  `,yi);l([m({type:String,reflect:!0})],lt.prototype,"variant");l([m({type:String,reflect:!0})],lt.prototype,"appearance");l([m({type:String})],lt.prototype,"title");l([m({type:String})],lt.prototype,"message");l([m({type:Boolean})],lt.prototype,"dismissible");l([P()],lt.prototype,"dismissed");function zs(r="mi-banner-alert"){typeof customElements<"u"&&!customElements.get(r)&&customElements.define(r,lt)}function xn(){ks(),rs(),Ur(),Ms(),Pr(),Jr(),Zr(),Cs(),Is(),Es(),Rr(),Dr(),as(),ts(),us(),Pa(),Ta(),Lr(),hs(),ys(),zs(),ls(),xs(),Ds(),ns(),ds(),is(),vs(),Nr(),$s(),cs(),bs(),Fs(),ws(),Ir(),_a(),Ss(),os(),Da(),ps(),Vr(),Xr(),ms(),As(),_s(),Qr(),es(),ss()}const wn=Object.freeze(Object.defineProperty({__proto__:null,MI_ICON_NAMES:vn,MiAccordionElement:Ct,MiAiComposerElement:de,MiAiEditorElement:_e,MiAlertElement:$e,MiAvatarElement:Xe,MiBadgeElement:Je,MiBannerAlertElement:lt,MiBreadcrumbElement:$t,MiButtonElement:Ae,MiButtonGroupElement:Ri,MiCalendarElement:le,MiCardElement:Mi,MiCheckboxElement:Qe,MiCommandPaletteElement:Be,MiContextMenuElement:nt,MiConversationElement:Ye,MiDatePickerElement:ie,MiDialogElement:Ve,MiDrawerElement:Ue,MiDropdownMenuElement:He,MiFileUploadElement:Ee,MiHoverCardElement:kt,MiIconElement:Ci,MiInputElement:pe,MiKanbanElement:be,MiNavMenuElement:wt,MiOtpInputElement:Ne,MiPaginationElement:we,MiPasswordInputElement:ke,MiPopoverElement:Fe,MiProgressElement:ve,MiQrCodeElement:ce,MiQuestionCardElement:me,MiRadioGroupElement:Me,MiSelectElement:oe,MiSignaturePadElement:re,MiSkeletonElement:Ge,MiSliderElement:Se,MiSpinnerElement:$i,MiStepperElement:ki,MiSwitchElement:Ke,MiTableElement:G,MiTabsElement:We,MiTagInputElement:Re,MiTaskListElement:xt,MiTextareaElement:he,MiToastContainerElement:oa,MiTooltipElement:vt,defineMiAccordion:Es,defineMiAiComposer:As,defineMiAiEditor:_s,defineMiAlert:Pa,defineMiAvatar:Ds,defineMiBadge:Is,defineMiBannerAlert:zs,defineMiBreadcrumb:ws,defineMiButton:ks,defineMiButtonGroup:$s,defineMiCalendar:Da,defineMiCard:Cs,defineMiCheckbox:Ms,defineMiCommandPalette:Ss,defineMiContextMenu:Fs,defineMiConversation:ms,defineMiDatePicker:ps,defineMiDialog:us,defineMiDrawer:hs,defineMiDropdownMenu:bs,defineMiFileUpload:vs,defineMiHoverCard:ys,defineMiIcon:xs,defineMiInput:rs,defineMiKanban:ss,defineMiNavMenu:os,defineMiOtpInput:ns,defineMiPagination:ls,defineMiPasswordInput:ds,defineMiPopover:cs,defineMiProgress:_a,defineMiQrCode:Qr,defineMiQuestionCard:Xr,defineMiRadioGroup:Jr,defineMiSelect:Zr,defineMiSignaturePad:es,defineMiSkeleton:ts,defineMiSlider:is,defineMiSpinner:as,defineMiStepper:Ir,defineMiSwitch:Pr,defineMiTable:Lr,defineMiTabs:Rr,defineMiTagInput:Nr,defineMiTaskList:Vr,defineMiTextarea:Ur,defineMiToast:Ta,defineMiTooltip:Dr,miAlert:Ts,miToast:Gi,registerMimasElements:xn},Symbol.toStringTag,{value:"Module"})),kn=z({__name:"VPBadge",props:{text:{},type:{default:"tip"}},setup(r){return(e,t)=>(g(),y("span",{class:Y(["VPBadge",r.type])},[$(e.$slots,"default",{},()=>[ge(R(r.text),1)])],2))}}),$n={key:0,class:"VPBackdrop"},Cn=z({__name:"VPBackdrop",props:{show:{type:Boolean}},setup(r){return(e,t)=>(g(),V(ka,{name:"fade"},{default:S(()=>[r.show?(g(),y("div",$n)):_("",!0)]),_:1}))}}),Mn=j(Cn,[["__scopeId","data-v-b06cdb19"]]),X=Hs;function Sn(r,e){let t,i=!1;return()=>{t&&clearTimeout(t),i?t=setTimeout(r,e):(r(),(i=!0)&&setTimeout(()=>i=!1,e))}}function ya(r){return r.startsWith("/")?r:`/${r}`}function Oa(r){const{pathname:e,search:t,hash:i,protocol:a}=new URL(r,"http://a.com");if(js(r)||r.startsWith("#")||!a.startsWith("http")||!qs(e))return r;const{site:s}=X(),o=e.endsWith("/")||e.endsWith(".html")?r:r.replace(/(?:(^\.+)\/)?.*$/,`$1${e.replace(/(\.md)?$/,s.value.cleanUrls?"":".html")}${t}${i}`);return $a(o)}function Ni({correspondingLink:r=!1}={}){const{site:e,localeIndex:t,page:i,theme:a,hash:s}=X(),o=H(()=>{var d,u;return{label:(d=e.value.locales[t.value])==null?void 0:d.label,link:((u=e.value.locales[t.value])==null?void 0:u.link)||(t.value==="root"?"/":`/${t.value}/`)}});return{localeLinks:H(()=>Object.entries(e.value.locales).flatMap(([d,u])=>o.value.label===u.label?[]:{text:u.label,link:Fn(u.link||(d==="root"?"/":`/${d}/`),a.value.i18nRouting!==!1&&r,i.value.relativePath.slice(o.value.link.length-1),!e.value.cleanUrls)+s.value})),currentLang:o}}function Fn(r,e,t,i){return e?r.replace(/\/$/,"")+ya(t.replace(/(^|\/)index\.md$/,"$1").replace(/\.md$/,i?".html":"")):r}const En={class:"NotFound"},An={class:"code"},Bn={class:"title"},_n={class:"quote"},Tn={class:"action"},Dn=["href","aria-label"],In=z({__name:"NotFound",setup(r){const{theme:e}=X(),{currentLang:t}=Ni();return(i,a)=>{var s,o,n,d,u;return g(),y("div",En,[p("p",An,R(((s=x(e).notFound)==null?void 0:s.code)??"404"),1),p("h1",Bn,R(((o=x(e).notFound)==null?void 0:o.title)??"PAGE NOT FOUND"),1),a[0]||(a[0]=p("div",{class:"divider"},null,-1)),p("blockquote",_n,R(((n=x(e).notFound)==null?void 0:n.quote)??"But if you don't change your direction, and if you keep looking, you may end up where you are heading."),1),p("div",Tn,[p("a",{class:"link",href:x($a)(x(t).link),"aria-label":((d=x(e).notFound)==null?void 0:d.linkLabel)??"go to home"},R(((u=x(e).notFound)==null?void 0:u.linkText)??"Take me home"),9,Dn)])])}}}),zn=j(In,[["__scopeId","data-v-951cab6c"]]);function Ps(r,e){if(Array.isArray(r))return Yi(r);if(r==null)return[];e=ya(e);const t=Object.keys(r).sort((a,s)=>s.split("/").length-a.split("/").length).find(a=>e.startsWith(ya(a))),i=t?r[t]:[];return Array.isArray(i)?Yi(i):Yi(i.items,i.base)}function Pn(r){const e=[];let t=0;for(const i in r){const a=r[i];if(a.items){t=e.push(a);continue}e[t]||e.push({items:[]}),e[t].items.push(a)}return e}function On(r){const e=[];function t(i){for(const a of i)a.text&&a.link&&e.push({text:a.text,link:a.link,docFooterText:a.docFooterText}),a.items&&t(a.items)}return t(r),e}function xa(r,e){return Array.isArray(e)?e.some(t=>xa(r,t)):gt(r,e.link)?!0:e.items?xa(r,e.items):!1}function Yi(r,e){return[...r].map(t=>{const i={...t},a=i.base||e;return a&&i.link&&(i.link=a+i.link),i.items&&(i.items=Yi(i.items,a)),i})}function Ze(){const{frontmatter:r,page:e,theme:t}=X(),i=ba("(min-width: 960px)"),a=O(!1),s=H(()=>{const M=t.value.sidebar,E=e.value.relativePath;return M?Ps(M,E):[]}),o=O(s.value);Pe(s,(M,E)=>{JSON.stringify(M)!==JSON.stringify(E)&&(o.value=s.value)});const n=H(()=>r.value.sidebar!==!1&&o.value.length>0&&r.value.layout!=="home"),d=H(()=>u?r.value.aside==null?t.value.aside==="left":r.value.aside==="left":!1),u=H(()=>r.value.layout==="home"?!1:r.value.aside!=null?!!r.value.aside:t.value.aside!==!1),h=H(()=>n.value&&i.value),f=H(()=>n.value?Pn(o.value):[]);function v(){a.value=!0}function w(){a.value=!1}function C(){a.value?w():v()}return{isOpen:a,sidebar:o,sidebarGroups:f,hasSidebar:n,hasAside:u,leftAside:d,isSidebarEnabled:h,open:v,close:w,toggle:C}}function Ln(r,e){let t;Zi(()=>{t=r.value?document.activeElement:void 0}),Le(()=>{window.addEventListener("keyup",i)}),ea(()=>{window.removeEventListener("keyup",i)});function i(a){a.key==="Escape"&&r.value&&(e(),t==null||t.focus())}}function Rn(r){const{page:e,hash:t}=X(),i=O(!1),a=H(()=>r.value.collapsed!=null),s=H(()=>!!r.value.link),o=O(!1),n=()=>{o.value=gt(e.value.relativePath,r.value.link)};Pe([e,r,t],n),Le(n);const d=H(()=>o.value?!0:r.value.items?xa(e.value.relativePath,r.value.items):!1),u=H(()=>!!(r.value.items&&r.value.items.length));Zi(()=>{i.value=!!(a.value&&r.value.collapsed)}),Ca(()=>{(o.value||d.value)&&(i.value=!1)});function h(){a.value&&(i.value=!i.value)}return{collapsed:i,collapsible:a,isLink:s,isActiveLink:o,hasActiveLink:d,hasChildren:u,toggle:h}}function Nn(){const{hasSidebar:r}=Ze(),e=ba("(min-width: 960px)"),t=ba("(min-width: 1280px)");return{isAsideEnabled:H(()=>!t.value&&!e.value?!1:r.value?t.value:e.value)}}const Vn=/\b(?:VPBadge|header-anchor|footnote-ref|ignore-header)\b/,wa=[];function Os(r){return typeof r.outline=="object"&&!Array.isArray(r.outline)&&r.outline.label||r.outlineTitle||"On this page"}function La(r){const e=[...document.querySelectorAll(".VPDoc :where(h1,h2,h3,h4,h5,h6)")].filter(t=>t.id&&t.hasChildNodes()).map(t=>{const i=Number(t.tagName[1]);return{element:t,title:Un(t),link:"#"+t.id,level:i}});return Hn(e,r)}function Un(r){let e="";for(const t of r.childNodes)if(t.nodeType===1){if(Vn.test(t.className))continue;e+=t.textContent}else t.nodeType===3&&(e+=t.textContent);return e.trim()}function Hn(r,e){if(e===!1)return[];const t=(typeof e=="object"&&!Array.isArray(e)?e.level:e)||2,[i,a]=typeof t=="number"?[t,t]:t==="deep"?[2,6]:t;return Kn(r,i,a)}function jn(r,e){const{isAsideEnabled:t}=Nn(),i=Sn(s,100);let a=null;Le(()=>{requestAnimationFrame(s),window.addEventListener("scroll",i)}),Ks(()=>{o(location.hash)}),ea(()=>{window.removeEventListener("scroll",i)});function s(){if(!t.value)return;const n=window.scrollY,d=window.innerHeight,u=document.body.offsetHeight,h=Math.abs(n+d-u)<1,f=wa.map(({element:w,link:C})=>({link:C,top:qn(w)})).filter(({top:w})=>!Number.isNaN(w)).sort((w,C)=>w.top-C.top);if(!f.length){o(null);return}if(n<1){o(null);return}if(h){o(f[f.length-1].link);return}let v=null;for(const{link:w,top:C}of f){if(C>n+Ws()+4)break;v=w}o(v)}function o(n){a&&a.classList.remove("active"),n==null?a=null:a=r.value.querySelector(`a[href="${decodeURIComponent(n)}"]`);const d=a;d?(d.classList.add("active"),e.value.style.top=d.offsetTop+39+"px",e.value.style.opacity="1"):(e.value.style.top="33px",e.value.style.opacity="0")}}function qn(r){let e=0;for(;r!==document.body;){if(r===null)return NaN;e+=r.offsetTop,r=r.offsetParent}return e}function Kn(r,e,t){wa.length=0;const i=[],a=[];return r.forEach(s=>{const o={...s,children:[]};let n=a[a.length-1];for(;n&&n.level>=o.level;)a.pop(),n=a[a.length-1];if(o.element.classList.contains("ignore-header")||n&&"shouldIgnore"in n){a.push({level:o.level,shouldIgnore:!0});return}o.level>t||o.level<e||(wa.push({element:o.element,link:o.link}),n?n.children.push(o):i.push(o),a.push(o))}),i}const Wn=["href","title"],Gn=z({__name:"VPDocOutlineItem",props:{headers:{},root:{type:Boolean}},setup(r){function e({target:t}){const i=t.href.split("#")[1],a=document.getElementById(decodeURIComponent(i));a==null||a.focus({preventScroll:!0})}return(t,i)=>{const a=bt("VPDocOutlineItem",!0);return g(),y("ul",{class:Y(["VPDocOutlineItem",r.root?"root":"nested"])},[(g(!0),y(Z,null,ae(r.headers,({children:s,link:o,title:n})=>(g(),y("li",null,[p("a",{class:"outline-link",href:o,onClick:e,title:n},R(n),9,Wn),s!=null&&s.length?(g(),V(a,{key:0,headers:s},null,8,["headers"])):_("",!0)]))),256))],2)}}}),Ls=j(Gn,[["__scopeId","data-v-3f927ebe"]]),Yn={class:"content"},Qn={"aria-level":"2",class:"outline-title",id:"doc-outline-aria-label",role:"heading"},Xn=z({__name:"VPDocAsideOutline",setup(r){const{frontmatter:e,theme:t}=X(),i=yr([]);ta(()=>{i.value=La(e.value.outline??t.value.outline)});const a=O(),s=O();return jn(a,s),(o,n)=>(g(),y("nav",{"aria-labelledby":"doc-outline-aria-label",class:Y(["VPDocAsideOutline",{"has-outline":i.value.length>0}]),ref_key:"container",ref:a},[p("div",Yn,[p("div",{class:"outline-marker",ref_key:"marker",ref:s},null,512),p("div",Qn,R(x(Os)(x(t))),1),N(Ls,{headers:i.value,root:!0},null,8,["headers"])])],2))}}),Jn=j(Xn,[["__scopeId","data-v-b38bf2ff"]]),Zn={class:"VPDocAsideCarbonAds"},el=z({__name:"VPDocAsideCarbonAds",props:{carbonAds:{}},setup(r){const e=()=>null;return(t,i)=>(g(),y("div",Zn,[N(x(e),{"carbon-ads":r.carbonAds},null,8,["carbon-ads"])]))}}),tl={class:"VPDocAside"},il=z({__name:"VPDocAside",setup(r){const{theme:e}=X();return(t,i)=>(g(),y("div",tl,[$(t.$slots,"aside-top",{},void 0,!0),$(t.$slots,"aside-outline-before",{},void 0,!0),N(Jn),$(t.$slots,"aside-outline-after",{},void 0,!0),i[0]||(i[0]=p("div",{class:"spacer"},null,-1)),$(t.$slots,"aside-ads-before",{},void 0,!0),x(e).carbonAds?(g(),V(el,{key:0,"carbon-ads":x(e).carbonAds},null,8,["carbon-ads"])):_("",!0),$(t.$slots,"aside-ads-after",{},void 0,!0),$(t.$slots,"aside-bottom",{},void 0,!0)]))}}),al=j(il,[["__scopeId","data-v-6d7b3c46"]]);function rl(){const{theme:r,page:e}=X();return H(()=>{const{text:t="Edit this page",pattern:i=""}=r.value.editLink||{};let a;return typeof i=="function"?a=i(e.value):a=i.replace(/:path/g,e.value.filePath),{url:a,text:t}})}function sl(){const{page:r,theme:e,frontmatter:t}=X();return H(()=>{var u,h,f,v,w,C,M,E;const i=Ps(e.value.sidebar,r.value.relativePath),a=On(i),s=ol(a,b=>b.link.replace(/[?#].*$/,"")),o=s.findIndex(b=>gt(r.value.relativePath,b.link)),n=((u=e.value.docFooter)==null?void 0:u.prev)===!1&&!t.value.prev||t.value.prev===!1,d=((h=e.value.docFooter)==null?void 0:h.next)===!1&&!t.value.next||t.value.next===!1;return{prev:n?void 0:{text:(typeof t.value.prev=="string"?t.value.prev:typeof t.value.prev=="object"?t.value.prev.text:void 0)??((f=s[o-1])==null?void 0:f.docFooterText)??((v=s[o-1])==null?void 0:v.text),link:(typeof t.value.prev=="object"?t.value.prev.link:void 0)??((w=s[o-1])==null?void 0:w.link)},next:d?void 0:{text:(typeof t.value.next=="string"?t.value.next:typeof t.value.next=="object"?t.value.next.text:void 0)??((C=s[o+1])==null?void 0:C.docFooterText)??((M=s[o+1])==null?void 0:M.text),link:(typeof t.value.next=="object"?t.value.next.link:void 0)??((E=s[o+1])==null?void 0:E.link)}}})}function ol(r,e){const t=new Set;return r.filter(i=>{const a=e(i);return t.has(a)?!1:t.add(a)})}const ze=z({__name:"VPLink",props:{tag:{},href:{},noIcon:{type:Boolean},target:{},rel:{}},setup(r){const e=r,t=H(()=>e.tag??(e.href?"a":"span")),i=H(()=>e.href&&xr.test(e.href)||e.target==="_blank");return(a,s)=>(g(),V(Ie(t.value),{class:Y(["VPLink",{link:r.href,"vp-external-link-icon":i.value,"no-icon":r.noIcon}]),href:r.href?x(Oa)(r.href):void 0,target:r.target??(i.value?"_blank":void 0),rel:r.rel??(i.value?"noreferrer":void 0)},{default:S(()=>[$(a.$slots,"default")]),_:3},8,["class","href","target","rel"]))}}),nl={class:"VPLastUpdated"},ll=["datetime"],dl=z({__name:"VPDocFooterLastUpdated",setup(r){const{theme:e,page:t,lang:i}=X(),a=H(()=>new Date(t.value.lastUpdated)),s=H(()=>a.value.toISOString()),o=O("");return Le(()=>{Zi(()=>{var n,d,u;o.value=new Intl.DateTimeFormat((d=(n=e.value.lastUpdated)==null?void 0:n.formatOptions)!=null&&d.forceLocale?i.value:void 0,((u=e.value.lastUpdated)==null?void 0:u.formatOptions)??{dateStyle:"short",timeStyle:"short"}).format(a.value)})}),(n,d)=>{var u;return g(),y("p",nl,[ge(R(((u=x(e).lastUpdated)==null?void 0:u.text)||x(e).lastUpdatedText||"Last updated")+": ",1),p("time",{datetime:s.value},R(o.value),9,ll)])}}}),cl=j(dl,[["__scopeId","data-v-475f71b8"]]),ml={key:0,class:"VPDocFooter"},pl={key:0,class:"edit-info"},ul={key:0,class:"edit-link"},hl={key:1,class:"last-updated"},gl={key:1,class:"prev-next","aria-labelledby":"doc-footer-aria-label"},fl={class:"pager"},bl=["innerHTML"],vl=["innerHTML"],yl={class:"pager"},xl=["innerHTML"],wl=["innerHTML"],kl=z({__name:"VPDocFooter",setup(r){const{theme:e,page:t,frontmatter:i}=X(),a=rl(),s=sl(),o=H(()=>e.value.editLink&&i.value.editLink!==!1),n=H(()=>t.value.lastUpdated),d=H(()=>o.value||n.value||s.value.prev||s.value.next);return(u,h)=>{var f,v,w,C;return d.value?(g(),y("footer",ml,[$(u.$slots,"doc-footer-before",{},void 0,!0),o.value||n.value?(g(),y("div",pl,[o.value?(g(),y("div",ul,[N(ze,{class:"edit-link-button",href:x(a).url,"no-icon":!0},{default:S(()=>[h[0]||(h[0]=p("span",{class:"vpi-square-pen edit-link-icon"},null,-1)),ge(" "+R(x(a).text),1)]),_:1},8,["href"])])):_("",!0),n.value?(g(),y("div",hl,[N(cl)])):_("",!0)])):_("",!0),(f=x(s).prev)!=null&&f.link||(v=x(s).next)!=null&&v.link?(g(),y("nav",gl,[h[1]||(h[1]=p("span",{class:"visually-hidden",id:"doc-footer-aria-label"},"Pager",-1)),p("div",fl,[(w=x(s).prev)!=null&&w.link?(g(),V(ze,{key:0,class:"pager-link prev",href:x(s).prev.link},{default:S(()=>{var M;return[p("span",{class:"desc",innerHTML:((M=x(e).docFooter)==null?void 0:M.prev)||"Previous page"},null,8,bl),p("span",{class:"title",innerHTML:x(s).prev.text},null,8,vl)]}),_:1},8,["href"])):_("",!0)]),p("div",yl,[(C=x(s).next)!=null&&C.link?(g(),V(ze,{key:0,class:"pager-link next",href:x(s).next.link},{default:S(()=>{var M;return[p("span",{class:"desc",innerHTML:((M=x(e).docFooter)==null?void 0:M.next)||"Next page"},null,8,xl),p("span",{class:"title",innerHTML:x(s).next.text},null,8,wl)]}),_:1},8,["href"])):_("",!0)])])):_("",!0)])):_("",!0)}}}),$l=j(kl,[["__scopeId","data-v-4f9813fa"]]),Cl={class:"container"},Ml={class:"aside-container"},Sl={class:"aside-content"},Fl={class:"content"},El={class:"content-container"},Al={class:"main"},Bl=z({__name:"VPDoc",setup(r){const{theme:e}=X(),t=ia(),{hasSidebar:i,hasAside:a,leftAside:s}=Ze(),o=H(()=>t.path.replace(/[./]+/g,"_").replace(/_html$/,""));return(n,d)=>{const u=bt("Content");return g(),y("div",{class:Y(["VPDoc",{"has-sidebar":x(i),"has-aside":x(a)}])},[$(n.$slots,"doc-top",{},void 0,!0),p("div",Cl,[x(a)?(g(),y("div",{key:0,class:Y(["aside",{"left-aside":x(s)}])},[d[0]||(d[0]=p("div",{class:"aside-curtain"},null,-1)),p("div",Ml,[p("div",Sl,[N(al,null,{"aside-top":S(()=>[$(n.$slots,"aside-top",{},void 0,!0)]),"aside-bottom":S(()=>[$(n.$slots,"aside-bottom",{},void 0,!0)]),"aside-outline-before":S(()=>[$(n.$slots,"aside-outline-before",{},void 0,!0)]),"aside-outline-after":S(()=>[$(n.$slots,"aside-outline-after",{},void 0,!0)]),"aside-ads-before":S(()=>[$(n.$slots,"aside-ads-before",{},void 0,!0)]),"aside-ads-after":S(()=>[$(n.$slots,"aside-ads-after",{},void 0,!0)]),_:3})])])],2)):_("",!0),p("div",Fl,[p("div",El,[$(n.$slots,"doc-before",{},void 0,!0),p("main",Al,[N(u,{class:Y(["vp-doc",[o.value,x(e).externalLinkIcon&&"external-link-icon-enabled"]])},null,8,["class"])]),N($l,null,{"doc-footer-before":S(()=>[$(n.$slots,"doc-footer-before",{},void 0,!0)]),_:3}),$(n.$slots,"doc-after",{},void 0,!0)])])]),$(n.$slots,"doc-bottom",{},void 0,!0)],2)}}}),_l=j(Bl,[["__scopeId","data-v-83890dd9"]]),Tl=z({__name:"VPButton",props:{tag:{},size:{default:"medium"},theme:{default:"brand"},text:{},href:{},target:{},rel:{}},setup(r){const e=r,t=H(()=>e.href&&xr.test(e.href)),i=H(()=>e.tag||(e.href?"a":"button"));return(a,s)=>(g(),V(Ie(i.value),{class:Y(["VPButton",[r.size,r.theme]]),href:r.href?x(Oa)(r.href):void 0,target:e.target??(t.value?"_blank":void 0),rel:e.rel??(t.value?"noreferrer":void 0)},{default:S(()=>[ge(R(r.text),1)]),_:1},8,["class","href","target","rel"]))}}),Dl=j(Tl,[["__scopeId","data-v-906d7fb4"]]),Il=["src","alt"],zl=z({inheritAttrs:!1,__name:"VPImage",props:{image:{},alt:{}},setup(r){return(e,t)=>{const i=bt("VPImage",!0);return r.image?(g(),y(Z,{key:0},[typeof r.image=="string"||"src"in r.image?(g(),y("img",rt({key:0,class:"VPImage"},typeof r.image=="string"?e.$attrs:{...r.image,...e.$attrs},{src:x($a)(typeof r.image=="string"?r.image:r.image.src),alt:r.alt??(typeof r.image=="string"?"":r.image.alt||"")}),null,16,Il)):(g(),y(Z,{key:1},[N(i,rt({class:"dark",image:r.image.dark,alt:r.image.alt},e.$attrs),null,16,["image","alt"]),N(i,rt({class:"light",image:r.image.light,alt:r.image.alt},e.$attrs),null,16,["image","alt"])],64))],64)):_("",!0)}}}),Ji=j(zl,[["__scopeId","data-v-35a7d0b8"]]),Pl={class:"container"},Ol={class:"main"},Ll={class:"heading"},Rl=["innerHTML"],Nl=["innerHTML"],Vl=["innerHTML"],Ul={key:0,class:"actions"},Hl={key:0,class:"image"},jl={class:"image-container"},ql=z({__name:"VPHero",props:{name:{},text:{},tagline:{},image:{},actions:{}},setup(r){const e=aa("hero-image-slot-exists");return(t,i)=>(g(),y("div",{class:Y(["VPHero",{"has-image":r.image||x(e)}])},[p("div",Pl,[p("div",Ol,[$(t.$slots,"home-hero-info-before",{},void 0,!0),$(t.$slots,"home-hero-info",{},()=>[p("h1",Ll,[r.name?(g(),y("span",{key:0,innerHTML:r.name,class:"name clip"},null,8,Rl)):_("",!0),r.text?(g(),y("span",{key:1,innerHTML:r.text,class:"text"},null,8,Nl)):_("",!0)]),r.tagline?(g(),y("p",{key:0,innerHTML:r.tagline,class:"tagline"},null,8,Vl)):_("",!0)],!0),$(t.$slots,"home-hero-info-after",{},void 0,!0),r.actions?(g(),y("div",Ul,[(g(!0),y(Z,null,ae(r.actions,a=>(g(),y("div",{key:a.link,class:"action"},[N(Dl,{tag:"a",size:"medium",theme:a.theme,text:a.text,href:a.link,target:a.target,rel:a.rel},null,8,["theme","text","href","target","rel"])]))),128))])):_("",!0),$(t.$slots,"home-hero-actions-after",{},void 0,!0)]),r.image||x(e)?(g(),y("div",Hl,[p("div",jl,[i[0]||(i[0]=p("div",{class:"image-bg"},null,-1)),$(t.$slots,"home-hero-image",{},()=>[r.image?(g(),V(Ji,{key:0,class:"image-src",image:r.image},null,8,["image"])):_("",!0)],!0)])])):_("",!0)])],2))}}),Kl=j(ql,[["__scopeId","data-v-3d256e5e"]]),Wl=z({__name:"VPHomeHero",setup(r){const{frontmatter:e}=X();return(t,i)=>x(e).hero?(g(),V(Kl,{key:0,class:"VPHomeHero",name:x(e).hero.name,text:x(e).hero.text,tagline:x(e).hero.tagline,image:x(e).hero.image,actions:x(e).hero.actions},{"home-hero-info-before":S(()=>[$(t.$slots,"home-hero-info-before")]),"home-hero-info":S(()=>[$(t.$slots,"home-hero-info")]),"home-hero-info-after":S(()=>[$(t.$slots,"home-hero-info-after")]),"home-hero-actions-after":S(()=>[$(t.$slots,"home-hero-actions-after")]),"home-hero-image":S(()=>[$(t.$slots,"home-hero-image")]),_:3},8,["name","text","tagline","image","actions"])):_("",!0)}}),Gl={class:"box"},Yl={key:0,class:"icon"},Ql=["innerHTML"],Xl=["innerHTML"],Jl=["innerHTML"],Zl={key:4,class:"link-text"},ed={class:"link-text-value"},td=z({__name:"VPFeature",props:{icon:{},title:{},details:{},link:{},linkText:{},rel:{},target:{}},setup(r){return(e,t)=>(g(),V(ze,{class:"VPFeature",href:r.link,rel:r.rel,target:r.target,"no-icon":!0,tag:r.link?"a":"div"},{default:S(()=>[p("article",Gl,[typeof r.icon=="object"&&r.icon.wrap?(g(),y("div",Yl,[N(Ji,{image:r.icon,alt:r.icon.alt,height:r.icon.height||48,width:r.icon.width||48},null,8,["image","alt","height","width"])])):typeof r.icon=="object"?(g(),V(Ji,{key:1,image:r.icon,alt:r.icon.alt,height:r.icon.height||48,width:r.icon.width||48},null,8,["image","alt","height","width"])):r.icon?(g(),y("div",{key:2,class:"icon",innerHTML:r.icon},null,8,Ql)):_("",!0),p("h2",{class:"title",innerHTML:r.title},null,8,Xl),r.details?(g(),y("p",{key:3,class:"details",innerHTML:r.details},null,8,Jl)):_("",!0),r.linkText?(g(),y("div",Zl,[p("p",ed,[ge(R(r.linkText)+" ",1),t[0]||(t[0]=p("span",{class:"vpi-arrow-right link-text-icon"},null,-1))])])):_("",!0)])]),_:1},8,["href","rel","target","tag"]))}}),id=j(td,[["__scopeId","data-v-f5e9645b"]]),ad={key:0,class:"VPFeatures"},rd={class:"container"},sd={class:"items"},od=z({__name:"VPFeatures",props:{features:{}},setup(r){const e=r,t=H(()=>{const i=e.features.length;if(i){if(i===2)return"grid-2";if(i===3)return"grid-3";if(i%3===0)return"grid-6";if(i>3)return"grid-4"}else return});return(i,a)=>r.features?(g(),y("div",ad,[p("div",rd,[p("div",sd,[(g(!0),y(Z,null,ae(r.features,s=>(g(),y("div",{key:s.title,class:Y(["item",[t.value]])},[N(id,{icon:s.icon,title:s.title,details:s.details,link:s.link,"link-text":s.linkText,rel:s.rel,target:s.target},null,8,["icon","title","details","link","link-text","rel","target"])],2))),128))])])])):_("",!0)}}),nd=j(od,[["__scopeId","data-v-d0a190d7"]]),ld=z({__name:"VPHomeFeatures",setup(r){const{frontmatter:e}=X();return(t,i)=>x(e).features?(g(),V(nd,{key:0,class:"VPHomeFeatures",features:x(e).features},null,8,["features"])):_("",!0)}}),dd=z({__name:"VPHomeContent",setup(r){const{width:e}=Gs({initialWidth:0,includeScrollbar:!1});return(t,i)=>(g(),y("div",{class:"vp-doc container",style:Oi(x(e)?{"--vp-offset":`calc(50% - ${x(e)/2}px)`}:{})},[$(t.$slots,"default",{},void 0,!0)],4))}}),cd=j(dd,[["__scopeId","data-v-7a48a447"]]),md=z({__name:"VPHome",setup(r){const{frontmatter:e,theme:t}=X();return(i,a)=>{const s=bt("Content");return g(),y("div",{class:Y(["VPHome",{"external-link-icon-enabled":x(t).externalLinkIcon}])},[$(i.$slots,"home-hero-before",{},void 0,!0),N(Wl,null,{"home-hero-info-before":S(()=>[$(i.$slots,"home-hero-info-before",{},void 0,!0)]),"home-hero-info":S(()=>[$(i.$slots,"home-hero-info",{},void 0,!0)]),"home-hero-info-after":S(()=>[$(i.$slots,"home-hero-info-after",{},void 0,!0)]),"home-hero-actions-after":S(()=>[$(i.$slots,"home-hero-actions-after",{},void 0,!0)]),"home-hero-image":S(()=>[$(i.$slots,"home-hero-image",{},void 0,!0)]),_:3}),$(i.$slots,"home-hero-after",{},void 0,!0),$(i.$slots,"home-features-before",{},void 0,!0),N(ld),$(i.$slots,"home-features-after",{},void 0,!0),x(e).markdownStyles!==!1?(g(),V(cd,{key:0},{default:S(()=>[N(s)]),_:1})):(g(),V(s,{key:1}))],2)}}}),pd=j(md,[["__scopeId","data-v-e40e30de"]]),ud={},hd={class:"VPPage"};function gd(r,e){const t=bt("Content");return g(),y("div",hd,[$(r.$slots,"page-top"),N(t),$(r.$slots,"page-bottom")])}const fd=j(ud,[["render",gd]]),bd=z({__name:"VPContent",setup(r){const{page:e,frontmatter:t}=X(),{hasSidebar:i}=Ze();return(a,s)=>(g(),y("div",{class:Y(["VPContent",{"has-sidebar":x(i),"is-home":x(t).layout==="home"}]),id:"VPContent"},[x(e).isNotFound?$(a.$slots,"not-found",{},()=>[N(zn)],!0,0):x(t).layout==="page"?(g(),V(fd,{key:1},{"page-top":S(()=>[$(a.$slots,"page-top",{},void 0,!0)]),"page-bottom":S(()=>[$(a.$slots,"page-bottom",{},void 0,!0)]),_:3})):x(t).layout==="home"?(g(),V(pd,{key:2},{"home-hero-before":S(()=>[$(a.$slots,"home-hero-before",{},void 0,!0)]),"home-hero-info-before":S(()=>[$(a.$slots,"home-hero-info-before",{},void 0,!0)]),"home-hero-info":S(()=>[$(a.$slots,"home-hero-info",{},void 0,!0)]),"home-hero-info-after":S(()=>[$(a.$slots,"home-hero-info-after",{},void 0,!0)]),"home-hero-actions-after":S(()=>[$(a.$slots,"home-hero-actions-after",{},void 0,!0)]),"home-hero-image":S(()=>[$(a.$slots,"home-hero-image",{},void 0,!0)]),"home-hero-after":S(()=>[$(a.$slots,"home-hero-after",{},void 0,!0)]),"home-features-before":S(()=>[$(a.$slots,"home-features-before",{},void 0,!0)]),"home-features-after":S(()=>[$(a.$slots,"home-features-after",{},void 0,!0)]),_:3})):x(t).layout&&x(t).layout!=="doc"?(g(),V(Ie(x(t).layout),{key:3})):(g(),V(_l,{key:4},{"doc-top":S(()=>[$(a.$slots,"doc-top",{},void 0,!0)]),"doc-bottom":S(()=>[$(a.$slots,"doc-bottom",{},void 0,!0)]),"doc-footer-before":S(()=>[$(a.$slots,"doc-footer-before",{},void 0,!0)]),"doc-before":S(()=>[$(a.$slots,"doc-before",{},void 0,!0)]),"doc-after":S(()=>[$(a.$slots,"doc-after",{},void 0,!0)]),"aside-top":S(()=>[$(a.$slots,"aside-top",{},void 0,!0)]),"aside-outline-before":S(()=>[$(a.$slots,"aside-outline-before",{},void 0,!0)]),"aside-outline-after":S(()=>[$(a.$slots,"aside-outline-after",{},void 0,!0)]),"aside-ads-before":S(()=>[$(a.$slots,"aside-ads-before",{},void 0,!0)]),"aside-ads-after":S(()=>[$(a.$slots,"aside-ads-after",{},void 0,!0)]),"aside-bottom":S(()=>[$(a.$slots,"aside-bottom",{},void 0,!0)]),_:3}))],2))}}),vd=j(bd,[["__scopeId","data-v-91765379"]]),yd={class:"container"},xd=["innerHTML"],wd=["innerHTML"],kd=z({__name:"VPFooter",setup(r){const{theme:e,frontmatter:t}=X(),{hasSidebar:i}=Ze();return(a,s)=>x(e).footer&&x(t).footer!==!1?(g(),y("footer",{key:0,class:Y(["VPFooter",{"has-sidebar":x(i)}])},[p("div",yd,[x(e).footer.message?(g(),y("p",{key:0,class:"message",innerHTML:x(e).footer.message},null,8,xd)):_("",!0),x(e).footer.copyright?(g(),y("p",{key:1,class:"copyright",innerHTML:x(e).footer.copyright},null,8,wd)):_("",!0)])],2)):_("",!0)}}),$d=j(kd,[["__scopeId","data-v-c970a860"]]);function Cd(){const{theme:r,frontmatter:e}=X(),t=yr([]),i=H(()=>t.value.length>0);return ta(()=>{t.value=La(e.value.outline??r.value.outline)}),{headers:t,hasLocalNav:i}}const Md={class:"menu-text"},Sd={class:"header"},Fd={class:"outline"},Ed=z({__name:"VPLocalNavOutlineDropdown",props:{headers:{},navHeight:{}},setup(r){const e=r,{theme:t}=X(),i=O(!1),a=O(0),s=O(),o=O();function n(f){var v;(v=s.value)!=null&&v.contains(f.target)||(i.value=!1)}Pe(i,f=>{if(f){document.addEventListener("click",n);return}document.removeEventListener("click",n)}),Ys("Escape",()=>{i.value=!1}),ta(()=>{i.value=!1});function d(){i.value=!i.value,a.value=window.innerHeight+Math.min(window.scrollY-e.navHeight,0)}function u(f){f.target.classList.contains("outline-link")&&(o.value&&(o.value.style.transition="none"),wr(()=>{i.value=!1}))}function h(){i.value=!1,window.scrollTo({top:0,left:0,behavior:"smooth"})}return(f,v)=>(g(),y("div",{class:"VPLocalNavOutlineDropdown",style:Oi({"--vp-vh":a.value+"px"}),ref_key:"main",ref:s},[r.headers.length>0?(g(),y("button",{key:0,onClick:d,class:Y({open:i.value})},[p("span",Md,R(x(Os)(x(t))),1),v[0]||(v[0]=p("span",{class:"vpi-chevron-right icon"},null,-1))],2)):(g(),y("button",{key:1,onClick:h},R(x(t).returnToTopLabel||"Return to top"),1)),N(ka,{name:"flyout"},{default:S(()=>[i.value?(g(),y("div",{key:0,ref_key:"items",ref:o,class:"items",onClick:u},[p("div",Sd,[p("a",{class:"top-link",href:"#",onClick:h},R(x(t).returnToTopLabel||"Return to top"),1)]),p("div",Fd,[N(Ls,{headers:r.headers},null,8,["headers"])])],512)):_("",!0)]),_:1})],4))}}),Ad=j(Ed,[["__scopeId","data-v-168ddf5d"]]),Bd={class:"container"},_d=["aria-expanded"],Td={class:"menu-text"},Dd=z({__name:"VPLocalNav",props:{open:{type:Boolean}},emits:["open-menu"],setup(r){const{theme:e,frontmatter:t}=X(),{hasSidebar:i}=Ze(),{headers:a}=Cd(),{y:s}=kr(),o=O(0);Le(()=>{o.value=parseInt(getComputedStyle(document.documentElement).getPropertyValue("--vp-nav-height"))}),ta(()=>{a.value=La(t.value.outline??e.value.outline)});const n=H(()=>a.value.length===0),d=H(()=>n.value&&!i.value),u=H(()=>({VPLocalNav:!0,"has-sidebar":i.value,empty:n.value,fixed:d.value}));return(h,f)=>x(t).layout!=="home"&&(!d.value||x(s)>=o.value)?(g(),y("div",{key:0,class:Y(u.value)},[p("div",Bd,[x(i)?(g(),y("button",{key:0,class:"menu","aria-expanded":r.open,"aria-controls":"VPSidebarNav",onClick:f[0]||(f[0]=v=>h.$emit("open-menu"))},[f[1]||(f[1]=p("span",{class:"vpi-align-left menu-icon"},null,-1)),p("span",Td,R(x(e).sidebarMenuLabel||"Menu"),1)],8,_d)):_("",!0),N(Ad,{headers:x(a),navHeight:o.value},null,8,["headers","navHeight"])])],2)):_("",!0)}}),Id=j(Dd,[["__scopeId","data-v-070ab83d"]]);function zd(){const r=O(!1);function e(){r.value=!0,window.addEventListener("resize",a)}function t(){r.value=!1,window.removeEventListener("resize",a)}function i(){r.value?t():e()}function a(){window.outerWidth>=768&&t()}const s=ia();return Pe(()=>s.path,t),{isScreenOpen:r,openScreen:e,closeScreen:t,toggleScreen:i}}const Pd={},Od={class:"VPSwitch",type:"button",role:"switch"},Ld={class:"check"},Rd={key:0,class:"icon"};function Nd(r,e){return g(),y("button",Od,[p("span",Ld,[r.$slots.default?(g(),y("span",Rd,[$(r.$slots,"default",{},void 0,!0)])):_("",!0)])])}const Vd=j(Pd,[["render",Nd],["__scopeId","data-v-4a1c76db"]]),Ud=z({__name:"VPSwitchAppearance",setup(r){const{isDark:e,theme:t}=X(),i=aa("toggle-appearance",()=>{e.value=!e.value}),a=O("");return Ca(()=>{a.value=e.value?t.value.lightModeSwitchTitle||"Switch to light theme":t.value.darkModeSwitchTitle||"Switch to dark theme"}),(s,o)=>(g(),V(Vd,{title:a.value,class:"VPSwitchAppearance","aria-checked":x(e),onClick:x(i)},{default:S(()=>[...o[0]||(o[0]=[p("span",{class:"vpi-sun sun"},null,-1),p("span",{class:"vpi-moon moon"},null,-1)])]),_:1},8,["title","aria-checked","onClick"]))}}),Ra=j(Ud,[["__scopeId","data-v-e40a8bb6"]]),Hd={key:0,class:"VPNavBarAppearance"},jd=z({__name:"VPNavBarAppearance",setup(r){const{site:e}=X();return(t,i)=>x(e).appearance&&x(e).appearance!=="force-dark"&&x(e).appearance!=="force-auto"?(g(),y("div",Hd,[N(Ra)])):_("",!0)}}),qd=j(jd,[["__scopeId","data-v-af096f4a"]]),Na=O();let Rs=!1,fa=0;function Kd(r){const e=O(!1);if(ra){!Rs&&Wd(),fa++;const t=Pe(Na,i=>{var a,s,o;i===r.el.value||(a=r.el.value)!=null&&a.contains(i)?(e.value=!0,(s=r.onFocus)==null||s.call(r)):(e.value=!1,(o=r.onBlur)==null||o.call(r))});ea(()=>{t(),fa--,fa||Gd()})}return Qs(e)}function Wd(){document.addEventListener("focusin",Ns),Rs=!0,Na.value=document.activeElement}function Gd(){document.removeEventListener("focusin",Ns)}function Ns(){Na.value=document.activeElement}const Yd={class:"VPMenuLink"},Qd=["innerHTML"],Xd=z({__name:"VPMenuLink",props:{item:{}},setup(r){const{page:e}=X();return(t,i)=>(g(),y("div",Yd,[N(ze,{class:Y({active:x(gt)(x(e).relativePath,r.item.activeMatch||r.item.link,!!r.item.activeMatch)}),href:r.item.link,target:r.item.target,rel:r.item.rel,"no-icon":r.item.noIcon},{default:S(()=>[p("span",{innerHTML:r.item.text},null,8,Qd)]),_:1},8,["class","href","target","rel","no-icon"])]))}}),na=j(Xd,[["__scopeId","data-v-acbfed09"]]),Jd={class:"VPMenuGroup"},Zd={key:0,class:"title"},ec=z({__name:"VPMenuGroup",props:{text:{},items:{}},setup(r){return(e,t)=>(g(),y("div",Jd,[r.text?(g(),y("p",Zd,R(r.text),1)):_("",!0),(g(!0),y(Z,null,ae(r.items,i=>(g(),y(Z,null,["link"in i?(g(),V(na,{key:0,item:i},null,8,["item"])):_("",!0)],64))),256))]))}}),tc=j(ec,[["__scopeId","data-v-48c802d0"]]),ic={class:"VPMenu"},ac={key:0,class:"items"},rc=z({__name:"VPMenu",props:{items:{}},setup(r){return(e,t)=>(g(),y("div",ic,[r.items?(g(),y("div",ac,[(g(!0),y(Z,null,ae(r.items,i=>(g(),y(Z,{key:JSON.stringify(i)},["link"in i?(g(),V(na,{key:0,item:i},null,8,["item"])):"component"in i?(g(),V(Ie(i.component),rt({key:1,ref_for:!0},i.props),null,16)):(g(),V(tc,{key:2,text:i.text,items:i.items},null,8,["text","items"]))],64))),128))])):_("",!0),$(e.$slots,"default",{},void 0,!0)]))}}),sc=j(rc,[["__scopeId","data-v-7dd3104a"]]),oc=["aria-expanded","aria-label"],nc={key:0,class:"text"},lc=["innerHTML"],dc={key:1,class:"vpi-more-horizontal icon"},cc={class:"menu"},mc=z({__name:"VPFlyout",props:{icon:{},button:{},label:{},items:{}},setup(r){const e=O(!1),t=O();Kd({el:t,onBlur:i});function i(){e.value=!1}return(a,s)=>(g(),y("div",{class:"VPFlyout",ref_key:"el",ref:t,onMouseenter:s[1]||(s[1]=o=>e.value=!0),onMouseleave:s[2]||(s[2]=o=>e.value=!1)},[p("button",{type:"button",class:"button","aria-haspopup":"true","aria-expanded":e.value,"aria-label":r.label,onClick:s[0]||(s[0]=o=>e.value=!e.value)},[r.button||r.icon?(g(),y("span",nc,[r.icon?(g(),y("span",{key:0,class:Y([r.icon,"option-icon"])},null,2)):_("",!0),r.button?(g(),y("span",{key:1,innerHTML:r.button},null,8,lc)):_("",!0),s[3]||(s[3]=p("span",{class:"vpi-chevron-down text-icon"},null,-1))])):(g(),y("span",dc))],8,oc),p("div",cc,[N(sc,{items:r.items},{default:S(()=>[$(a.$slots,"default",{},void 0,!0)]),_:3},8,["items"])])],544))}}),Va=j(mc,[["__scopeId","data-v-04f5c5e9"]]),pc=["href","aria-label","innerHTML"],uc=z({__name:"VPSocialLink",props:{icon:{},link:{},ariaLabel:{}},setup(r){const e=r,t=O();Le(async()=>{var s;await wr();const a=(s=t.value)==null?void 0:s.children[0];a instanceof HTMLElement&&a.className.startsWith("vpi-social-")&&(getComputedStyle(a).maskImage||getComputedStyle(a).webkitMaskImage)==="none"&&a.style.setProperty("--icon",`url('https://api.iconify.design/simple-icons/${e.icon}.svg')`)});const i=H(()=>typeof e.icon=="object"?e.icon.svg:`<span class="vpi-social-${e.icon}"></span>`);return(a,s)=>(g(),y("a",{ref_key:"el",ref:t,class:"VPSocialLink no-icon",href:r.link,"aria-label":r.ariaLabel??(typeof r.icon=="string"?r.icon:""),target:"_blank",rel:"noopener",innerHTML:i.value},null,8,pc))}}),hc=j(uc,[["__scopeId","data-v-d26d30cb"]]),gc={class:"VPSocialLinks"},fc=z({__name:"VPSocialLinks",props:{links:{}},setup(r){return(e,t)=>(g(),y("div",gc,[(g(!0),y(Z,null,ae(r.links,({link:i,icon:a,ariaLabel:s})=>(g(),V(hc,{key:i,icon:a,link:i,ariaLabel:s},null,8,["icon","link","ariaLabel"]))),128))]))}}),Ua=j(fc,[["__scopeId","data-v-ee7a9424"]]),bc={key:0,class:"group translations"},vc={class:"trans-title"},yc={key:1,class:"group"},xc={class:"item appearance"},wc={class:"label"},kc={class:"appearance-action"},$c={key:2,class:"group"},Cc={class:"item social-links"},Mc=z({__name:"VPNavBarExtra",setup(r){const{site:e,theme:t}=X(),{localeLinks:i,currentLang:a}=Ni({correspondingLink:!0}),s=H(()=>i.value.length&&a.value.label||e.value.appearance||t.value.socialLinks);return(o,n)=>s.value?(g(),V(Va,{key:0,class:"VPNavBarExtra",label:"extra navigation"},{default:S(()=>[x(i).length&&x(a).label?(g(),y("div",bc,[p("p",vc,R(x(a).label),1),(g(!0),y(Z,null,ae(x(i),d=>(g(),V(na,{key:d.link,item:d},null,8,["item"]))),128))])):_("",!0),x(e).appearance&&x(e).appearance!=="force-dark"&&x(e).appearance!=="force-auto"?(g(),y("div",yc,[p("div",xc,[p("p",wc,R(x(t).darkModeSwitchLabel||"Appearance"),1),p("div",kc,[N(Ra)])])])):_("",!0),x(t).socialLinks?(g(),y("div",$c,[p("div",Cc,[N(Ua,{class:"social-links-list",links:x(t).socialLinks},null,8,["links"])])])):_("",!0)]),_:1})):_("",!0)}}),Sc=j(Mc,[["__scopeId","data-v-925effce"]]),Fc=["aria-expanded"],Ec=z({__name:"VPNavBarHamburger",props:{active:{type:Boolean}},emits:["click"],setup(r){return(e,t)=>(g(),y("button",{type:"button",class:Y(["VPNavBarHamburger",{active:r.active}]),"aria-label":"mobile navigation","aria-expanded":r.active,"aria-controls":"VPNavScreen",onClick:t[0]||(t[0]=i=>e.$emit("click"))},[...t[1]||(t[1]=[p("span",{class:"container"},[p("span",{class:"top"}),p("span",{class:"middle"}),p("span",{class:"bottom"})],-1)])],10,Fc))}}),Ac=j(Ec,[["__scopeId","data-v-5dea55bf"]]),Bc=["innerHTML"],_c=z({__name:"VPNavBarMenuLink",props:{item:{}},setup(r){const{page:e}=X();return(t,i)=>(g(),V(ze,{class:Y({VPNavBarMenuLink:!0,active:x(gt)(x(e).relativePath,r.item.activeMatch||r.item.link,!!r.item.activeMatch)}),href:r.item.link,target:r.item.target,rel:r.item.rel,"no-icon":r.item.noIcon,tabindex:"0"},{default:S(()=>[p("span",{innerHTML:r.item.text},null,8,Bc)]),_:1},8,["class","href","target","rel","no-icon"]))}}),Tc=j(_c,[["__scopeId","data-v-956ec74c"]]),Dc=z({__name:"VPNavBarMenuGroup",props:{item:{}},setup(r){const e=r,{page:t}=X(),i=s=>"component"in s?!1:"link"in s?gt(t.value.relativePath,s.link,!!e.item.activeMatch):s.items.some(i),a=H(()=>i(e.item));return(s,o)=>(g(),V(Va,{class:Y({VPNavBarMenuGroup:!0,active:x(gt)(x(t).relativePath,r.item.activeMatch,!!r.item.activeMatch)||a.value}),button:r.item.text,items:r.item.items},null,8,["class","button","items"]))}}),Ic={key:0,"aria-labelledby":"main-nav-aria-label",class:"VPNavBarMenu"},zc=z({__name:"VPNavBarMenu",setup(r){const{theme:e}=X();return(t,i)=>x(e).nav?(g(),y("nav",Ic,[i[0]||(i[0]=p("span",{id:"main-nav-aria-label",class:"visually-hidden"}," Main Navigation ",-1)),(g(!0),y(Z,null,ae(x(e).nav,a=>(g(),y(Z,{key:JSON.stringify(a)},["link"in a?(g(),V(Tc,{key:0,item:a},null,8,["item"])):"component"in a?(g(),V(Ie(a.component),rt({key:1,ref_for:!0},a.props),null,16)):(g(),V(Dc,{key:2,item:a},null,8,["item"]))],64))),128))])):_("",!0)}}),Pc=j(zc,[["__scopeId","data-v-e6d46098"]]);function Oc(r){const{localeIndex:e,theme:t}=X();function i(a){var C,M,E;const s=a.split("."),o=(C=t.value.search)==null?void 0:C.options,n=o&&typeof o=="object",d=n&&((E=(M=o.locales)==null?void 0:M[e.value])==null?void 0:E.translations)||null,u=n&&o.translations||null;let h=d,f=u,v=r;const w=s.pop();for(const b of s){let F=null;const L=v==null?void 0:v[b];L&&(F=v=L);const J=f==null?void 0:f[b];J&&(F=f=J);const se=h==null?void 0:h[b];se&&(F=h=se),L||(v=F),J||(f=F),se||(h=F)}return(h==null?void 0:h[w])??(f==null?void 0:f[w])??(v==null?void 0:v[w])??""}return i}const Lc=["aria-label"],Rc={class:"DocSearch-Button-Container"},Nc={class:"DocSearch-Button-Placeholder"},br=z({__name:"VPNavBarSearchButton",setup(r){const t=Oc({button:{buttonText:"Search",buttonAriaLabel:"Search"}});return(i,a)=>(g(),y("button",{type:"button",class:"DocSearch DocSearch-Button","aria-label":x(t)("button.buttonAriaLabel")},[p("span",Rc,[a[0]||(a[0]=p("span",{class:"vp-icon DocSearch-Search-Icon"},null,-1)),p("span",Nc,R(x(t)("button.buttonText")),1)]),a[1]||(a[1]=p("span",{class:"DocSearch-Button-Keys"},[p("kbd",{class:"DocSearch-Button-Key"}),p("kbd",{class:"DocSearch-Button-Key"},"K")],-1))],8,Lc))}}),Vc={class:"VPNavBarSearch"},Uc={id:"local-search"},Hc={key:1,id:"docsearch"},jc=z({__name:"VPNavBarSearch",setup(r){const e=()=>null,t=()=>null,{theme:i}=X(),a=O(!1),s=O(!1);Le(()=>{});function o(){a.value||(a.value=!0,setTimeout(n,16))}function n(){const h=new Event("keydown");h.key="k",h.metaKey=!0,window.dispatchEvent(h),setTimeout(()=>{document.querySelector(".DocSearch-Modal")||n()},16)}const d=O(!1),u="";return(h,f)=>{var v;return g(),y("div",Vc,[x(u)==="local"?(g(),y(Z,{key:0},[d.value?(g(),V(x(e),{key:0,onClose:f[0]||(f[0]=w=>d.value=!1)})):_("",!0),p("div",Uc,[N(br,{onClick:f[1]||(f[1]=w=>d.value=!0)})])],64)):x(u)==="algolia"?(g(),y(Z,{key:1},[a.value?(g(),V(x(t),{key:0,algolia:((v=x(i).search)==null?void 0:v.options)??x(i).algolia,onVnodeBeforeMount:f[2]||(f[2]=w=>s.value=!0)},null,8,["algolia"])):_("",!0),s.value?_("",!0):(g(),y("div",Hc,[N(br,{onClick:o})]))],64)):_("",!0)])}}}),qc=z({__name:"VPNavBarSocialLinks",setup(r){const{theme:e}=X();return(t,i)=>x(e).socialLinks?(g(),V(Ua,{key:0,class:"VPNavBarSocialLinks",links:x(e).socialLinks},null,8,["links"])):_("",!0)}}),Kc=j(qc,[["__scopeId","data-v-164c457f"]]),Wc=["href","rel","target"],Gc=["innerHTML"],Yc={key:2},Qc=z({__name:"VPNavBarTitle",setup(r){const{site:e,theme:t}=X(),{hasSidebar:i}=Ze(),{currentLang:a}=Ni(),s=H(()=>{var d;return typeof t.value.logoLink=="string"?t.value.logoLink:(d=t.value.logoLink)==null?void 0:d.link}),o=H(()=>{var d;return typeof t.value.logoLink=="string"||(d=t.value.logoLink)==null?void 0:d.rel}),n=H(()=>{var d;return typeof t.value.logoLink=="string"||(d=t.value.logoLink)==null?void 0:d.target});return(d,u)=>(g(),y("div",{class:Y(["VPNavBarTitle",{"has-sidebar":x(i)}])},[p("a",{class:"title",href:s.value??x(Oa)(x(a).link),rel:o.value,target:n.value},[$(d.$slots,"nav-bar-title-before",{},void 0,!0),x(t).logo?(g(),V(Ji,{key:0,class:"logo",image:x(t).logo},null,8,["image"])):_("",!0),x(t).siteTitle?(g(),y("span",{key:1,innerHTML:x(t).siteTitle},null,8,Gc)):x(t).siteTitle===void 0?(g(),y("span",Yc,R(x(e).title),1)):_("",!0),$(d.$slots,"nav-bar-title-after",{},void 0,!0)],8,Wc)],2))}}),Xc=j(Qc,[["__scopeId","data-v-0f4f798b"]]),Jc={class:"items"},Zc={class:"title"},em=z({__name:"VPNavBarTranslations",setup(r){const{theme:e}=X(),{localeLinks:t,currentLang:i}=Ni({correspondingLink:!0});return(a,s)=>x(t).length&&x(i).label?(g(),V(Va,{key:0,class:"VPNavBarTranslations",icon:"vpi-languages",label:x(e).langMenuLabel||"Change language"},{default:S(()=>[p("div",Jc,[p("p",Zc,R(x(i).label),1),(g(!0),y(Z,null,ae(x(t),o=>(g(),V(na,{key:o.link,item:o},null,8,["item"]))),128))])]),_:1},8,["label"])):_("",!0)}}),tm=j(em,[["__scopeId","data-v-c80d9ad0"]]),im={class:"wrapper"},am={class:"container"},rm={class:"title"},sm={class:"content"},om={class:"content-body"},nm=z({__name:"VPNavBar",props:{isScreenOpen:{type:Boolean}},emits:["toggle-screen"],setup(r){const e=r,{y:t}=kr(),{hasSidebar:i}=Ze(),{frontmatter:a}=X(),s=O({});return Ca(()=>{s.value={"has-sidebar":i.value,home:a.value.layout==="home",top:t.value===0,"screen-open":e.isScreenOpen}}),(o,n)=>(g(),y("div",{class:Y(["VPNavBar",s.value])},[p("div",im,[p("div",am,[p("div",rm,[N(Xc,null,{"nav-bar-title-before":S(()=>[$(o.$slots,"nav-bar-title-before",{},void 0,!0)]),"nav-bar-title-after":S(()=>[$(o.$slots,"nav-bar-title-after",{},void 0,!0)]),_:3})]),p("div",sm,[p("div",om,[$(o.$slots,"nav-bar-content-before",{},void 0,!0),N(jc,{class:"search"}),N(Pc,{class:"menu"}),N(tm,{class:"translations"}),N(qd,{class:"appearance"}),N(Kc,{class:"social-links"}),N(Sc,{class:"extra"}),$(o.$slots,"nav-bar-content-after",{},void 0,!0),N(Ac,{class:"hamburger",active:r.isScreenOpen,onClick:n[0]||(n[0]=d=>o.$emit("toggle-screen"))},null,8,["active"])])])])]),n[1]||(n[1]=p("div",{class:"divider"},[p("div",{class:"divider-line"})],-1))],2))}}),lm=j(nm,[["__scopeId","data-v-822684d1"]]),dm={key:0,class:"VPNavScreenAppearance"},cm={class:"text"},mm=z({__name:"VPNavScreenAppearance",setup(r){const{site:e,theme:t}=X();return(i,a)=>x(e).appearance&&x(e).appearance!=="force-dark"&&x(e).appearance!=="force-auto"?(g(),y("div",dm,[p("p",cm,R(x(t).darkModeSwitchLabel||"Appearance"),1),N(Ra)])):_("",!0)}}),pm=j(mm,[["__scopeId","data-v-ffb44008"]]),um=["innerHTML"],hm=z({__name:"VPNavScreenMenuLink",props:{item:{}},setup(r){const e=aa("close-screen");return(t,i)=>(g(),V(ze,{class:"VPNavScreenMenuLink",href:r.item.link,target:r.item.target,rel:r.item.rel,"no-icon":r.item.noIcon,onClick:x(e)},{default:S(()=>[p("span",{innerHTML:r.item.text},null,8,um)]),_:1},8,["href","target","rel","no-icon","onClick"]))}}),gm=j(hm,[["__scopeId","data-v-735512b8"]]),fm=["innerHTML"],bm=z({__name:"VPNavScreenMenuGroupLink",props:{item:{}},setup(r){const e=aa("close-screen");return(t,i)=>(g(),V(ze,{class:"VPNavScreenMenuGroupLink",href:r.item.link,target:r.item.target,rel:r.item.rel,"no-icon":r.item.noIcon,onClick:x(e)},{default:S(()=>[p("span",{innerHTML:r.item.text},null,8,fm)]),_:1},8,["href","target","rel","no-icon","onClick"]))}}),Vs=j(bm,[["__scopeId","data-v-372ae7c0"]]),vm={class:"VPNavScreenMenuGroupSection"},ym={key:0,class:"title"},xm=z({__name:"VPNavScreenMenuGroupSection",props:{text:{},items:{}},setup(r){return(e,t)=>(g(),y("div",vm,[r.text?(g(),y("p",ym,R(r.text),1)):_("",!0),(g(!0),y(Z,null,ae(r.items,i=>(g(),V(Vs,{key:i.text,item:i},null,8,["item"]))),128))]))}}),wm=j(xm,[["__scopeId","data-v-4b8941ac"]]),km=["aria-controls","aria-expanded"],$m=["innerHTML"],Cm=["id"],Mm={key:0,class:"item"},Sm={key:1,class:"item"},Fm={key:2,class:"group"},Em=z({__name:"VPNavScreenMenuGroup",props:{text:{},items:{}},setup(r){const e=r,t=O(!1),i=H(()=>`NavScreenGroup-${e.text.replace(" ","-").toLowerCase()}`);function a(){t.value=!t.value}return(s,o)=>(g(),y("div",{class:Y(["VPNavScreenMenuGroup",{open:t.value}])},[p("button",{class:"button","aria-controls":i.value,"aria-expanded":t.value,onClick:a},[p("span",{class:"button-text",innerHTML:r.text},null,8,$m),o[0]||(o[0]=p("span",{class:"vpi-plus button-icon"},null,-1))],8,km),p("div",{id:i.value,class:"items"},[(g(!0),y(Z,null,ae(r.items,n=>(g(),y(Z,{key:JSON.stringify(n)},["link"in n?(g(),y("div",Mm,[N(Vs,{item:n},null,8,["item"])])):"component"in n?(g(),y("div",Sm,[(g(),V(Ie(n.component),rt({ref_for:!0},n.props,{"screen-menu":""}),null,16))])):(g(),y("div",Fm,[N(wm,{text:n.text,items:n.items},null,8,["text","items"])]))],64))),128))],8,Cm)],2))}}),Am=j(Em,[["__scopeId","data-v-875057a5"]]),Bm={key:0,class:"VPNavScreenMenu"},_m=z({__name:"VPNavScreenMenu",setup(r){const{theme:e}=X();return(t,i)=>x(e).nav?(g(),y("nav",Bm,[(g(!0),y(Z,null,ae(x(e).nav,a=>(g(),y(Z,{key:JSON.stringify(a)},["link"in a?(g(),V(gm,{key:0,item:a},null,8,["item"])):"component"in a?(g(),V(Ie(a.component),rt({key:1,ref_for:!0},a.props,{"screen-menu":""}),null,16)):(g(),V(Am,{key:2,text:a.text||"",items:a.items},null,8,["text","items"]))],64))),128))])):_("",!0)}}),Tm=z({__name:"VPNavScreenSocialLinks",setup(r){const{theme:e}=X();return(t,i)=>x(e).socialLinks?(g(),V(Ua,{key:0,class:"VPNavScreenSocialLinks",links:x(e).socialLinks},null,8,["links"])):_("",!0)}}),Dm={class:"list"},Im=z({__name:"VPNavScreenTranslations",setup(r){const{localeLinks:e,currentLang:t}=Ni({correspondingLink:!0}),i=O(!1);function a(){i.value=!i.value}return(s,o)=>x(e).length&&x(t).label?(g(),y("div",{key:0,class:Y(["VPNavScreenTranslations",{open:i.value}])},[p("button",{class:"title",onClick:a},[o[0]||(o[0]=p("span",{class:"vpi-languages icon lang"},null,-1)),ge(" "+R(x(t).label)+" ",1),o[1]||(o[1]=p("span",{class:"vpi-chevron-down icon chevron"},null,-1))]),p("ul",Dm,[(g(!0),y(Z,null,ae(x(e),n=>(g(),y("li",{key:n.link,class:"item"},[N(ze,{class:"link",href:n.link},{default:S(()=>[ge(R(n.text),1)]),_:2},1032,["href"])]))),128))])],2)):_("",!0)}}),zm=j(Im,[["__scopeId","data-v-362991c2"]]),Pm={class:"container"},Om=z({__name:"VPNavScreen",props:{open:{type:Boolean}},setup(r){const e=O(null),t=$r(ra?document.body:null);return(i,a)=>(g(),V(ka,{name:"fade",onEnter:a[0]||(a[0]=s=>t.value=!0),onAfterLeave:a[1]||(a[1]=s=>t.value=!1)},{default:S(()=>[r.open?(g(),y("div",{key:0,class:"VPNavScreen",ref_key:"screen",ref:e,id:"VPNavScreen"},[p("div",Pm,[$(i.$slots,"nav-screen-content-before",{},void 0,!0),N(_m,{class:"menu"}),N(zm,{class:"translations"}),N(pm,{class:"appearance"}),N(Tm,{class:"social-links"}),$(i.$slots,"nav-screen-content-after",{},void 0,!0)])],512)):_("",!0)]),_:3}))}}),Lm=j(Om,[["__scopeId","data-v-833aabba"]]),Rm={key:0,class:"VPNav"},Nm=z({__name:"VPNav",setup(r){const{isScreenOpen:e,closeScreen:t,toggleScreen:i}=zd(),{frontmatter:a}=X(),s=H(()=>a.value.navbar!==!1);return Cr("close-screen",t),Zi(()=>{ra&&document.documentElement.classList.toggle("hide-nav",!s.value)}),(o,n)=>s.value?(g(),y("header",Rm,[N(lm,{"is-screen-open":x(e),onToggleScreen:x(i)},{"nav-bar-title-before":S(()=>[$(o.$slots,"nav-bar-title-before",{},void 0,!0)]),"nav-bar-title-after":S(()=>[$(o.$slots,"nav-bar-title-after",{},void 0,!0)]),"nav-bar-content-before":S(()=>[$(o.$slots,"nav-bar-content-before",{},void 0,!0)]),"nav-bar-content-after":S(()=>[$(o.$slots,"nav-bar-content-after",{},void 0,!0)]),_:3},8,["is-screen-open","onToggleScreen"]),N(Lm,{open:x(e)},{"nav-screen-content-before":S(()=>[$(o.$slots,"nav-screen-content-before",{},void 0,!0)]),"nav-screen-content-after":S(()=>[$(o.$slots,"nav-screen-content-after",{},void 0,!0)]),_:3},8,["open"])])):_("",!0)}}),Vm=j(Nm,[["__scopeId","data-v-f1e365da"]]),Um=["role","tabindex"],Hm={key:1,class:"items"},jm=z({__name:"VPSidebarItem",props:{item:{},depth:{}},setup(r){const e=r,{collapsed:t,collapsible:i,isLink:a,isActiveLink:s,hasActiveLink:o,hasChildren:n,toggle:d}=Rn(H(()=>e.item)),u=H(()=>n.value?"section":"div"),h=H(()=>a.value?"a":"div"),f=H(()=>n.value?e.depth+2===7?"p":`h${e.depth+2}`:"p"),v=H(()=>a.value?void 0:"button"),w=H(()=>[[`level-${e.depth}`],{collapsible:i.value},{collapsed:t.value},{"is-link":a.value},{"is-active":s.value},{"has-active":o.value}]);function C(E){"key"in E&&E.key!=="Enter"||!e.item.link&&d()}function M(){e.item.link&&d()}return(E,b)=>{const F=bt("VPSidebarItem",!0);return g(),V(Ie(u.value),{class:Y(["VPSidebarItem",w.value])},{default:S(()=>[r.item.text?(g(),y("div",rt({key:0,class:"item",role:v.value},Xs(r.item.items?{click:C,keydown:C}:{},!0),{tabindex:r.item.items&&0}),[b[1]||(b[1]=p("div",{class:"indicator"},null,-1)),r.item.link?(g(),V(ze,{key:0,tag:h.value,class:"link",href:r.item.link,rel:r.item.rel,target:r.item.target},{default:S(()=>[(g(),V(Ie(f.value),{class:"text",innerHTML:r.item.text},null,8,["innerHTML"]))]),_:1},8,["tag","href","rel","target"])):(g(),V(Ie(f.value),{key:1,class:"text",innerHTML:r.item.text},null,8,["innerHTML"])),r.item.collapsed!=null&&r.item.items&&r.item.items.length?(g(),y("div",{key:2,class:"caret",role:"button","aria-label":"toggle section",onClick:M,onKeydown:Js(M,["enter"]),tabindex:"0"},[...b[0]||(b[0]=[p("span",{class:"vpi-chevron-right caret-icon"},null,-1)])],32)):_("",!0)],16,Um)):_("",!0),r.item.items&&r.item.items.length?(g(),y("div",Hm,[r.depth<5?(g(!0),y(Z,{key:0},ae(r.item.items,L=>(g(),V(F,{key:L.text,item:L,depth:r.depth+1},null,8,["item","depth"]))),128)):_("",!0)])):_("",!0)]),_:1},8,["class"])}}}),qm=j(jm,[["__scopeId","data-v-a4b0d9bf"]]),Km=z({__name:"VPSidebarGroup",props:{items:{}},setup(r){const e=O(!0);let t=null;return Le(()=>{t=setTimeout(()=>{t=null,e.value=!1},300)}),Mr(()=>{t!=null&&(clearTimeout(t),t=null)}),(i,a)=>(g(!0),y(Z,null,ae(r.items,s=>(g(),y("div",{key:s.text,class:Y(["group",{"no-transition":e.value}])},[N(qm,{item:s,depth:0},null,8,["item"])],2))),128))}}),Wm=j(Km,[["__scopeId","data-v-9e426adc"]]),Gm={class:"nav",id:"VPSidebarNav","aria-labelledby":"sidebar-aria-label",tabindex:"-1"},Ym=z({__name:"VPSidebar",props:{open:{type:Boolean}},setup(r){const{sidebarGroups:e,hasSidebar:t}=Ze(),i=r,a=O(null),s=$r(ra?document.body:null);Pe([i,a],()=>{var n;i.open?(s.value=!0,(n=a.value)==null||n.focus()):s.value=!1},{immediate:!0,flush:"post"});const o=O(0);return Pe(e,()=>{o.value+=1},{deep:!0}),(n,d)=>x(t)?(g(),y("aside",{key:0,class:Y(["VPSidebar",{open:r.open}]),ref_key:"navEl",ref:a,onClick:d[0]||(d[0]=Zs(()=>{},["stop"]))},[d[2]||(d[2]=p("div",{class:"curtain"},null,-1)),p("nav",Gm,[d[1]||(d[1]=p("span",{class:"visually-hidden",id:"sidebar-aria-label"}," Sidebar Navigation ",-1)),$(n.$slots,"sidebar-nav-before",{},void 0,!0),(g(),V(Wm,{items:x(e),key:o.value},null,8,["items"])),$(n.$slots,"sidebar-nav-after",{},void 0,!0)])],2)):_("",!0)}}),Qm=j(Ym,[["__scopeId","data-v-18756405"]]),Xm=z({__name:"VPSkipLink",setup(r){const{theme:e}=X(),t=ia(),i=O();Pe(()=>t.path,()=>i.value.focus());function a({target:s}){const o=document.getElementById(decodeURIComponent(s.hash).slice(1));if(o){const n=()=>{o.removeAttribute("tabindex"),o.removeEventListener("blur",n)};o.setAttribute("tabindex","-1"),o.addEventListener("blur",n),o.focus(),window.scrollTo(0,0)}}return(s,o)=>(g(),y(Z,null,[p("span",{ref_key:"backToTop",ref:i,tabindex:"-1"},null,512),p("a",{href:"#VPContent",class:"VPSkipLink visually-hidden",onClick:a},R(x(e).skipToContentLabel||"Skip to content"),1)],64))}}),Jm=j(Xm,[["__scopeId","data-v-492508fc"]]),Zm=z({__name:"Layout",setup(r){const{isOpen:e,open:t,close:i}=Ze(),a=ia();Pe(()=>a.path,i),Ln(e,i);const{frontmatter:s}=X(),o=eo(),n=H(()=>!!o["home-hero-image"]);return Cr("hero-image-slot-exists",n),(d,u)=>{const h=bt("Content");return x(s).layout!==!1?(g(),y("div",{key:0,class:Y(["Layout",x(s).pageClass])},[$(d.$slots,"layout-top",{},void 0,!0),N(Jm),N(Mn,{class:"backdrop",show:x(e),onClick:x(i)},null,8,["show","onClick"]),N(Vm,null,{"nav-bar-title-before":S(()=>[$(d.$slots,"nav-bar-title-before",{},void 0,!0)]),"nav-bar-title-after":S(()=>[$(d.$slots,"nav-bar-title-after",{},void 0,!0)]),"nav-bar-content-before":S(()=>[$(d.$slots,"nav-bar-content-before",{},void 0,!0)]),"nav-bar-content-after":S(()=>[$(d.$slots,"nav-bar-content-after",{},void 0,!0)]),"nav-screen-content-before":S(()=>[$(d.$slots,"nav-screen-content-before",{},void 0,!0)]),"nav-screen-content-after":S(()=>[$(d.$slots,"nav-screen-content-after",{},void 0,!0)]),_:3}),N(Id,{open:x(e),onOpenMenu:x(t)},null,8,["open","onOpenMenu"]),N(Qm,{open:x(e)},{"sidebar-nav-before":S(()=>[$(d.$slots,"sidebar-nav-before",{},void 0,!0)]),"sidebar-nav-after":S(()=>[$(d.$slots,"sidebar-nav-after",{},void 0,!0)]),_:3},8,["open"]),N(vd,null,{"page-top":S(()=>[$(d.$slots,"page-top",{},void 0,!0)]),"page-bottom":S(()=>[$(d.$slots,"page-bottom",{},void 0,!0)]),"not-found":S(()=>[$(d.$slots,"not-found",{},void 0,!0)]),"home-hero-before":S(()=>[$(d.$slots,"home-hero-before",{},void 0,!0)]),"home-hero-info-before":S(()=>[$(d.$slots,"home-hero-info-before",{},void 0,!0)]),"home-hero-info":S(()=>[$(d.$slots,"home-hero-info",{},void 0,!0)]),"home-hero-info-after":S(()=>[$(d.$slots,"home-hero-info-after",{},void 0,!0)]),"home-hero-actions-after":S(()=>[$(d.$slots,"home-hero-actions-after",{},void 0,!0)]),"home-hero-image":S(()=>[$(d.$slots,"home-hero-image",{},void 0,!0)]),"home-hero-after":S(()=>[$(d.$slots,"home-hero-after",{},void 0,!0)]),"home-features-before":S(()=>[$(d.$slots,"home-features-before",{},void 0,!0)]),"home-features-after":S(()=>[$(d.$slots,"home-features-after",{},void 0,!0)]),"doc-footer-before":S(()=>[$(d.$slots,"doc-footer-before",{},void 0,!0)]),"doc-before":S(()=>[$(d.$slots,"doc-before",{},void 0,!0)]),"doc-after":S(()=>[$(d.$slots,"doc-after",{},void 0,!0)]),"doc-top":S(()=>[$(d.$slots,"doc-top",{},void 0,!0)]),"doc-bottom":S(()=>[$(d.$slots,"doc-bottom",{},void 0,!0)]),"aside-top":S(()=>[$(d.$slots,"aside-top",{},void 0,!0)]),"aside-bottom":S(()=>[$(d.$slots,"aside-bottom",{},void 0,!0)]),"aside-outline-before":S(()=>[$(d.$slots,"aside-outline-before",{},void 0,!0)]),"aside-outline-after":S(()=>[$(d.$slots,"aside-outline-after",{},void 0,!0)]),"aside-ads-before":S(()=>[$(d.$slots,"aside-ads-before",{},void 0,!0)]),"aside-ads-after":S(()=>[$(d.$slots,"aside-ads-after",{},void 0,!0)]),_:3}),N($d),$(d.$slots,"layout-bottom",{},void 0,!0)],2)):(g(),V(h,{key:1}))}}}),ep=j(Zm,[["__scopeId","data-v-a9a9e638"]]),tp={Layout:ep,enhanceApp:({app:r})=>{r.component("Badge",kn)}},ip={class:"mi-showcase-card"},ap={class:"mi-showcase-card__bar"},rp={class:"mi-showcase-card__title"},sp={key:0,class:"mi-showcase-card__controls"},op=["onClick"],np=["title"],lp={class:"mi-showcase-card__stage"},dp=z({__name:"MiDemoCard",props:{title:{default:"Interactive Preview"},showControls:{type:Boolean,default:!1},showSound:{type:Boolean,default:!1}},setup(r){const e=[{id:"mimas",label:"Mimas",dot:"#7C3AED"},{id:"modern-blue",label:"Blue",dot:"#3B82F6"},{id:"orbital-cyan",label:"Cyan",dot:"#06B6D4"},{id:"warm-earth",label:"Earth",dot:"#6B9080"},{id:"plum-mint",label:"Plum",dot:"#A855F7"}],t=O("mimas"),i=O(Ao());let a;Le(()=>{a=ir().subscribe(n=>{t.value=n.preset})}),ea(()=>{a==null||a()});function s(n){t.value=n,typeof window<"u"&&ir().setPreset(n)}function o(){i.value=!i.value,zr(i.value)}return(n,d)=>(g(),y("div",ip,[p("div",ap,[p("div",rp,[d[0]||(d[0]=p("span",{class:"mi-showcase-card__orb","aria-hidden":"true"},null,-1)),p("span",null,R(r.title),1)]),r.showControls||r.showSound?(g(),y("div",sp,[r.showControls?(g(),y(Z,{key:0},ae(e,u=>p("button",{key:u.id,type:"button",class:Y(["mi-preset-chip",{"is-active":t.value===u.id}]),onClick:h=>s(u.id)},[p("span",{class:"mi-preset-chip__dot",style:Oi({background:u.dot})},null,4),ge(" "+R(u.label),1)],10,op)),64)):_("",!0),r.showSound?(g(),y("button",{key:1,type:"button",class:"mi-preset-chip",title:i.value?"Unmute UI sounds":"Mute UI sounds",onClick:o},R(i.value?"🔇 Muted":"🔊 Sound"),9,np)):_("",!0)])):_("",!0)]),p("div",lp,[$(n.$slots,"default")])]))}}),cp={class:"mi-workbench"},mp={class:"mi-showcase-card__bar"},pp={class:"mi-showcase-card__stage",style:{"justify-content":"center","min-height":"112px","border-radius":"0"}},up=["variant","size","pill","loading","disabled","sound"],hp={class:"mi-workbench__controls"},gp={class:"mi-wb-field"},fp={class:"mi-wb-field"},bp={class:"mi-wb-field"},vp={class:"mi-wb-field"},yp={class:"mi-wb-color-row"},xp=["value"],wp={class:"mi-wb-field"},kp=["disabled"],$p={class:"mi-wb-field"},Cp={style:{display:"flex","flex-wrap":"wrap",gap:"8px","padding-top":"4px"}},Mp={style:{display:"inline-flex",gap:"4px","align-items":"center","font-weight":"500"}},Sp={style:{display:"inline-flex",gap:"4px","align-items":"center","font-weight":"500"}},Fp={style:{display:"inline-flex",gap:"4px","align-items":"center","font-weight":"500"}},Ep={style:{display:"inline-flex",gap:"4px","align-items":"center","font-weight":"500"}},Ap={class:"mi-workbench__code"},Bp={class:"mi-workbench__code-bar"},_p={class:"mi-workbench__code-tabs"},Tp=["onClick"],Dp={class:"mi-workbench__pre"},Ip=z({__name:"MiButtonPlayground",setup(r){const e=O("Launch Orbit"),t=O("primary"),i=O("md"),a=O(!1),s=O(!1),o=O(!1),n=O(!0),d=O(""),u=O(8),h=O("angular"),f=O(!1),v=H(()=>{const E={};return d.value&&(E["--mi-btn-bg"]=d.value,E["--mi-btn-bg-hover"]=d.value),!a.value&&u.value!==8&&(E["--mi-btn-radius"]=`${u.value}px`),E}),w=H(()=>{const E=[];t.value!=="primary"&&E.push(`variant="${t.value}"`),i.value!=="md"&&E.push(`size="${i.value}"`),a.value&&E.push("pill"),s.value&&E.push(h.value==="react"?"loading":h.value==="angular"?'[loading]="true"':"loading"),o.value&&E.push("disabled"),n.value&&E.push("sound");const b=[];d.value&&b.push(`--mi-btn-bg: ${d.value};`),!a.value&&u.value!==8&&b.push(`--mi-btn-radius: ${u.value}px;`);const F=E.length?" "+E.join(" "):"",L=b.length?`

/* Optional custom CSS token override (no !important needed) */
.my-button {
  ${b.join(`
  `)}
}`:"",J=b.length?h.value==="react"?' className="my-button"':' class="my-button"':"";switch(h.value){case"angular":return`<mi-button${J}${F} (miClick)="onAction()">
  ${e.value}
</mi-button>${L}`;case"react":return`<MiButton${J}${F} onClick={onAction}>
  ${e.value}
</MiButton>${L}`;case"vue":return`<mi-button${J}${F} @mi-click="onAction">
  ${e.value}
</mi-button>${L}`;default:return`<mi-button${J}${F}>${e.value}</mi-button>${L}`}});async function C(){typeof navigator>"u"||!navigator.clipboard||(await navigator.clipboard.writeText(w.value),f.value=!0,setTimeout(()=>f.value=!1,1400))}function M(){d.value="",u.value=8}return(E,b)=>(g(),y("div",cp,[p("div",mp,[b[10]||(b[10]=p("div",{class:"mi-showcase-card__title"},[p("span",{class:"mi-showcase-card__orb","aria-hidden":"true"}),p("span",null,"Live Interactive Workbench — Edit Label, Props & CSS Live")],-1)),d.value||u.value!==8?(g(),y("button",{key:0,type:"button",class:"mi-preset-chip",onClick:M}," Reset CSS ")):_("",!0)]),p("div",pp,[p("mi-button",{variant:t.value,size:i.value,pill:a.value,loading:s.value,disabled:o.value,sound:n.value,style:Oi(v.value)},R(e.value),13,up)]),p("div",hp,[p("label",gp,[b[11]||(b[11]=p("span",null,"Button Text",-1)),Te(p("input",{"onUpdate:modelValue":b[0]||(b[0]=F=>e.value=F),type:"text",class:"mi-wb-input",placeholder:"Button label"},null,512),[[Ki,e.value]])]),p("label",fp,[b[13]||(b[13]=p("span",null,"Variant",-1)),Te(p("select",{"onUpdate:modelValue":b[1]||(b[1]=F=>t.value=F),class:"mi-wb-select"},[...b[12]||(b[12]=[Mt('<option value="primary">primary</option><option value="secondary">secondary</option><option value="outline">outline</option><option value="soft">soft</option><option value="ghost">ghost</option><option value="danger">danger</option>',6)])],512),[[Ha,t.value]])]),p("label",bp,[b[15]||(b[15]=p("span",null,"Size",-1)),Te(p("select",{"onUpdate:modelValue":b[2]||(b[2]=F=>i.value=F),class:"mi-wb-select"},[...b[14]||(b[14]=[p("option",{value:"sm"},"sm (32px)",-1),p("option",{value:"md"},"md (40px)",-1),p("option",{value:"lg"},"lg (48px)",-1)])],512),[[Ha,i.value]])]),p("label",vp,[b[16]||(b[16]=p("span",null,"Custom Color (--mi-btn-bg)",-1)),p("div",yp,[p("input",{type:"color",class:"mi-wb-color",value:d.value||"#7C3AED",onInput:b[3]||(b[3]=F=>d.value=F.target.value)},null,40,xp),Te(p("input",{"onUpdate:modelValue":b[4]||(b[4]=F=>d.value=F),type:"text",class:"mi-wb-input",style:{flex:"1","min-width":"0"},placeholder:"Theme default"},null,512),[[Ki,d.value]])])]),p("label",wp,[p("span",null,"Radius ("+R(a.value?"pill":u.value+"px")+")",1),Te(p("input",{"onUpdate:modelValue":b[5]||(b[5]=F=>u.value=F),type:"range",min:"0",max:"24",disabled:a.value},null,8,kp),[[Ki,u.value,void 0,{number:!0}]])]),p("div",$p,[b[21]||(b[21]=p("span",null,"Flags",-1)),p("div",Cp,[p("label",Mp,[Te(p("input",{"onUpdate:modelValue":b[6]||(b[6]=F=>a.value=F),type:"checkbox"},null,512),[[Vi,a.value]]),b[17]||(b[17]=ge(" pill ",-1))]),p("label",Sp,[Te(p("input",{"onUpdate:modelValue":b[7]||(b[7]=F=>s.value=F),type:"checkbox"},null,512),[[Vi,s.value]]),b[18]||(b[18]=ge(" loading ",-1))]),p("label",Fp,[Te(p("input",{"onUpdate:modelValue":b[8]||(b[8]=F=>o.value=F),type:"checkbox"},null,512),[[Vi,o.value]]),b[19]||(b[19]=ge(" disabled ",-1))]),p("label",Ep,[Te(p("input",{"onUpdate:modelValue":b[9]||(b[9]=F=>n.value=F),type:"checkbox"},null,512),[[Vi,n.value]]),b[20]||(b[20]=ge(" sound ",-1))])])])]),p("div",Ap,[p("div",Bp,[p("div",_p,[(g(),y(Z,null,ae(["angular","react","vue","html"],F=>p("button",{key:F,type:"button",class:Y(["mi-code-tab",{"is-active":h.value===F}]),onClick:L=>h.value=F},R(F.toUpperCase()),11,Tp)),64))]),p("button",{type:"button",class:"mi-code-tab",onClick:C},R(f.value?"✓ Copied":"Copy Code"),1)]),p("pre",Dp,[p("code",null,R(w.value),1)])])]))}}),zp={class:"mi-code-showcase"},Pp={class:"mi-code-showcase__top"},Op={class:"mi-workbench__code-tabs"},Lp={class:"mi-showcase-card__title",style:{"margin-right":"6px"}},Rp={key:0,class:"mi-code-showcase__sub"},Np=["onClick"],Vp={class:"mi-code-showcase__body"},Up={class:"mi-workbench__pre"},Hp=z({__name:"MiCodeShowcase",props:{title:{default:"Try It Practically"},componentName:{default:"Mimas UI Component"},snippets:{},angularTs:{},angularHtml:{},angularCss:{},reactTsx:{},reactCss:{},vueSfc:{}},setup(r){const e=r,t=O("angular"),i=O(0),a=O(!1),s=H(()=>{var u,h,f,v,w,C;return{angularHtml:e.angularHtml??((u=e.snippets)==null?void 0:u.angularHtml)??"",angularTs:e.angularTs??((h=e.snippets)==null?void 0:h.angularTs)??"",angularCss:e.angularCss??((f=e.snippets)==null?void 0:f.angularCss)??"",reactTsx:e.reactTsx??((v=e.snippets)==null?void 0:v.reactTsx)??"",reactCss:e.reactCss??((w=e.snippets)==null?void 0:w.reactCss)??"",vueSfc:e.vueSfc??((C=e.snippets)==null?void 0:C.vueSfc)??""}}),o=H(()=>{const u=s.value;if(t.value==="angular"){const h=[];return u.angularHtml&&h.push({name:"component.html",code:u.angularHtml.trim()}),u.angularTs&&h.push({name:"component.ts",code:u.angularTs.trim()}),u.angularCss&&h.push({name:"component.css",code:u.angularCss.trim()}),h}if(t.value==="react"){const h=[];return u.reactTsx&&h.push({name:"Component.tsx",code:u.reactTsx.trim()}),u.reactCss&&h.push({name:"styles.css",code:u.reactCss.trim()}),h}return u.vueSfc?[{name:"Component.vue",code:u.vueSfc.trim()}]:[]});Pe(t,()=>{i.value=0});const n=H(()=>o.value[i.value]??o.value[0]);async function d(){!n.value||typeof navigator>"u"||!navigator.clipboard||(await navigator.clipboard.writeText(n.value.code),a.value=!0,setTimeout(()=>a.value=!1,1400))}return(u,h)=>{var f,v;return g(),y("div",zp,[p("div",Pp,[p("div",Op,[p("span",Lp,[h[3]||(h[3]=p("span",{class:"mi-showcase-card__orb","aria-hidden":"true"},null,-1)),ge(" "+R(r.title),1)]),s.value.angularHtml||s.value.angularTs?(g(),y("button",{key:0,type:"button",class:Y(["mi-code-tab",{"is-active":t.value==="angular"}]),onClick:h[0]||(h[0]=w=>t.value="angular")}," Angular ",2)):_("",!0),s.value.reactTsx?(g(),y("button",{key:1,type:"button",class:Y(["mi-code-tab",{"is-active":t.value==="react"}]),onClick:h[1]||(h[1]=w=>t.value="react")}," React ",2)):_("",!0),s.value.vueSfc?(g(),y("button",{key:2,type:"button",class:Y(["mi-code-tab",{"is-active":t.value==="vue"}]),onClick:h[2]||(h[2]=w=>t.value="vue")}," Vue 3 ",2)):_("",!0)]),p("button",{type:"button",class:"mi-code-tab is-active",onClick:d},R(a.value?"Copied":`Copy ${((f=n.value)==null?void 0:f.name)??"Code"}`),1)]),o.value.length>1?(g(),y("div",Rp,[(g(!0),y(Z,null,ae(o.value,(w,C)=>(g(),y("button",{key:w.name,type:"button",class:Y(["mi-file-pill",{"is-active":i.value===C}]),onClick:M=>i.value=C},R(w.name),11,Np))),128))])):_("",!0),p("div",Vp,[p("pre",Up,[p("code",null,R((v=n.value)==null?void 0:v.code),1)])])])}}}),jp=["data-mi-preset"],qp={class:"mi-hero-section"},Kp={class:"mi-hero-actions"},Wp={class:"mi-install-badge"},Gp={class:"mi-telemetry-section","aria-label":"Interactive Mimas UI Live Telemetry Deck"},Yp={class:"mi-telemetry-grid"},Qp={class:"mi-deck-card mi-deck-card--wide"},Xp={class:"mi-deck-card__head"},Jp={class:"mi-deck-actions"},Zp=["variant"],eu=["variant"],tu=[".data"],iu={class:"mi-deck-footnote"},au={class:"mi-deck-card"},ru=["value"],su={class:"mi-scrubber-row"},ou={for:"mi-hero-score"},nu={class:"mi-deck-card"},lu=["value"],du={slot:"panel-controls",class:"mi-deck-stack"},cu=["value"],mu=["checked"],pu={class:"mi-deck-btn-row"},uu=["sound"],hu=["sound"],gu={slot:"panel-feed",class:"mi-feed-list"},fu=["variant"],bu={class:"mi-feed-item__title"},vu={class:"mi-feed-item__meta"},yu={class:"mi-deck-card mi-deck-card--wide"},xu={class:"mi-theme-dock",role:"toolbar","aria-label":"Live orbital theme switcher"},wu={class:"mi-orb-group"},ku=["title","aria-label","aria-pressed","onClick"],$u={class:"mi-gallery-section"},Cu={class:"mi-section-head"},Mu={class:"mi-filter-bar",role:"tablist","aria-label":"Filter component gallery"},Su=["onClick"],Fu={class:"mi-bento-grid"},Eu=["href"],Au={class:"mi-bento-card__preview","aria-hidden":"true"},Bu={key:0,class:"mi-mini-bars"},_u={key:1,class:"mi-mini-grid"},Tu={key:2,class:"mi-mini-select"},Du={key:3,class:"mi-mini-alert"},Iu={key:4,class:"mi-mini-tabs"},zu={key:5,class:"mi-mini-spinners"},Pu={key:6,class:"mi-mini-buttons"},Ou={key:7,style:{display:"flex",gap:"6px"}},Lu={key:8,style:{display:"flex","flex-direction":"column",gap:"8px",width:"190px"}},Ru={key:9,style:{display:"flex","align-items":"center",gap:"12px"}},Nu={key:10,class:"mi-mini-tabs"},Vu={key:11,class:"mi-mini-dialog"},Uu={key:12,class:"mi-mini-dialog"},Hu={class:"mi-bento-card__meta"},ju={class:"mi-bento-card__top"},qu={class:"mi-bento-badge"},Ku={class:"mi-ai-section"},Wu={class:"mi-ai-card"},Gu={class:"mi-ai-codebox"},Yu={class:"mi-ai-tabs"},Qu=["onClick"],Xu={class:"mi-workbench__pre"},Ju=z({__name:"MiLandingHome",setup(r){const e=O("mimas"),t=O(!0),i=O(!0),a=O("weekly"),s=O("controls"),o=O("all"),n=O(!1),d=O(96),u=O("angular"),h=O("Click any Bar Block column to fire a live telemetry toast"),f=[{id:"mimas",label:"Mimas Violet",color:"#7C3AED",glow:"rgba(124, 58, 237, 0.45)"},{id:"blue",label:"Deep Ocean",color:"#2563EB",glow:"rgba(37, 99, 235, 0.45)"},{id:"cyan",label:"Glacial Cyan",color:"#0891B2",glow:"rgba(8, 145, 178, 0.45)"},{id:"earth",label:"Orbital Sage",color:"#059669",glow:"rgba(5, 150, 105, 0.45)"},{id:"plum",label:"Nebula Plum",color:"#A21CAF",glow:"rgba(162, 28, 175, 0.45)"}],v=O([{label:"Mon",value:48},{label:"Tue",value:74},{label:"Wed",value:62},{label:"Thu",value:94},{label:"Fri",value:82},{label:"Sat",value:69},{label:"Sun",value:58}]),w=[{label:"S0",value:18},{label:"S1A",value:36},{label:"S1B",value:58},{label:"S1C",value:76},{label:"S1D",value:88},{label:"S2",value:98}],C=[{value:"angular",label:"Angular 19+",description:"Standalone proxy · ControlValueAccessor",badge:"Ivy"},{value:"react",label:"React 18 / 19",description:"Typed forwardRef JSX wrappers",badge:"ESM"},{value:"vue",label:"Vue 3",description:"Native v-model + MimasVue plugin",badge:"SFC"}],M=[{id:"controls",label:"Controls"},{id:"feed",label:"Live Feed",badge:"3"}],E=[{key:"package",label:"Package",type:"code"},{key:"items",label:"Exports",sortable:!0},{key:"status",label:"Status",type:"badge",sortable:!0},{key:"size",label:"Gzip",type:"number",suffix:" kB",align:"right",sortable:!0},{key:"parity",label:"Parity",type:"progress",align:"right"}],b=[{id:"1",package:"@mimas-ui/tokens",items:"CSS @layer + 5 Presets",status:"stable",size:3.3,parity:100},{id:"2",package:"@mimas-ui/core",items:"Theme + Web Audio + Focus",status:"stable",size:7.1,parity:100},{id:"3",package:"@mimas-ui/elements",items:"18 Lit Web Components",status:"stable",size:86.3,parity:100},{id:"4",package:"@mimas-ui/charts",items:"4 Apache ECharts Widgets",status:"stable",size:20.6,parity:100},{id:"5",package:"@mimas-ui/angular",items:"21 Ivy Partial Wrappers",status:"stable",size:23.1,parity:100},{id:"6",package:"@mimas-ui/react",items:"21 React 18/19 Wrappers",status:"stable",size:16.4,parity:100},{id:"7",package:"@mimas-ui/vue",items:"21 Vue 3 v-model Wrappers",status:"stable",size:13,parity:100}],F=O([{id:1,title:"Bar Blocks Chart hydrated",meta:"Apache ECharts · 20.6 kB",tone:"success"},{id:2,title:"Vue 3 Sandbox verified",meta:"vue-tsc · 0 errors",tone:"primary"},{id:3,title:"WCAG 2.2 AA tokens active",meta:"Light & Dark contrast >= 4.5:1",tone:"info"}]),L=[{id:"bar-blocks",title:"10 Signature ECharts",desc:"Bar Blocks, Stock Candlestick, Pie/Donut/Rose, Activity Rings & Sparklines.",category:"charts",link:"/components/charts",badge:"10 Charts"},{id:"data-table",title:"Enterprise Data Grid",desc:"Sticky headers, pinned left/right columns, inline sparklines, tree hierarchy & CSV export.",category:"data",link:"/components/table",badge:"Pro Grid"},{id:"select",title:"Searchable Select",desc:"Keyboard-navigable 2-line options with badges and zero clip overflow.",category:"forms",link:"/components/select",badge:"CVA + v-model"},{id:"sweet-alert",title:"Sound SweetAlert & Toast",desc:"Imperative Promise dialogs & countdown toasts with <2KB Web Audio.",category:"overlays",link:"/components/alert",badge:"Web Audio"},{id:"tabs",title:"Sliding Indicator Tabs",desc:"Smooth ResizeObserver-synced pill & underline tabs with arrow nav.",category:"layout",link:"/components/tabs",badge:"Motion"},{id:"loading",title:"8 Spinners & 9 Mobile Skeletons",desc:"Ring, Orbit, Cube, Wave, DNA + container-query Mobile Feed/Chat/KPI/Kanban.",category:"layout",link:"/components/loading",badge:"@container"},{id:"button",title:"Button & Live Workbench",desc:"7 variants (incl. Cancel & Danger), loading state, ::part(base) CSS.",category:"forms",link:"/components/button",badge:"Zero !important"},{id:"dialog",title:"Corner Dialog & 4-Side Drawer",desc:"7-position corner modals plus Left/Right/Top/Bottom slide-over sheets.",category:"overlays",link:"/components/drawer",badge:"Overlays"},{id:"hover-card",title:"Hover Card & Banner Alert",desc:"Cursor-safe rich detail popups on hover + inline dismissible status alerts.",category:"overlays",link:"/components/hover-card",badge:"Interactive"},{id:"pagination",title:"Standalone Pagination",desc:"Reusable smart-ellipsis pager with page-size picker for cards & tables.",category:"data",link:"/components/pagination",badge:"Pager"},{id:"icon-avatar",title:"38 Icons & Profile Avatars",desc:"Zero-dependency SVG icons (profile, settings, login, lock) + presence avatars.",category:"layout",link:"/components/icon-avatar",badge:"Identity"},{id:"auth-inputs",title:"OTP & Password Strength",desc:"6-digit pasteable OTP input + 4-bar password strength meter & generator.",category:"forms",link:"/components/auth-inputs",badge:"Security"},{id:"slider-upload",title:"Slider, File Upload & Tags",desc:"Range slider, drag-and-drop uploader, multi-tag chips & button groups.",category:"forms",link:"/components/slider-upload",badge:"Inputs"}],J=H(()=>o.value==="all"?L:L.filter(ee=>ee.category===o.value)),se=O("angular"),et=to;let B=null;Le(()=>{var A;if(typeof window<"u"&&((A=window.matchMedia)==null?void 0:A.call(window,"(prefers-reduced-motion: reduce)").matches)){i.value=!1;return}B=window.setInterval(()=>{if(!i.value)return;const T=v.value.map((ye,Si)=>{if(Si!==3&&Si!==4)return ye;const Us=Math.round((Math.random()-.45)*6);return{...ye,value:Math.max(45,Math.min(98,ye.value+Us))}});v.value=T},3600)}),Mr(()=>{B!==null&&(window.clearInterval(B),B=null)});function D(ee){e.value=ee}function I(){t.value=!t.value,zr(!t.value)}function W(ee){var ye,Si;const A=((ye=ee.detail)==null?void 0:ye.name)??"Column",T=((Si=ee.detail)==null?void 0:Si.value)??0;h.value=`Telemetry point selected: ${A} (${T}k runs)`,Gi.info(`Telemetry: ${A}`,`${T}k cross-framework renders recorded.`,{sound:t.value})}async function q(){await Ts({variant:"success",title:"Mimas UI Telemetry Ready",message:"One Lit Web Component core powering Angular 19, React 19, Vue 3 & HTML.",confirmText:"Fire Sound Toast",cancelText:"Close",showCancel:!0,sound:t.value})&&Gi.success("Orbit Synchronized",`Active theme preset: ${e.value}`,{sound:t.value})}async function te(){typeof navigator>"u"||!navigator.clipboard||(await navigator.clipboard.writeText("npm install @mimas-ui/tokens @mimas-ui/elements @mimas-ui/charts"),n.value=!0,setTimeout(()=>n.value=!1,1500))}return(ee,A)=>(g(),y("div",{class:"mi-landing","data-mi-preset":e.value},[A[34]||(A[34]=Mt('<div class="mi-orbital-backdrop" aria-hidden="true" data-v-5c66c95b><div class="mi-beam mi-beam--left" data-v-5c66c95b></div><div class="mi-beam mi-beam--center" data-v-5c66c95b></div><div class="mi-beam mi-beam--right" data-v-5c66c95b></div><svg class="mi-orbit-rings" viewBox="0 0 1200 420" fill="none" preserveAspectRatio="xMidYMin slice" data-v-5c66c95b><ellipse cx="600" cy="40" rx="520" ry="185" stroke="currentColor" stroke-dasharray="4 8" stroke-opacity="0.14" data-v-5c66c95b></ellipse><ellipse cx="600" cy="40" rx="360" ry="128" stroke="currentColor" stroke-opacity="0.11" data-v-5c66c95b></ellipse><circle cx="958" cy="112" r="4.5" fill="var(--mi-accent, #38BDF8)" data-v-5c66c95b></circle><circle cx="244" cy="116" r="3.5" fill="var(--mi-primary, #7C3AED)" data-v-5c66c95b></circle></svg></div>',1)),p("section",qp,[A[10]||(A[10]=Mt('<a class="mi-release-pill" href="/components/charts" data-v-5c66c95b><span class="mi-release-dot" aria-hidden="true" data-v-5c66c95b></span><span data-v-5c66c95b>v0.2.0 Live · 40 Components · 10 Apache ECharts · Angular · React · Vue 3</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" data-v-5c66c95b><path d="M5 12h14M13 5l7 7-7 7" data-v-5c66c95b></path></svg></a><h1 class="mi-hero-title" data-v-5c66c95b> One Component Orbit.<br data-v-5c66c95b><span class="mi-hero-gradient" data-v-5c66c95b>Native in Every Framework.</span></h1><p class="mi-hero-subtitle" data-v-5c66c95b> Zero-override UI components, Apache ECharts data visualizations, and tactile Web Audio feedback — engineered once in strict TypeScript for Angular 19, React 19, Vue 3, and plain HTML. </p>',3)),p("div",Kp,[A[8]||(A[8]=p("a",{class:"mi-cta mi-cta--primary",href:"/guide/getting-started"},[p("span",null,"Start Building Free"),p("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"2","aria-hidden":"true"},[p("path",{d:"M5 12h14M13 5l7 7-7 7"})])],-1)),A[9]||(A[9]=p("a",{class:"mi-cta mi-cta--ghost",href:"/components/charts"},[p("span",null,"Explore Charts & Grid")],-1)),p("button",{type:"button",class:"mi-install-pill",onClick:te},[A[7]||(A[7]=p("code",null,"npm i @mimas-ui/elements",-1)),p("span",Wp,R(n.value?"Copied":"Copy"),1)])]),A[11]||(A[11]=Mt('<div class="mi-stack-ribbon" data-v-5c66c95b><span class="mi-stack-chip" data-v-5c66c95b><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" data-v-5c66c95b><polygon points="12 2 22 7 19 19 12 22 5 19 2 7 12 2" data-v-5c66c95b></polygon></svg> Angular 19+ <em data-v-5c66c95b>Ivy Partial</em></span><span class="mi-stack-chip" data-v-5c66c95b><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" data-v-5c66c95b><circle cx="12" cy="12" r="2.5" data-v-5c66c95b></circle><ellipse cx="12" cy="12" rx="10" ry="4" data-v-5c66c95b></ellipse><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" data-v-5c66c95b></ellipse></svg> React 18 / 19 <em data-v-5c66c95b>forwardRef</em></span><span class="mi-stack-chip" data-v-5c66c95b><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" data-v-5c66c95b><path d="M2 4l10 17L22 4h-4l-6 10L6 4H2z" data-v-5c66c95b></path></svg> Vue 3 <em data-v-5c66c95b>Native v-model</em></span><span class="mi-stack-chip" data-v-5c66c95b><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" data-v-5c66c95b><path d="M3 17l6-6 4 4 8-8" data-v-5c66c95b></path><path d="M17 7h4v4" data-v-5c66c95b></path></svg> Apache ECharts <em data-v-5c66c95b>Apache 2.0</em></span><span class="mi-stack-chip" data-v-5c66c95b><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" data-v-5c66c95b><rect x="3" y="4" width="18" height="16" rx="2" data-v-5c66c95b></rect><path d="M3 10h18M9 4v16" data-v-5c66c95b></path></svg> CSS @layer <em data-v-5c66c95b>Zero !important</em></span></div>',1))]),p("section",Gp,[p("div",Yp,[p("article",Qp,[p("header",Xp,[A[12]||(A[12]=p("div",null,[p("div",{class:"mi-deck-eyebrow"},"LIVE CHART · @mimas-ui/charts"),p("h2",{class:"mi-deck-title"},"Segmented Bar Blocks")],-1)),p("div",Jp,[p("mi-button",{size:"sm",variant:a.value==="weekly"?"primary":"secondary",onMiClick:A[0]||(A[0]=T=>a.value="weekly")},"Weekly",40,Zp),p("mi-button",{size:"sm",variant:a.value==="sprint"?"primary":"secondary",onMiClick:A[1]||(A[1]=T=>a.value="sprint")},"Sprint",40,eu)])]),p("mi-bar-blocks-chart",{".data":a.value==="weekly"?v.value:w,unit:"k",height:"240px",onMiPointClick:W},null,40,tu),p("div",iu,R(h.value),1)]),p("article",au,[A[14]||(A[14]=p("header",{class:"mi-deck-card__head"},[p("div",null,[p("div",{class:"mi-deck-eyebrow"},"ORBITAL HEALTH"),p("h2",{class:"mi-deck-title"},"System Readiness")]),p("mi-badge",{variant:"success",pulse:""},"WCAG AA")],-1)),p("mi-radial-score-chart",{value:d.value,label:"Audit Score",variant:"primary",height:"196px"},null,8,ru),p("div",su,[p("label",ou,[A[13]||(A[13]=ge("Live value: ",-1)),p("strong",null,R(d.value)+"%",1)]),Te(p("input",{id:"mi-hero-score","onUpdate:modelValue":A[2]||(A[2]=T=>d.value=T),type:"range",min:"25",max:"100"},null,512),[[Ki,d.value,void 0,{number:!0}]])]),A[15]||(A[15]=p("div",{class:"mi-stat-rows"},[p("div",{class:"mi-stat-row"},[p("span",null,"Token Cascade"),p("strong",null,"@layer")]),p("div",{class:"mi-stat-row"},[p("span",null,"Web Audio Engine"),p("strong",null,"<2 kB")])],-1))]),p("article",nu,[A[16]||(A[16]=p("header",{class:"mi-deck-card__head"},[p("div",null,[p("div",{class:"mi-deck-eyebrow"},"INTERACTIVE PRIMITIVES"),p("h2",{class:"mi-deck-title"},"Live Controls")])],-1)),p("mi-tabs",{variant:"pill",".tabs":M,value:s.value,onMiChange:A[5]||(A[5]=T=>s.value=T.detail.value)},[p("div",du,[p("mi-select",{label:"Target Adapter",".options":C,value:u.value,searchable:"",onMiChange:A[3]||(A[3]=T=>u.value=T.detail.value)},null,40,cu),p("mi-switch",{label:"Tactile Web Audio",checked:t.value,sound:"",onMiChange:I},null,40,mu),p("div",pu,[p("mi-button",{size:"sm",variant:"primary",sound:t.value,onMiClick:q}," Test SweetAlert ",40,uu),p("mi-button",{size:"sm",variant:"soft",sound:t.value,onMiClick:A[4]||(A[4]=T=>x(Gi).success("Toast Fired",`Preset: ${e.value}`,{sound:t.value}))}," Fire Toast ",40,hu)])]),p("div",gu,[(g(!0),y(Z,null,ae(F.value,T=>(g(),y("div",{key:T.id,class:"mi-feed-item"},[p("mi-badge",{variant:T.tone,dot:""},R(T.tone),9,fu),p("div",null,[p("div",bu,R(T.title),1),p("div",vu,R(T.meta),1)])]))),128))])],40,lu)]),p("article",yu,[A[17]||(A[17]=p("header",{class:"mi-deck-card__head"},[p("div",null,[p("div",{class:"mi-deck-eyebrow"},"DATA GRID · <mi-table>"),p("h2",{class:"mi-deck-title"},"Live Package Matrix")]),p("a",{class:"mi-inline-link",href:"/components/table"},"Open Full Grid Docs →")],-1)),p("mi-table",{".columns":E,".rows":b,pageSize:4,compact:"",striped:"",searchPlaceholder:"Filter packages (e.g. charts, vue, angular)..."},null,32)])]),p("div",xu,[A[18]||(A[18]=p("span",{class:"mi-theme-dock__label"},"Orbital Theme",-1)),p("div",wu,[(g(),y(Z,null,ae(f,T=>p("button",{key:T.id,type:"button",class:Y(["mi-color-orb",{"is-active":e.value===T.id}]),style:Oi({"--orb-color":T.color,"--orb-glow":T.glow}),title:T.label,"aria-label":`Switch theme preset to ${T.label}`,"aria-pressed":e.value===T.id,onClick:ye=>D(T.id)},null,14,ku)),64))]),A[19]||(A[19]=p("span",{class:"mi-theme-dock__divider","aria-hidden":"true"},null,-1)),p("button",{type:"button",class:Y(["mi-dock-toggle",{"is-active":i.value}]),onClick:A[6]||(A[6]=T=>i.value=!i.value)},[p("span",{class:Y(["mi-pulse-dot",{"is-live":i.value}]),"aria-hidden":"true"},null,2),p("span",null,R(i.value?"Live Pulse":"Paused"),1)],2),p("button",{type:"button",class:Y(["mi-dock-toggle",{"is-active":t.value}]),onClick:I},[p("span",null,R(t.value?"Sound ON":"Muted"),1)],2)])]),p("section",$u,[p("div",Cu,[A[20]||(A[20]=p("div",null,[p("div",{class:"mi-deck-eyebrow"},"CONSTELLATION CATALOG"),p("h2",{class:"mi-section-title"},"Explore Live Components"),p("p",{class:"mi-section-desc"}," Every component ships with Angular 19, React 19, Vue 3, and HTML examples you can copy and try practically right away. ")],-1)),p("div",Mu,[(g(),y(Z,null,ae(["all","charts","data","forms","overlays","layout"],T=>p("button",{key:T,type:"button",class:Y(["mi-filter-pill",{"is-active":o.value===T}]),onClick:ye=>o.value=T},R(T),11,Su)),64))])]),p("div",Fu,[(g(!0),y(Z,null,ae(J.value,T=>(g(),y("a",{key:T.id,class:"mi-bento-card",href:T.link},[p("div",Au,[T.id==="bar-blocks"?(g(),y("div",Bu,[...A[21]||(A[21]=[Mt('<span style="height:36%;" data-v-5c66c95b></span><span style="height:68%;" data-v-5c66c95b></span><span style="height:52%;" data-v-5c66c95b></span><span style="height:92%;" data-v-5c66c95b></span><span style="height:76%;" data-v-5c66c95b></span>',5)])])):T.id==="data-table"?(g(),y("div",_u,[...A[22]||(A[22]=[p("div",{class:"mi-mini-grid__row is-head"},[p("span"),p("span"),p("span")],-1),p("div",{class:"mi-mini-grid__row"},[p("span"),p("span"),p("span")],-1),p("div",{class:"mi-mini-grid__row"},[p("span"),p("span"),p("span")],-1)])])):T.id==="select"?(g(),y("div",Tu,[...A[23]||(A[23]=[p("div",{class:"mi-mini-select__trigger"},"Searchable Select ▾",-1),p("div",{class:"mi-mini-select__row is-hi"},[p("span",null,"Angular 19"),p("em",null,"Ivy")],-1),p("div",{class:"mi-mini-select__row"},[p("span",null,"React 19"),p("em",null,"ESM")],-1)])])):T.id==="sweet-alert"?(g(),y("div",Du,[...A[24]||(A[24]=[p("span",{class:"mi-mini-alert__halo"},"✓",-1),p("span",null,"miAlert({ sound: true })",-1)])])):T.id==="tabs"?(g(),y("div",Iu,[...A[25]||(A[25]=[p("span",{class:"is-on"},"Overview",-1),p("span",null,"Tokens",-1),p("span",null,"API",-1)])])):T.id==="loading"?(g(),y("div",zu,[...A[26]||(A[26]=[p("mi-spinner",{type:"orbit",size:"sm"},null,-1),p("mi-spinner",{type:"bars",size:"sm"},null,-1),p("mi-spinner",{type:"dots",size:"sm"},null,-1)])])):T.id==="button"?(g(),y("div",Pu,[...A[27]||(A[27]=[p("span",{class:"mb-p"},"Primary",-1),p("span",{class:"mb-s"},"Soft",-1),p("span",{class:"mb-c"},"Cancel",-1)])])):T.id==="auth-inputs"?(g(),y("div",Ou,[(g(),y(Z,null,ae(["4","8","2","•","•","•"],ye=>p("span",{key:ye,style:{width:"28px",height:"34px","border-radius":"7px",border:"1px solid var(--mi-primary)",background:"var(--mi-surface)",display:"inline-flex","align-items":"center","justify-content":"center","font-family":"var(--mi-font-mono)","font-weight":"700","font-size":"13px"}},R(ye),1)),64))])):T.id==="slider-upload"?(g(),y("div",Lu,[...A[28]||(A[28]=[p("div",{style:{height:"6px","border-radius":"99px",background:"linear-gradient(90deg, var(--mi-primary) 72%, var(--mi-border) 72%)"}},null,-1),p("div",{style:{display:"flex",gap:"6px","flex-wrap":"wrap"}},[p("mi-badge",{variant:"primary",size:"sm"},"TypeScript ×"),p("mi-badge",{variant:"info",size:"sm"},"ECharts ×")],-1)])])):T.id==="icon-avatar"?(g(),y("div",Ru,[...A[29]||(A[29]=[p("mi-avatar",{name:"Rohit Nair",size:"sm",status:"online"},null,-1),p("mi-icon",{name:"settings",size:20},null,-1),p("mi-icon",{name:"login",size:20},null,-1),p("mi-icon",{name:"shield",size:20},null,-1)])])):T.id==="pagination"?(g(),y("div",Nu,[...A[30]||(A[30]=[p("span",null,"Prev",-1),p("span",{class:"is-on"},"1",-1),p("span",null,"2",-1),p("span",null,"…",-1),p("span",null,"12",-1)])])):T.id==="hover-card"?(g(),y("div",Vu,[...A[31]||(A[31]=[p("div",{class:"mi-mini-dialog__head"},"Hover Detail Popup",-1),p("div",{class:"mi-mini-dialog__line"},null,-1)])])):(g(),y("div",Uu,[...A[32]||(A[32]=[p("div",{class:"mi-mini-dialog__head"},"Focus-Trapped Sheet",-1),p("div",{class:"mi-mini-dialog__line"},null,-1),p("div",{class:"mi-mini-dialog__actions"},[p("span",null,"Cancel"),p("span",{class:"is-p"},"Confirm")],-1)])]))]),p("div",Hu,[p("div",ju,[p("h3",null,R(T.title),1),p("span",qu,R(T.badge),1)]),p("p",null,R(T.desc),1)])],8,Eu))),128))])]),p("section",Ku,[p("div",Wu,[A[33]||(A[33]=Mt('<div class="mi-ai-copy" data-v-5c66c95b><div class="mi-deck-eyebrow" data-v-5c66c95b>DEVELOPER EXPERIENCE</div><h2 class="mi-section-title" data-v-5c66c95b>One Consistent API. Drop-In Simplicity.</h2><p class="mi-section-desc" data-v-5c66c95b> Every Mimas component follows predictable prop names, standard events, and CSS <code data-v-5c66c95b>@layer</code> tokens — so whether you code by hand or share our docs link in VS Code, integrating components works cleanly on the first try. </p><div class="mi-ai-checks" data-v-5c66c95b><span data-v-5c66c95b>Identical props &amp; events across Angular, React &amp; Vue</span><span data-v-5c66c95b>Zero !important CSS override wars</span><span data-v-5c66c95b>Try It Practically copy-paste examples on every page</span></div></div>',1)),p("div",Gu,[p("div",Yu,[(g(),y(Z,null,ae(["angular","react","vue"],T=>p("button",{key:T,type:"button",class:Y(["mi-code-tab",{"is-active":se.value===T}]),onClick:ye=>se.value=T},R(T==="vue"?"Vue 3":T.charAt(0).toUpperCase()+T.slice(1)),11,Qu)),64))]),p("pre",Xu,[p("code",null,R(x(et)[se.value]),1)])])])])],8,jp))}}),Zu=j(Ju,[["__scopeId","data-v-5c66c95b"]]),rh={extends:tp,enhanceApp({app:r}){r.component("MiDemoCard",dp),r.component("MiButtonPlayground",Ip),r.component("MiCodeShowcase",Hp),r.component("MiLandingHome",Zu),typeof window<"u"&&(ja(()=>Promise.resolve().then(()=>wn),void 0).then(e=>e.registerMimasElements()),ja(()=>import("./dist.2cMSpIVq.js"),__vite__mapDeps([0,1])).then(e=>e.registerMimasCharts()))}};export{vn as M,th as S,Ts as a,K as b,c,wn as d,ir as g,U as i,Gi as m,m as n,rh as t};
