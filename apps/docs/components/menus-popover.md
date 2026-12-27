<script setup lang="ts">
import { ref } from 'vue';
import { miToast, type MiMenuItem, type MiSelectOption } from '@mimas-ui/elements';
import { SNIPPETS } from '../.vitepress/theme/snippets';

const filterOpen = ref(false);
const selectedFrameworks = ref<string[]>(['angular', 'react', 'vue']);
const liveAlertsOnly = ref(true);
const lastAction = ref('Click any menu item or right-click the card below');

const frameworkOptions: MiSelectOption[] = [
  { value: 'angular', label: 'Angular 19', badge: 'CVA' },
  { value: 'react', label: 'React 19', badge: 'forwardRef' },
  { value: 'vue', label: 'Vue 3', badge: 'v-model' },
  { value: 'html', label: 'Vanilla HTML', badge: 'Lit' },
  { value: 'svelte', label: 'Svelte 5', badge: 'WC' },
];

const actionMenuItems = ref<MiMenuItem[]>([
  { id: 'grp-1', type: 'label', label: 'Workspace Actions' },
  { id: 'new-file', label: 'New Component Spec', shortcut: '⌘N' },
  { id: 'duplicate', label: 'Duplicate View', shortcut: '⌘D' },
  {
    id: 'export',
    label: 'Export Telemetry',
    children: [
      { id: 'export-csv', label: 'CSV Spreadsheet' },
      { id: 'export-json', label: 'JSON Snapshot' },
    ],
  },
  { id: 'sep-1', type: 'separator' },
  { id: 'grp-2', type: 'label', label: 'Preferences' },
  { id: 'autosave', type: 'checkbox', label: 'Auto-sync Tokens', checked: true },
  { id: 'sound', type: 'checkbox', label: 'Tactile Sound Chimes', checked: false },
  { id: 'sep-2', type: 'separator' },
  { id: 'delete', label: 'Archive Workspace', danger: true, shortcut: '⌫' },
]);

const contextItems: MiMenuItem[] = [
  { id: 'inspect', label: 'Inspect Component Tree', shortcut: '⌘I' },
  { id: 'copy-token', label: 'Copy --mi-primary Token', shortcut: '⌘C' },
  { id: 'sep', type: 'separator' },
  { id: 'pin', type: 'checkbox', label: 'Pin to Orbital Dock', checked: true },
  { id: 'remove', label: 'Remove Card', danger: true },
];

function applyFilters(): void {
  filterOpen.value = false;
  void miToast.promise(
    new Promise<number>((resolve) => setTimeout(() => resolve(selectedFrameworks.value.length), 900)),
    {
      loading: { title: 'Applying Orbital Filters...', description: 'Re-indexing component matrix' },
      success: (count) => ({
        title: `Filters Applied (${count} frameworks)`,
        description: liveAlertsOnly.value ? 'Realtime alerts enabled' : 'Quiet filter mode',
        action: {
          label: 'Reset',
          onClick: () => {
            selectedFrameworks.value = ['angular', 'react', 'vue'];
            miToast.neutral('Filters Reset', 'Restored default 3-framework view.');
          },
        },
      }),
      error: 'Failed to apply filters',
    },
    { sound: true }
  );
}

function onMenuSelect(e: CustomEvent<{ id: string; item: MiMenuItem; checked?: boolean }>): void {
  const { id, item, checked } = e.detail;
  lastAction.value = item.type === 'checkbox'
    ? `Toggled "${item.label}" → ${checked ? 'ON' : 'OFF'}`
    : `Executed action "${item.label}" (${id})`;
  miToast.info(item.label ?? id, lastAction.value, { duration: 2600 });
}
</script>

# Popover, Dropdown Menu & Context Menu

Three foundational floating overlays powered by Mimas UI's viewport-aware **Fixed Floating Engine** (`floating.ts`) and **Topmost Escape Stack** (`overlay-stack.ts`) — so menus and popovers escape `overflow: hidden/auto` containers (`<mi-table>`, `<mi-drawer>`, `<mi-dialog>`) and dismiss one layer at a time on `Escape`.

## Composed Playground — "Mimas Inside Mimas"

Below, `<mi-popover>` wraps `<mi-select multiple>`, `<mi-switch>`, and `<mi-button>` triggering `miToast.promise()`, sitting right beside `<mi-dropdown-menu>` and `<mi-badge>`.

<MiDemoCard title="Smart Orbital Filter Bar (Popover + Multi-Select + Dropdown Menu + Promise Toast)" show-controls>
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px; width: 100%;">
  <mi-popover
    :open="filterOpen"
    title="Filter Target Frameworks"
    width="340px"
    closable
    @mi-open-change="(e: CustomEvent<{ open: boolean }>) => (filterOpen = e.detail.open)"
  >
    <mi-button slot="trigger" variant="secondary">
      Filters ({{ selectedFrameworks.length }})
    </mi-button>
    <div style="display: grid; gap: 14px;">
      <mi-select
        label="Frameworks"
        multiple
        searchable
        clearable
        select-all
        :max-tag-count="2"
        :options.prop="frameworkOptions"
        :values.prop="selectedFrameworks"
        @mi-values-change="(e: CustomEvent<{ values: string[] }>) => (selectedFrameworks = e.detail.values)"
      />
      <mi-switch
        label="Realtime health alerts only"
        :checked="liveAlertsOnly"
        @mi-change="(e: CustomEvent<{ checked: boolean }>) => (liveAlertsOnly = e.detail.checked)"
      />
    </div>
    <div slot="footer" style="display: flex; justify-content: flex-end; gap: 8px;">
      <mi-button size="sm" variant="cancel" @mi-click="filterOpen = false">Cancel</mi-button>
      <mi-button size="sm" variant="primary" @mi-click="applyFilters">Apply &amp; Sync</mi-button>
    </div>
  </mi-popover>
  <mi-dropdown-menu
    :items.prop="actionMenuItems"
    label="Workspace actions"
    @mi-select="onMenuSelect"
  >
    <mi-button slot="trigger" variant="primary">Actions ▾</mi-button>
  </mi-dropdown-menu>
  <mi-badge variant="primary">{{ selectedFrameworks.length }} active</mi-badge>
</div>
</MiDemoCard>

## Context Menu (Right-Click + Mobile Long-Press)

Right-click (or long-press for 500ms on touch devices) anywhere on the composed `<mi-card>` below:

<MiDemoCard title="Context Menu Wrapping Card + Avatar + Badge + Icon">
<mi-context-menu :items.prop="contextItems" @mi-select="onMenuSelect" style="width: 100%; max-width: 440px;">
  <mi-card variant="interactive" padding="md">
    <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px;">
      <div style="display: flex; align-items: center; gap: 12px;">
        <mi-avatar name="Mimas Orbital" status="online" size="md" />
        <div>
          <div style="font-weight: 600; font-size: 0.92rem;">Right-click or long-press this card</div>
          <div style="font-size: 0.78rem; color: var(--mi-text-muted);">Composed &lt;mi-context-menu&gt; + &lt;mi-card&gt; + &lt;mi-avatar&gt;</div>
        </div>
      </div>
      <mi-badge variant="success" pulse>Live</mi-badge>
    </div>
  </mi-card>
</mi-context-menu>
</MiDemoCard>

*Last action: `{{ lastAction }}`*

## Try It Practically

<MiCodeShowcase :snippets="SNIPPETS.menusPopover" />
