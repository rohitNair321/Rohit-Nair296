<script setup lang="ts">
import { computed, ref } from 'vue';
import { getMimasTheme } from '@mimas-ui/core';
import {
  miToast,
  type MiBreadcrumbItem,
  type MiCommandItem,
  type MiMenuItem,
  type MiNavSection,
  type MiStepItem,
} from '@mimas-ui/elements';
import { SNIPPETS } from '../.vitepress/theme/snippets';

const paletteOpen = ref(false);
const activeRouteLabel = ref('Developers / Edge Functions');
const notificationsOn = ref(true);
const activeStep = ref(1);

const navSections: MiNavSection[] = [
  {
    id: 'platform',
    label: 'Platform',
    featured: [
      { id: 'overview', label: 'Orbital Runtime', description: 'Deploy zero-override Lit components across Angular, React & Vue', badge: 'v0.2' },
      { id: 'tokens', label: 'Token Engine', description: 'Scoped CSS variables & cascade layers with zero !important' },
    ],
    gridTitle: 'Core Capabilities',
    gridItems: [
      { id: 'theming', label: '5 Theme Presets' },
      { id: 'sound', label: 'Web Audio Chimes' },
      { id: 'a11y', label: 'WCAG 2.2 AA' },
      { id: 'ssr', label: 'SSR & Tree-Shake' },
    ],
  },
  {
    id: 'developers',
    label: 'Developers',
    featured: [
      { id: 'docs', label: 'Documentation', description: 'Guides, API references and Try-It-Practically snippets' },
      { id: 'quickstart', label: 'Quickstart', description: 'Go from an empty folder to a multi-framework app in 5 min' },
      { id: 'changelog', label: 'Changelog', description: 'Latest releases across 58 cross-framework components', badge: 'New' },
    ],
    gridTitle: 'Guides by Product',
    gridItems: [
      { id: 'functions', label: 'Functions' },
      { id: 'databases', label: 'Databases' },
      { id: 'queues', label: 'Queues' },
      { id: 'jobs', label: 'Scheduled Jobs' },
      { id: 'analytics', label: 'Analytics' },
      { id: 'domains', label: 'Domains' },
    ],
  },
  { id: 'customers', label: 'Customers' },
  { id: 'pricing', label: 'Pricing' },
];

const profileMenuItems: MiMenuItem[] = [
  { id: 'profile', label: 'Workspace Profile', shortcut: '⌘P' },
  { id: 'cmd', label: 'Open Command Search', shortcut: '⌘K' },
  { id: 'sep', type: 'separator' },
  { id: 'signout', label: 'Sign Out', danger: true },
];

const breadcrumbs = ref<MiBreadcrumbItem[]>([
  { id: 'home', label: 'Mimas Cloud' },
  { id: 'org', label: 'Orbital Org' },
  { id: 'dev', label: 'Developers' },
  { id: 'guides', label: 'Guides' },
  { id: 'fn', label: 'Edge Functions' },
]);

const commandItems = computed<MiCommandItem[]>(() => [
  { id: 'new-project', label: 'Create New Workspace', group: 'Quick Actions', shortcut: ['⌘', 'N'] },
  { id: 'deploy', label: 'Deploy to Production', group: 'Quick Actions', shortcut: ['⌘', '⇧', 'D'] },
  {
    id: 'theme-sub',
    label: 'Switch Theme & Preset',
    group: 'Preferences',
    description: 'Drill into live Mimas Light / Dark & color presets',
    children: [
      { id: 'theme-light', label: 'Glacial Light Mode', group: 'Color Mode' },
      { id: 'theme-dark', label: 'Abyssal Dark Mode', group: 'Color Mode' },
      { id: 'preset-mimas', label: 'Mimas Purple Preset', group: 'Presets' },
      { id: 'preset-cyan', label: 'Orbital Cyan Preset', group: 'Presets' },
      { id: 'preset-blue', label: 'Cobalt Blue Preset', group: 'Presets' },
    ],
  },
  {
    id: 'toggle-notifs',
    label: 'Notifications',
    group: 'Preferences',
    trailing: notificationsOn.value ? 'On' : 'Off',
  },
  {
    id: 'docs-sub',
    label: 'Jump to Component Docs',
    group: 'Navigation',
    children: [
      { id: 'go-button', label: 'Button & Tactile Sound', group: 'Primitives' },
      { id: 'go-menus', label: 'Popover & Dropdown Menus', group: 'Overlays' },
      { id: 'go-table', label: 'Enterprise Data Table', group: 'Data' },
    ],
  },
]);

const wizardSteps: MiStepItem[] = [
  { id: 'install', label: 'Install Package', description: '@mimas-ui/angular, react or vue' },
  { id: 'tokens', label: 'Import Tokens', description: 'Zero-override CSS layers' },
  { id: 'compose', label: 'Compose UI', description: 'Nest overlays & nav cleanly' },
  { id: 'ship', label: 'Launch', description: 'Verified WCAG 2.2 AA & <10kB' },
];

const wizardPercent = computed(() => Math.round(((activeStep.value + 1) / wizardSteps.length) * 100));

function onNavSelect(e: CustomEvent<{ id: string; label: string }>): void {
  e.preventDefault();
  activeRouteLabel.value = e.detail.label;
  miToast.info('Navigation Selected', `Switched to "${e.detail.label}"`, { duration: 2200 });
}

function onBreadcrumbNav(e: CustomEvent<{ item: MiBreadcrumbItem; index: number }>): void {
  e.preventDefault();
  activeRouteLabel.value = e.detail.item.label;
  miToast.neutral('Breadcrumb Navigation', `Jumped to level ${e.detail.index + 1}: ${e.detail.item.label}`);
}

function onProfileAction(e: CustomEvent<{ id: string; item: MiMenuItem }>): void {
  if (e.detail.id === 'cmd') {
    paletteOpen.value = true;
    return;
  }
  miToast.info(e.detail.item.label ?? e.detail.id, 'Triggered from Avatar Dropdown inside Nav Menu');
}

function onCommandSelect(e: CustomEvent<{ id: string; item: MiCommandItem; path: string[] }>): void {
  const { id, item } = e.detail;
  const theme = getMimasTheme();
  if (id === 'theme-light') theme.setMode('light');
  else if (id === 'theme-dark') theme.setMode('dark');
  else if (id === 'preset-mimas') theme.setPreset('mimas');
  else if (id === 'preset-cyan') theme.setPreset('cyan');
  else if (id === 'preset-blue') theme.setPreset('blue');
  else if (id === 'toggle-notifs') notificationsOn.value = !notificationsOn.value;
  miToast.success('Command Executed', `${item.label} (${e.detail.path.join(' → ')})`, { duration: 2400 });
}

function completeWizard(): void {
  void miToast.promise(
    new Promise((resolve) => setTimeout(resolve, 850)),
    {
      loading: { title: 'Launching Orbital Workspace...', description: 'Verifying tokens & tree-shaking' },
      success: { title: 'Workspace Ready!', description: 'All 4 onboarding steps verified.' },
      error: 'Launch failed',
    },
    { sound: true }
  );
}
</script>

# Navigation Menu, Command Search, Breadcrumb, Stepper & Progress

Five cohesive Phase M2 primitives built for real SaaS application shells — with nested sub-page navigation in `<mi-command-palette>`, responsive mega-menus in `<mi-nav-menu>`, ellipsis-collapsing `<mi-breadcrumb>`, container-query `<mi-stepper>`, and linear/ring `<mi-progress>`.

## Composed App Shell — "Mimas Inside Mimas"

Below, `<mi-nav-menu>` hosts a `<mi-badge>` brand mark, a `⌘K Search` `<mi-button>` opening `<mi-command-palette>` (try drilling into **Switch Theme & Preset** and pressing **Esc** once to pop back!), and a `<mi-dropdown-menu>` wrapping `<mi-avatar>` — paired with `<mi-breadcrumb max-items="3">`.

<MiDemoCard title="Live Orbital App Shell (Nav Menu + Command Palette + Avatar Dropdown + Breadcrumb)" show-controls>
<div style="display: grid; gap: 16px; width: 100%;">
  <mi-nav-menu :sections.prop="navSections" label="Orbital demo navigation" @mi-navigate="onNavSelect">
    <div slot="brand" style="display: inline-flex; align-items: center; gap: 8px; font-weight: 700;">
      <span>Mimas</span>
      <mi-badge variant="primary" size="sm">Cloud</mi-badge>
    </div>
    <div slot="actions" style="display: inline-flex; align-items: center; gap: 8px;">
      <mi-button size="sm" variant="secondary" @mi-click="paletteOpen = true">⌘K Search</mi-button>
      <mi-dropdown-menu :items.prop="profileMenuItems" placement="bottom-end" @mi-select="onProfileAction">
        <button slot="trigger" type="button" aria-label="Open profile menu" style="background:none;border:none;padding:0;cursor:pointer;display:inline-flex;">
          <mi-avatar name="Rohit Nair" size="sm" status="online" />
        </button>
      </mi-dropdown-menu>
    </div>
  </mi-nav-menu>
  <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 14px; border-radius: 10px; border: 1px solid var(--mi-border); background: var(--mi-surface);">
    <mi-breadcrumb :items.prop="breadcrumbs" separator="chevron" :max-items="3" @mi-navigate="onBreadcrumbNav" />
    <mi-badge variant="info" size="sm">Active: {{ activeRouteLabel }}</mi-badge>
  </div>
  <mi-command-palette
    :open.prop="paletteOpen"
    :items.prop="commandItems"
    shortcut="none"
    root-label="Orbital"
    placeholder="Search commands or press Enter on Theme..."
    @mi-open-change="(e: CustomEvent<{ open: boolean }>) => (paletteOpen = e.detail.open)"
    @mi-select="onCommandSelect"
  />
</div>
</MiDemoCard>

> Tip: In your own application, keep the default `shortcut="k"` on `<mi-command-palette>` to enable global `Cmd/Ctrl + K` launching (the docs demo sets `shortcut="none"` so VitePress's own search shortcut stays untouched).

## Onboarding Wizard — Stepper + Linear & Ring Progress

Click any step node or use **Back / Next** below. `<mi-stepper>` automatically switches from horizontal to vertical below `560px` container width, while `<mi-progress>` renders both linear bars (with buffer, striped, and indeterminate modes) and compact SVG rings.

<MiDemoCard title="Composed Onboarding Wizard (Stepper + Linear Progress + Ring Progress + Card)">
<div style="display: grid; gap: 18px; width: 100%;">
  <mi-stepper
    :steps.prop="wizardSteps"
    :active="activeStep"
    clickable
    @mi-step-click="(e: CustomEvent<{ index: number }>) => (activeStep = e.detail.index)"
  />
  <mi-card variant="default" padding="md">
    <div style="display: grid; gap: 14px;">
      <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;">
        <div style="display: flex; align-items: center; gap: 12px;">
          <mi-progress variant="ring" :value="wizardPercent" :tone="activeStep === 3 ? 'success' : 'primary'" size="md" show-value />
          <div>
            <div style="font-weight: 600;">Step {{ activeStep + 1 }} of {{ wizardSteps.length }}: {{ wizardSteps[activeStep].label }}</div>
            <div style="font-size: 0.82rem; color: var(--mi-text-muted);">{{ wizardSteps[activeStep].description }}</div>
          </div>
        </div>
        <div style="display: flex; gap: 8px;">
          <mi-button size="sm" variant="secondary" :disabled="activeStep === 0" @mi-click="activeStep = Math.max(0, activeStep - 1)">Back</mi-button>
          <mi-button v-if="activeStep < wizardSteps.length - 1" size="sm" variant="primary" @mi-click="activeStep = Math.min(wizardSteps.length - 1, activeStep + 1)">Next Step</mi-button>
          <mi-button v-else size="sm" variant="primary" @mi-click="completeWizard">Launch App</mi-button>
        </div>
      </div>
      <mi-progress
        label="Overall onboarding progress"
        :value="wizardPercent"
        :buffer="Math.min(100, wizardPercent + 15)"
        :tone="activeStep === 3 ? 'success' : 'primary'"
        show-value
      />
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr)); gap: 12px; align-items: center;">
        <mi-progress label="Live streaming sync (indeterminate)" indeterminate tone="info" size="sm" />
        <mi-progress label="Build cache warmup (striped)" :value="68" striped tone="warning" size="sm" show-value />
      </div>
    </div>
  </mi-card>
</div>
</MiDemoCard>

## Try It Practically

<MiCodeShowcase :snippets="SNIPPETS.navigationCommand" />
