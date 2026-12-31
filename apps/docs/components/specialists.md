<script setup lang="ts">
import { onMounted, ref } from 'vue';
import {
  miToast,
  type MiKanbanCard,
  type MiKanbanColumn,
  type MiQrCodeElement,
  type MiQrCodeVariant,
  type MiSelectOption,
  type MiSignatureApproveDetail,
} from '@mimas-ui/elements';
import { SNIPPETS } from '../.vitepress/theme/snippets';

// --- 1. QR Code Share Card ---
const qrPresets: MiSelectOption[] = [
  { value: 'https://mimasui.dev/components/specialists', label: 'Mimas UI Docs URL', description: 'Phase M5 Interactive Specialists', badge: 'HTTPS' },
  { value: 'bitcoin:bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh?amount=0.025', label: 'Bitcoin Payment URI', description: 'BIP-21 SegWit address', badge: 'BTC' },
  { value: 'ethereum:0x71C7656EC7ab88b098defB751B7401B5f6d8976F', label: 'Ethereum Wallet', description: 'EIP-681 address', badge: 'ETH' },
  { value: 'WIFI:T:WPA;S:Mimas-Orbit-5G;P:BuildInOrbit2026;;', label: 'Guest Wi-Fi Join', description: 'Instant mobile camera join', badge: 'Wi-Fi' },
];
const qrVariants: MiSelectOption[] = [
  { value: 'rounded', label: 'Rounded (Orbital)' },
  { value: 'dots', label: 'Circular Dots' },
  { value: 'squares', label: 'Classic Squares' },
];
const qrValue = ref('https://mimasui.dev/components/specialists');
const qrVariant = ref<MiQrCodeVariant>('rounded');
const qrShowLogo = ref(true);
const qrRef = ref<MiQrCodeElement | null>(null);

function handleQrPreset(e: CustomEvent<{ value: string }>) {
  if (e.detail?.value) qrValue.value = e.detail.value;
}
function handleQrVariant(e: CustomEvent<{ value: string }>) {
  if (e.detail?.value) qrVariant.value = e.detail.value as MiQrCodeVariant;
}
async function downloadQr(fmt: 'png' | 'svg') {
  await qrRef.value?.download(fmt, 'mimas-orbital-qr');
  miToast.success(`Downloaded ${fmt.toUpperCase()}`, 'High-contrast quiet zone preserved for mobile scanners.');
}

// --- 2. Signature Pad & Contract Signing Dialog ---
const signedPreview = ref('');
const signedMode = ref('');
const contractDialogOpen = ref(false);
const contractSigned = ref(false);

function handleInlineApprove(e: CustomEvent<MiSignatureApproveDetail>) {
  signedPreview.value = e.detail.dataUrl;
  signedMode.value = e.detail.mode === 'type' ? `Typed (${e.detail.typedText})` : 'Hand-drawn vector';
  miToast.success('Signature Captured', `Saved via ${signedMode.value}.`, { sound: true });
}

function handleDialogApprove(e: CustomEvent<MiSignatureApproveDetail>) {
  signedPreview.value = e.detail.dataUrl;
  signedMode.value = e.detail.mode === 'type' ? `Typed (${e.detail.typedText})` : 'Hand-drawn vector';
  contractDialogOpen.value = false;
  contractSigned.value = true;
  void miToast.promise(
    new Promise((resolve) => setTimeout(resolve, 650)),
    {
      loading: 'Sealing signed MSA PDF...',
      success: 'Contract executed & archived in Orbit!',
      error: 'Signing failed',
    }
  );
}

// --- 3. Live Sprint Kanban Board + Drawer Inspector ---
const kanbanCols = ref<MiKanbanColumn[]>([
  { id: 'backlog', title: 'Backlog', accent: '#64748B' },
  { id: 'progress', title: 'In Progress', accent: '#7C3AED', limit: 2 },
  { id: 'review', title: 'In Review', accent: '#0EA5E9' },
  { id: 'done', title: 'Shipped', accent: '#10B981' },
]);

const kanbanCards = ref<MiKanbanCard[]>([
  {
    id: 'k1',
    columnId: 'backlog',
    title: 'Add ISO 18004 QR decoder suite',
    description: 'Verify PNG + SVG scan round-trip across L/M/Q/H error correction.',
    priority: 'medium',
    tags: [{ label: 'QR Code', tone: 'primary' }, { label: 'QA', tone: 'info' }],
    dueDate: '2026-12-28',
    assignee: { name: 'Rohit Nair', initials: 'RN' },
    commentsCount: 2,
  },
  {
    id: 'k2',
    columnId: 'progress',
    title: 'Ship HiDPI Signature Pad CVA',
    description: 'Wire Angular ControlValueAccessor and Vue v-model with Bezier SVG export.',
    priority: 'high',
    coverColor: 'linear-gradient(90deg, #7C3AED, #38BDF8)',
    tags: [{ label: 'Forms', tone: 'primary' }, { label: 'A11y', tone: 'success' }],
    dueDate: '2026-12-25',
    assignee: { name: 'Ananya Rao', initials: 'AR' },
    commentsCount: 4,
    attachmentsCount: 1,
  },
  {
    id: 'k3',
    columnId: 'progress',
    title: 'Audit mobile 375px zero-overflow',
    description: 'Ensure Kanban tabs switch cleanly on narrow phone viewports.',
    priority: 'urgent',
    tags: [{ label: 'Mobile', tone: 'danger' }],
    dueDate: '2026-12-24',
    assignee: { name: 'Dev Patel', initials: 'DP' },
    commentsCount: 1,
  },
  {
    id: 'k4',
    columnId: 'review',
    title: 'Publish Phase M4 AI Studio docs',
    description: 'Compose TaskList, QuestionCard, Conversation, Composer, and Editor.',
    priority: 'low',
    tags: [{ label: 'Docs', tone: 'info' }],
    dueDate: '2026-12-24',
    assignee: { name: 'Rohit Nair', initials: 'RN' },
  },
  {
    id: 'k5',
    columnId: 'done',
    title: 'Modularize CRM & Grouped Table v2',
    description: 'Zero-OOM tsc declarations and 0 axe-core WCAG 2.2 AA violations.',
    priority: 'high',
    tags: [{ label: 'Grid', tone: 'success' }],
    dueDate: '2026-12-23',
    assignee: { name: 'Maya Lin', initials: 'ML' },
    commentsCount: 6,
  },
]);

const drawerOpen = ref(false);
const editCardId = ref('');
const editTitle = ref('');
const editPriority = ref<'low' | 'medium' | 'high' | 'urgent'>('medium');
const editDueDate = ref('2026-12-26');
const editTags = ref<string[]>([]);

const priorityOptions: MiSelectOption[] = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
  { value: 'urgent', label: 'Urgent' },
];

function handleKanbanMove(e: CustomEvent<{ card: MiKanbanCard; toColumnId: string; cards: MiKanbanCard[] }>) {
  kanbanCards.value = e.detail.cards;
  const target = kanbanCols.value.find((c) => c.id === e.detail.toColumnId)?.title ?? e.detail.toColumnId;
  miToast.info('Card Moved', `"${e.detail.card.title}" → ${target}`);
}

function handleKanbanClick(e: CustomEvent<{ card: MiKanbanCard }>) {
  const c = e.detail.card;
  editCardId.value = c.id;
  editTitle.value = c.title;
  editPriority.value = c.priority ?? 'medium';
  editDueDate.value = c.dueDate ?? '2026-12-26';
  editTags.value = (c.tags ?? []).map((t) => t.label);
  drawerOpen.value = true;
}

function handleKanbanAdd(e: CustomEvent<{ columnId: string }>) {
  const id = `k-${Date.now()}`;
  const created: MiKanbanCard = {
    id,
    columnId: e.detail.columnId,
    title: 'New Orbital Task',
    description: 'Click this card to edit priority, due date, and tags in the Drawer.',
    priority: 'medium',
    tags: [{ label: 'New', tone: 'primary' }],
    dueDate: '2026-12-30',
    assignee: { name: 'Rohit Nair', initials: 'RN' },
  };
  kanbanCards.value = [...kanbanCards.value, created];
  miToast.success('Card Created', 'Click the card to inspect it in <mi-drawer>.');
}

function saveCardEdits() {
  kanbanCards.value = kanbanCards.value.map((c) =>
    c.id === editCardId.value
      ? {
          ...c,
          title: editTitle.value.trim() || c.title,
          priority: editPriority.value,
          dueDate: editDueDate.value,
          tags: editTags.value.map((label) => ({ label, tone: 'primary' as const })),
        }
      : c
  );
  drawerOpen.value = false;
  miToast.success('Card Updated', 'Synced live across Kanban board & Drawer.');
}

onMounted(async () => {
  const els = await import('@mimas-ui/elements');
  els.registerMimasElements();
});
</script>

# Interactive Specialists (Phase M5)

Zero-dependency interactive specialist components engineered for **Angular 19**, **React 18/19**, **Vue 3**, and **Vanilla HTML**:

- **`<mi-qr-code>`** — ISO/IEC 18004 vector QR encoder (Versions 1–40), rounded-dot orbital styling, automatic `>= Q` error-correction boost when a logo is embedded, guaranteed high-contrast light quiet zone in Dark Mode, and PNG/SVG export.
- **`<mi-signature-pad>`** — Retina DPR-scaled vector-stroke canvas with `touch-action: none`, smooth Bézier SVG/PNG export, ink color swatches, `Ctrl+Z` undo, and an accessible **"Type signature"** mode.
- **`<mi-kanban>`** — Multi-column sprint board with desktop Drag-and-Drop, `Alt+Arrow` keyboard movement + `aria-live` announcements, accessible Tap-to-Move floating menu, WIP limits, and automatic mobile column tabs (`@container <= 560px`).

---

## 1. QR Code Share & Payment Card

Composed with **`<mi-select>`**, **`<mi-input>`**, **`<mi-switch>`**, **`<mi-qr-code>`**, **`<mi-button>`**, and **`miToast`**.

<MiDemoCard title="Live QR Share Card (ISO/IEC 18004 Vector Engine)">
  <div class="m5-qr-grid">
    <div class="m5-qr-controls">
      <mi-select
        label="Quick Payload Preset"
        :options.prop="qrPresets"
        :value="qrValue"
        @mi-change="handleQrPreset"
      ></mi-select>
      <mi-input
        label="Custom Payload / URL"
        :value="qrValue"
        clearable
        @mi-input="(e: CustomEvent<{ value: string }>) => (qrValue = e.detail.value)"
      ></mi-input>
      <mi-select
        label="Module Style"
        :options.prop="qrVariants"
        :value="qrVariant"
        @mi-change="handleQrVariant"
      ></mi-select>
      <mi-switch
        label="Embed Center Orbital Mark (auto EC ≥ Q)"
        :checked="qrShowLogo"
        @mi-change="(e: CustomEvent<{ checked: boolean }>) => (qrShowLogo = e.detail.checked)"
      ></mi-switch>
      <div class="m5-btn-row">
        <mi-button variant="primary" size="sm" @mi-click="downloadQr('png')">Download PNG</mi-button>
        <mi-button variant="secondary" size="sm" @mi-click="downloadQr('svg')">Download SVG</mi-button>
      </div>
    </div>
    <div class="m5-qr-stage">
      <mi-qr-code
        ref="qrRef"
        :value="qrValue"
        :variant="qrVariant"
        :size="216"
        fg-color="#0F172A"
        bg-color="#FFFFFF"
        caption="Scannable in Light & Dark mode · ISO 18004"
      >
        <img v-if="qrShowLogo" slot="logo" src="/mimas-mark.svg" alt="" style="width:100%;height:100%;display:block;" />
      </mi-qr-code>
    </div>
  </div>
</MiDemoCard>

---

## 2. Signature Pad & Contract Signing Flow

Draw with mouse, finger, or stylus (`touch-action: none`) — or switch to **Type** mode for keyboard-only accessibility. Also try opening the composed **`<mi-dialog>`** contract flow!

<MiDemoCard title="Vector Signature Pad + Modal Contract Flow">
  <div class="m5-stack">
    <mi-signature-pad
      label="Authorized Signatory"
      placeholder="Sign above the line"
      :height="170"
      approve-label="Capture Signature"
      @mi-approve="handleInlineApprove"
    ></mi-signature-pad>
    <div class="m5-sig-bar">
      <mi-button variant="secondary" size="sm" @mi-click="contractDialogOpen = true">
        Open Contract Signing Dialog
      </mi-button>
      <mi-badge v-if="contractSigned" variant="success">MSA Executed</mi-badge>
      <mi-badge v-else-if="signedPreview" variant="info">{{ signedMode }}</mi-badge>
    </div>
    <div v-if="signedPreview" class="m5-sig-preview">
      <span class="m5-sig-preview-label">Captured PNG Output ({{ signedMode }})</span>
      <img :src="signedPreview" alt="Captured signature preview" class="m5-sig-img" />
    </div>
  </div>
  <mi-dialog
    :open="contractDialogOpen"
    title="Sign Master Services Agreement"
    description="Review and sign below. Pressing Escape closes this modal cleanly."
    size="md"
    @mi-close="contractDialogOpen = false"
  >
    <mi-signature-pad
      label="MSA Signature"
      :height="160"
      approve-label="Sign & Seal Contract"
      @mi-approve="handleDialogApprove"
    ></mi-signature-pad>
  </mi-dialog>
</MiDemoCard>

---

## 3. Live Orbital Sprint Kanban Board

Drag cards between columns on desktop, press **`Alt + Arrow Keys`** on any focused card, or tap **`⋯`** on mobile/touch. **Click any card** to edit its priority, due date (`<mi-date-picker>`), and tags (`<mi-tag-input>`) inside a composed **`<mi-drawer>`**!

<MiDemoCard title="Kanban Board Composed with Drawer, DatePicker & TagInput">
  <mi-kanban
    :columns.prop="kanbanCols"
    :cards.prop="kanbanCards"
    mobile-view="tabs"
    show-add-card
    @mi-card-move="handleKanbanMove"
    @mi-card-click="handleKanbanClick"
    @mi-add-click="handleKanbanAdd"
  ></mi-kanban>
  <mi-drawer
    :open="drawerOpen"
    side="right"
    title="Edit Sprint Card"
    @mi-close="drawerOpen = false"
  >
    <div class="m5-stack">
      <mi-input
        label="Card Title"
        :value="editTitle"
        @mi-input="(e: CustomEvent<{ value: string }>) => (editTitle = e.detail.value)"
      ></mi-input>
      <mi-select
        label="Priority"
        :options.prop="priorityOptions"
        :value="editPriority"
        @mi-change="(e: CustomEvent<{ value: string }>) => (editPriority = e.detail.value as 'low' | 'medium' | 'high' | 'urgent')"
      ></mi-select>
      <mi-date-picker
        label="Due Date"
        :value="editDueDate"
        show-presets
        clearable
        @mi-change="(e: CustomEvent<{ value: string }>) => (editDueDate = e.detail.value)"
      ></mi-date-picker>
      <mi-tag-input
        label="Labels"
        :value.prop="editTags"
        :suggestions.prop="['QR Code', 'Forms', 'A11y', 'Mobile', 'Docs', 'QA']"
        @mi-change="(e: CustomEvent<{ value: string[] }>) => (editTags = e.detail.value)"
      ></mi-tag-input>
    </div>
    <div slot="footer" class="m5-btn-row">
      <mi-button variant="cancel" size="sm" @mi-click="drawerOpen = false">Cancel</mi-button>
      <mi-button variant="primary" size="sm" @mi-click="saveCardEdits">Save Card</mi-button>
    </div>
  </mi-drawer>
</MiDemoCard>

---

## Try It Practically

Copy and paste a complete working example into your **Angular 19**, **React 18/19**, or **Vue 3** project:

<MiCodeShowcase :snippets="SNIPPETS.specialists" />

---

## API Reference

### `<mi-qr-code>`
| Prop / Method | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `''` | UTF-8 text or URL encoded via ISO/IEC 18004 (Versions 1–40) |
| `size` | `number` | `200` | Rendered width/height in px (clamped `96–640`) |
| `variant` | `'squares' \| 'rounded' \| 'dots'` | `'rounded'` | Module geometry style |
| `ecLevel` (`ec-level`) | `'L' \| 'M' \| 'Q' \| 'H'` | `'M'` | Auto-upgraded to `'Q'` when `logoSrc` or `slot="logo"` is present |
| `fgColor` / `bgColor` | `string` | `'#0F172A'` / `'#FFFFFF'` | Foreground and high-contrast quiet-zone colors |
| `logoSrc` (`logo-src`) | `string` | `''` | Sanitized image URL (`https:` or raster `data:image/*`) for center badge |
| `downloadable` | `boolean` | `false` | Renders built-in Download PNG & Download SVG buttons |
| `toSvgString()` / `toDataUrl(scale?)` / `download(fmt?)` | methods | — | Programmatic SVG/PNG export |

### `<mi-signature-pad>`
| Prop / Method | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `''` | PNG data URL synced on change/approve (Angular CVA & Vue `v-model`) |
| `height` | `number` | `180` | Canvas stage height in px (`100–480`) |
| `penColor` / `penWidth` | `string` / `number` | `'#0F172A'` / `2.5` | Active ink color and stroke width |
| `allowTypeMode` (`allow-type-mode`) | `boolean` | `true` | Enables accessible keyboard "Type" signature mode |
| `showSwatches` / `showBaseline` / `showActions` | `boolean` | `true` | Toggles ink swatches, `X ____` baseline, and Undo/Clear/Approve bar |
| `undo()` / `clear()` / `isEmpty()` / `toDataUrl()` / `toSvgString()` | methods | — | Programmatic stroke control & vector/raster export |

### `<mi-kanban>`
| Prop / Event / Method | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `MiKanbanColumn[]` | `[]` | Column definitions (`id`, `title`, optional `accent` & WIP `limit`) |
| `cards` | `MiKanbanCard[]` | `[]` | Card array (`id`, `columnId`, `title`, `priority`, `tags`, `dueDate`, `assignee`, `coverUrl`) |
| `mobileView` (`mobile-view`) | `'tabs' \| 'scroll'` | `'tabs'` | Responsive mobile strategy below `560px` container width |
| `showAddCard` (`show-add-card`) | `boolean` | `true` | Shows `+ Add card` trigger per column |
| `mi-card-move` | `MiKanbanMoveDetail` | — | Fired on DnD, `Alt+Arrow` keyboard move, tap-to-move menu, or `moveCard()` |
| `mi-card-click` / `mi-add-click` | CustomEvent | — | Fired when inspecting a card or clicking `+ Add card` |

<style scoped>
.m5-qr-grid {
  display: grid;
  width: 100%;
  grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr));
  gap: 20px;
  align-items: center;
}
.m5-qr-controls {
  display: grid;
  gap: 12px;
  min-width: 0;
}
.m5-qr-stage {
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 0;
}
.m5-stack {
  display: grid;
  gap: 14px;
  min-width: 0;
}
.m5-btn-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.m5-sig-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
.m5-sig-preview {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 12px;
  border-radius: 10px;
  border: 1px solid var(--mi-border, #e2e8f0);
  background: #ffffff;
  color: #0f172a;
}
.m5-sig-preview-label {
  font-size: 0.75rem;
  font-weight: 600;
  color: #475569;
}
.m5-sig-img {
  max-height: 90px;
  object-fit: contain;
  align-self: flex-start;
}
@media (max-width: 720px) {
  .m5-qr-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
