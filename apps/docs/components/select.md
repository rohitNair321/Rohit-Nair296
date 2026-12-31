<script setup lang="ts">
import { ref } from 'vue';
import type { MiSelectOption } from '@mimas-ui/elements';
import { SNIPPETS } from '../.vitepress/theme/snippets';

const selectedResume = ref<string>('res-2');
const selectedRole = ref<string>('fs');
const selectedSkills = ref<string[]>(['ts', 'angular', 'react', 'vue']);
const code = SNIPPETS.select;

const resumeOptions: MiSelectOption[] = [
  { value: 'res-1', label: 'Fullstack_Engineer_2026.pdf', description: 'Angular 19 · .NET 8 · PostgreSQL · Azure', badge: '14 skills' },
  { value: 'res-2', label: 'Frontend_Architect_CV.pdf', description: 'Lit Web Components · React 19 · Design Systems', badge: '11 skills' },
  { value: 'res-3', label: 'Backend_Systems_Resume.pdf', description: 'Node.js · TypeScript · Redis · Docker', badge: '9 skills' },
  { value: 'res-4', label: 'Legacy_Draft_2023.pdf', description: 'Archived resume version', badge: 'Archived', disabled: true },
];

const roleOptions: MiSelectOption[] = [
  { value: 'fe', label: 'Senior Frontend Engineer', badge: 'Hot' },
  { value: 'fs', label: 'Full-Stack Architect' },
  { value: 'be', label: 'Backend Distributed Systems' },
  { value: 'ai', label: 'AI Product Engineer', badge: 'New' },
];

const skillOptions: MiSelectOption[] = [
  { value: 'ts', label: 'TypeScript', badge: 'Core' },
  { value: 'angular', label: 'Angular 19', badge: 'CVA' },
  { value: 'react', label: 'React 19', badge: 'Hooks' },
  { value: 'vue', label: 'Vue 3', badge: 'v-model' },
  { value: 'echarts', label: 'Apache ECharts', badge: 'Viz' },
  { value: 'playwright', label: 'Playwright + axe', badge: 'QA' },
];
</script>

# Select & Multi-Select Combobox (`<mi-select>`)

- **Rich 2-line rows + badges:** Pass `description` and `badge` inside each `MiSelectOption`.
- **Multi-Select Combobox (`multiple`):** Inline removable chips, `select-all` toggle, `max-tag-count` (`+N more` collapse), and live search filtering — fully WCAG 2.2 AA accessible.
- **Async & Creatable (`creatable`, `loading`):** Supports remote search via `mi-search`, loading states, and inline option creation via `mi-create` (keyboard `ArrowDown`/`Enter` + click) — see the live demo in [SaaS & AI Blocks (M6)](/components/saas-ai-blocks).
- **Nested-Overlay Safe:** Uses Mimas UI's shared `overlay-stack` so `Escape` inside `<mi-drawer>` or `<mi-dialog>` closes only the dropdown.

## Live Playground — Single & Rich Select

<MiDemoCard title="Searchable Rich Select & Standard Select" show-controls>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px; width: 100%; align-items: start;">
  <mi-select
    label="Saved Resume (Searchable + 2-Line Rows + Badges)"
    placeholder="Pick a saved resume..."
    searchable
    clearable
    :options.prop="resumeOptions"
    :value="selectedResume"
    @mi-change="(e: CustomEvent<{ value: string }>) => (selectedResume = e.detail.value)"
  />
  <mi-select
    label="Target Role"
    placeholder="Select target role..."
    hint="Press Enter or ArrowDown to navigate by keyboard"
    :options.prop="roleOptions"
    :value="selectedRole"
    @mi-change="(e: CustomEvent<{ value: string }>) => (selectedRole = e.detail.value)"
  />
</div>
</MiDemoCard>

## Live Playground — Multi-Select Combobox (`multiple`)

<MiDemoCard title="Multi-Select with Removable Chips, Select All & +N More">
<div style="display: grid; gap: 12px; width: 100%; max-width: 460px;">
  <mi-select
    label="Stack Skills"
    placeholder="Choose one or more skills..."
    multiple
    searchable
    clearable
    select-all
    :max-tag-count="3"
    :options.prop="skillOptions"
    :values.prop="selectedSkills"
    @mi-values-change="(e: CustomEvent<{ values: string[] }>) => (selectedSkills = e.detail.values)"
  />
  <div style="display: flex; flex-wrap: wrap; gap: 6px; align-items: center;">
    <mi-badge variant="primary">{{ selectedSkills.length }} selected</mi-badge>
    <mi-badge v-for="s in selectedSkills" :key="s" variant="neutral">{{ s }}</mi-badge>
  </div>
</div>
</MiDemoCard>

## Try It Practically

<MiCodeShowcase :snippets="code" />

> **Angular Signals & Two-Way Binding Tip:** In `@mimas-ui/angular`, `<mi-select>` supports `formControlName` / `[(ngModel)]` via `ControlValueAccessor`, `(miChange)` for full event details, **and** shorthand `(valueChange)="role.set($event)"` / `[(value)]="role"` (plus `(valuesChange)` / `[(values)]` when `multiple` is enabled).
