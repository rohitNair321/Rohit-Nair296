<script setup lang="ts">
import { computed, ref } from 'vue';
import {
  miToast,
  type MiTabItem,
  type MiTableColumn,
  type MiTableGroupMeta,
  type MiTableRowAction,
  type MiTableRowActionDetail,
} from '@mimas-ui/elements';
import { SNIPPETS } from '../.vitepress/theme/snippets';

const singleDate = ref('2026-12-23');
const rangeStart = ref('2026-12-01');
const rangeEnd = ref('2026-12-31');
const activeTab = ref('crm');

const drawerOpen = ref(false);
const editingDealName = ref('');
const editingCloseDate = ref('2026-12-28');

const trackerTabs: MiTabItem[] = [
  { id: 'crm', label: 'CRM Pipeline (Aggregations)', badge: '6 Deals' },
  { id: 'grouped', label: 'Grouped Sprint Issues', badge: 'Grouped' },
];

const crmColumns: MiTableColumn[] = [
  { key: 'account', label: 'Account', sortable: true, pin: 'left', minWidth: '170px', aggregate: 'count' },
  { key: 'owner', label: 'Deal Owner', type: 'avatar', sortable: true, minWidth: '185px' },
  { key: 'stage', label: 'Stage', type: 'badge', sortable: true },
  { key: 'value', label: 'ARR Value', type: 'currency', currency: 'USD', align: 'right', sortable: true, aggregate: 'sum' },
  { key: 'probability', label: 'Win Prob.', type: 'segmented', sortable: true, aggregate: 'avg' },
  { key: 'trend', label: 'Engagement', type: 'sparkline', sparklineAutoColor: true },
  { key: 'closeDate', label: 'Close Date', type: 'code', sortable: true },
];

const allCrmDeals = ref<Record<string, unknown>[]>([
  { id: 'dl-1', account: 'Aether Cloud', owner: { name: 'Maya Lin', subtitle: 'Enterprise AE' }, stage: 'Negotiation', value: 148000, probability: 85, trend: [12, 18, 25, 31, 44], closeDate: '2026-12-26' },
  { id: 'dl-2', account: 'Helios Robotics', owner: { name: 'Rohit Nair', subtitle: 'Founder' }, stage: 'Won', value: 92000, probability: 100, trend: [22, 28, 34, 48, 52], closeDate: '2026-12-12' },
  { id: 'dl-3', account: 'Orbital Health', owner: { name: 'Elena Rostova', subtitle: 'Mid-Market AE' }, stage: 'Proposal', value: 64500, probability: 60, trend: [18, 16, 22, 26, 29], closeDate: '2026-12-29' },
  { id: 'dl-4', account: 'Solstice Pay', owner: { name: 'Devon Brooks', subtitle: 'Enterprise AE' }, stage: 'Negotiation', value: 215000, probability: 80, trend: [15, 22, 29, 37, 41], closeDate: '2026-12-22' },
  { id: 'dl-5', account: 'Kestrel AI', owner: { name: 'Maya Lin', subtitle: 'Enterprise AE' }, stage: 'Proposal', value: 48000, probability: 40, trend: [30, 27, 24, 21, 19], closeDate: '2026-12-18' },
  { id: 'dl-6', account: 'Nova Logistics', owner: { name: 'Priya Patel', subtitle: 'Strategic AE' }, stage: 'Won', value: 124000, probability: 100, trend: [14, 19, 24, 33, 46], closeDate: '2026-12-08' },
]);

const filteredDeals = computed(() => {
  if (!rangeStart.value || !rangeEnd.value) return allCrmDeals.value;
  return allCrmDeals.value.filter((d) => {
    const dt = String(d.closeDate ?? '');
    return dt >= rangeStart.value && dt <= rangeEnd.value;
  });
});

const crmActions: MiTableRowAction[] = [
  { id: 'edit', label: 'Edit in Drawer', shortcut: 'E' },
  { id: 'copy', label: 'Copy Deal ID', shortcut: '⌘C' },
  { id: 'archive', label: 'Archive Deal', danger: true },
];

const issueColumns: MiTableColumn[] = [
  { key: 'key', label: 'ID', type: 'code', width: '96px' },
  { key: 'title', label: 'Issue', sortable: true, minWidth: '210px' },
  { key: 'priority', label: 'Priority', type: 'priority', sortable: true },
  { key: 'assignees', label: 'Assignees', type: 'avatars', maxAvatars: 3 },
  { key: 'progress', label: 'Progress', type: 'progress', align: 'right', aggregate: 'avg' },
];

const issueRows: Record<string, unknown>[] = [
  { id: 'i-1', status: 'In Progress', key: 'MIM-301', title: 'Dual-month calendar range hover preview', priority: 'urgent', assignees: [{ name: 'Rohit Nair' }, { name: 'Maya Lin' }], progress: 85 },
  { id: 'i-2', status: 'In Progress', key: 'MIM-302', title: 'CRM footer aggregation click cycler', priority: 'high', assignees: [{ name: 'Elena Rostova' }, { name: 'Devon Brooks' }, { name: 'Priya Patel' }, { name: 'Alex Chen' }], progress: 70 },
  { id: 'i-3', status: 'In Review', key: 'MIM-298', title: 'Top-layer fixed floating row action menu', priority: 'high', assignees: [{ name: 'Rohit Nair' }], progress: 95 },
  { id: 'i-4', status: 'In Review', key: 'MIM-299', title: 'WCAG 2.2 AA dark contrast audit', priority: 'medium', assignees: [{ name: 'Priya Patel' }, { name: 'Alex Chen' }], progress: 90 },
  { id: 'i-5', status: 'Done', key: 'MIM-294', title: 'Command palette Tab focus trap & Esc pop', priority: 'low', assignees: [{ name: 'Maya Lin' }], progress: 100 },
  { id: 'i-6', status: 'Done', key: 'MIM-295', title: 'Nav menu mobile container collapse', priority: 'medium', assignees: [{ name: 'Devon Brooks' }], progress: 100 },
];

const issueGroupMeta: Record<string, MiTableGroupMeta> = {
  'In Progress': { label: 'In Progress', tone: 'primary', description: 'Active sprint engineering' },
  'In Review': { label: 'In Review', tone: 'warning', description: 'Awaiting PR sign-off' },
  Done: { label: 'Done', tone: 'success', description: 'Verified & shipped' },
};

function onCrmAction(e: CustomEvent<MiTableRowActionDetail>): void {
  const { actionId, row } = e.detail;
  if (actionId === 'edit') {
    editingDealName.value = String(row.account ?? '');
    editingCloseDate.value = String(row.closeDate ?? '2026-12-28');
    drawerOpen.value = true;
    return;
  }
  miToast.info(`Action: ${e.detail.action.label}`, `Applied to ${String(row.account ?? row.key)}`, { duration: 2200 });
}

function saveDealEdit(): void {
  drawerOpen.value = false;
  void miToast.promise(
    new Promise((r) => setTimeout(r, 700)),
    {
      loading: { title: 'Updating CRM Deal...', description: `Syncing ${editingDealName.value}` },
      success: { title: 'Deal Updated', description: `Close date set to ${editingCloseDate.value}` },
      error: 'Update failed',
    },
    { sound: true }
  );
}
</script>

# Calendar, Date Picker & Enterprise Table v2 (CRM + Grouped)

Phase M3 adds zero-dependency local ISO `'YYYY-MM-DD'` date primitives (`<mi-calendar>`, `<mi-date-picker>`) and modularizes `<mi-table>` into a full **CRM & Issue Tracker Data Grid** with avatar stacks, currency formatting, 5-bar probability meters, priority signal bars, collapsible group sections, clickable footer aggregations, and Top-Layer fixed floating row action menus.

## Calendar & Date Picker Playground

Try keyboard navigation (`Arrow` keys, `PageUp`/`PageDown`, `Home`/`End`) on the dual-month `<mi-calendar>` (automatically collapses to 1 month at `<= 640px` viewport width) or pick quick ranges in `<mi-date-picker>`.

<MiDemoCard title="Single & Dual-Month Calendar + Date Picker with Quick Presets" show-controls>
<div style="display: grid; gap: 18px; width: 100%;">
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 14px;">
    <mi-date-picker
      label="Target Launch Date"
      :value="singleDate"
      show-presets
      clearable
      @mi-change="(e: CustomEvent<{ value: string }>) => (singleDate = e.detail.value)"
    />
    <mi-date-picker
      label="CRM Close Date Range"
      mode="range"
      :months="2"
      :range-start="rangeStart"
      :range-end="rangeEnd"
      show-presets
      clearable
      @mi-change="(e: CustomEvent<{ rangeStart: string; rangeEnd: string }>) => { rangeStart = e.detail.rangeStart; rangeEnd = e.detail.rangeEnd; }"
    />
  </div>
  <div style="display: flex; justify-content: center; width: 100%; max-width: 100%; overflow-x: auto; min-width: 0;">
    <mi-calendar
      mode="range"
      :months="2"
      :range-start="rangeStart"
      :range-end="rangeEnd"
      @mi-range-change="(e: CustomEvent<{ start: string; end: string }>) => { rangeStart = e.detail.start; rangeEnd = e.detail.end; }"
    />
  </div>
</div>
</MiDemoCard>

## Composed CRM & Grouped Issue Tracker — "Mimas Inside Mimas"

Switch tabs below to explore **CRM Pipeline** (click the `Sum` / `Avg` footer cells to cycle aggregations, or click `⋯` → **Edit in Drawer** to open `<mi-drawer>` with a nested `<mi-date-picker>` — pressing `Escape` closes ONLY the Date Picker!) and **Grouped Sprint Issues** (collapsible status groups, priority signal bars, and overlapping avatar stacks).

<MiDemoCard title="CRM Pipeline + Grouped Issues (Tabs + DatePicker Filter + Table v2 + Drawer)">
<div style="display: grid; gap: 14px; width: 100%; min-width: 0;">
  <div style="display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 12px; min-width: 0;">
    <mi-date-picker
      style="width: 100%; max-width: 310px;"
      label="Filter Deals by Close Window"
      mode="range"
      :range-start="rangeStart"
      :range-end="rangeEnd"
      show-presets
      clearable
      @mi-change="(e: CustomEvent<{ rangeStart: string; rangeEnd: string }>) => { rangeStart = e.detail.rangeStart; rangeEnd = e.detail.rangeEnd; }"
    />
    <mi-badge variant="primary">{{ filteredDeals.length }} deals in range</mi-badge>
  </div>
  <mi-tabs style="min-width: 0; max-width: 100%;" variant="pill" :tabs.prop="trackerTabs" :value="activeTab" @mi-change="(e: CustomEvent<{ value: string }>) => (activeTab = e.detail.value)">
    <div slot="panel-crm" style="min-width: 0; max-width: 100%;">
      <mi-table
        :columns.prop="crmColumns"
        :rows.prop="filteredDeals"
        :rowActions.prop="crmActions"
        show-summary
        selectable
        column-toggle
        exportable
        :paginated.prop="false"
        search-placeholder="Search deals, owners, stages..."
        @mi-row-action="onCrmAction"
      />
    </div>
    <div slot="panel-grouped" style="min-width: 0; max-width: 100%;">
      <mi-table
        :columns.prop="issueColumns"
        :rows.prop="issueRows"
        group-by="status"
        :groupMeta.prop="issueGroupMeta"
        :rowActions.prop="crmActions"
        show-summary
        :paginated.prop="false"
        search-placeholder="Search sprint issues or assignees..."
        @mi-row-action="onCrmAction"
      />
    </div>
  </mi-tabs>
  <mi-drawer
    :open.prop="drawerOpen"
    side="right"
    title="Edit CRM Deal"
    description="Nested <mi-date-picker> inside <mi-drawer> — press Escape to verify topmost-only dismissal."
    @mi-close="drawerOpen = false"
  >
    <div style="display: grid; gap: 14px;">
      <mi-input label="Account Name" :value="editingDealName" @mi-input="(e: CustomEvent<{ value: string }>) => (editingDealName = e.detail.value)" />
      <mi-date-picker
        label="Expected Close Date"
        :value="editingCloseDate"
        show-presets
        @mi-change="(e: CustomEvent<{ value: string }>) => (editingCloseDate = e.detail.value)"
      />
    </div>
    <div slot="footer" style="display: flex; justify-content: flex-end; gap: 8px;">
      <mi-button size="sm" variant="cancel" @mi-click="drawerOpen = false">Cancel</mi-button>
      <mi-button size="sm" variant="primary" @mi-click="saveDealEdit">Save Changes</mi-button>
    </div>
  </mi-drawer>
</div>
</MiDemoCard>

## Try It Practically

<MiCodeShowcase :snippets="SNIPPETS.calendarCrmTable" />
