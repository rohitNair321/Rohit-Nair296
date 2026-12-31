<script setup lang="ts">
import { ref } from 'vue';
import type { MiTabItem } from '@mimas-ui/elements';
import { SNIPPETS } from '../.vitepress/theme/snippets';

const activePill = ref<string>('overview');
const activeLine = ref<string>('angular');
const code = SNIPPETS.tabs;

const productTabs: MiTabItem[] = [
  { id: 'overview', label: 'Overview', content: 'Kobra-inspired sliding pill indicator synced dynamically via ResizeObserver — zero jerky jumps even when resizing.' },
  { id: 'tokens', label: 'Tokens', badge: 'WCAG AA', content: 'All colors inherit --mi-primary, --mi-surface, and --mi-border automatically across Light and Dark themes.' },
  { id: 'a11y', label: 'Accessibility', content: 'Use ArrowLeft, ArrowRight, Home, and End keys to move across tabs with full WAI-ARIA role="tablist" semantics.' },
  { id: 'pro', label: 'AI Blocks', badge: 'Sprint 3', disabled: true },
];

const frameworkTabs: MiTabItem[] = [
  { id: 'angular', label: 'Angular 19', badge: 'Ivy', content: 'Standalone MiTabs component with zero CUSTOM_ELEMENTS_SCHEMA required.' },
  { id: 'react', label: 'React 19', content: 'Typed forwardRef MiTabs wrapper with onChange(value, tab).' },
  { id: 'vue', label: 'Vue 3', content: 'Native <mi-tabs> Custom Element with @mi-change binding.' },
];
</script>

# Tabs (`<mi-tabs>`)

Kobra-inspired animated tabs featuring a spring-eased **sliding active indicator** (`pill` and `underline` variants), `ResizeObserver` alignment, full keyboard arrow navigation, and named panel slots (`slot="panel-<id>"`).

## Live Playground

<MiDemoCard title="Animated Pill & Underline Tabs" show-controls>
<div style="display: flex; flex-direction: column; gap: 28px; width: 100%;">
  <mi-tabs
    variant="pill"
    :tabs="productTabs"
    :value="activePill"
    @mi-change="(e: CustomEvent<{ value: string }>) => (activePill = e.detail.value)"
  />
  <mi-tabs
    variant="underline"
    :tabs="frameworkTabs"
    :value="activeLine"
    @mi-change="(e: CustomEvent<{ value: string }>) => (activeLine = e.detail.value)"
  />
</div>
</MiDemoCard>

## Complete Copy-Paste Code (Logic + Template + CSS)

<MiCodeShowcase
  :angular-html="code.angularHtml"
  :angular-ts="code.angularTs"
  :angular-css="code.angularCss"
  :react-tsx="code.reactTsx"
  :react-css="code.reactCss"
  :vue-sfc="code.vueSfc"
/>

## API Reference

| Prop / Event / Slot | Type | Default | Description |
|---|---|---|---|
| `tabs` | `MiTabItem[]` | `[]` | Array of `{ id, label, badge?, disabled?, content? }` tab descriptors |
| `value` | `string` | `''` | Active tab `id` (supports Angular `[(value)]` two-way binding) |
| `variant` | `'pill' \| 'underline'` | `'pill'` | Animated indicator style |
| `bar-only` (`barOnly`) | `boolean` | `false` | Hides the `tabpanel` container completely for header-switcher tabs. Empty panels with no `content` or slotted nodes also auto-collapse with `0px` margin. |
| `sound` | `boolean` | `false` | Enables optional subtle Web Audio switch feedback |
| `mi-change` / `(valueChange)` | `CustomEvent<{ value, tab }>` / `string` | — | Emitted when the active tab changes (`(valueChange)` emits plain `string` in Angular) |
| `slot="panel-<id>"` | named slot | — | Rich HTML or Mimas components rendered inside the active tab's panel |
