<script setup lang="ts">
import { ref } from 'vue';
import { SNIPPETS } from '../.vitepress/theme/snippets';

const email = ref<string>('developer@mimasui.dev');
const password = ref<string>('orbit-2026');
const invalidEmail = ref<string>('not-an-email');
</script>

# Input (`<mi-input>`)

Accessible text field supporting `text`, `email`, `password` (built-in reveal toggle), `search`, `number`, clearable `×`, validation states, and full **Angular `ControlValueAccessor`** (`[(ngModel)]` & `formControlName`) + **React** parity.

## Live Playground

<MiDemoCard title="Input Variants & States" show-controls>
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; width: 100%;">
    <mi-input
      label="Email address"
      type="email"
      placeholder="developer@example.com"
      hint="Used for release notifications"
      clearable
      required
      :value="email"
      @mi-input="(e: CustomEvent<{ value: string }>) => (email = e.detail.value)"
    />
    <mi-input
      label="Password"
      type="password"
      placeholder="Enter password"
      :value="password"
      @mi-input="(e: CustomEvent<{ value: string }>) => (password = e.detail.value)"
    />
    <mi-input
      label="Validation error"
      type="email"
      :value="invalidEmail"
      error="Please enter a valid email address."
      @mi-input="(e: CustomEvent<{ value: string }>) => (invalidEmail = e.detail.value)"
    />
    <mi-input
      label="Disabled input"
      value="Locked in orbit"
      disabled
    />
  </div>
</MiDemoCard>

*Live email value: `{{ email }}`*

## Complete Copy-Paste Usage (Angular · React · Vue)

<MiCodeShowcase component-name="Input (<mi-input>)" :snippets="SNIPPETS.input" />

## API Reference

| Prop / Attr | Type | Default | Description |
|---|---|---|---|
| `value` | `string` | `''` | Current field value |
| `type` | `'text' \| 'email' \| 'password' \| 'number' \| 'search' \| 'tel' \| 'url'` | `'text'` | Native input type (`password` adds show/hide eye button) |
| `label` / `placeholder` | `string` | `''` | Field label & placeholder |
| `hint` / `error` | `string` | `''` | Helper text or validation error (`role="alert"`) |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Control height (`32px` / `40px` / `48px`) |
| `clearable` | `boolean` | `false` | Shows `×` clear button when non-empty |
| `disabled` / `readonly` / `required` | `boolean` | `false` | Standard form states |
| Events | `mi-input`, `mi-change`, `mi-clear`, `mi-blur` | — | Composed events (`detail: { value }`) |
| CSS Parts | `base`, `input`, `label`, `hint`, `error` | — | Zero-override styling with `::part(...)` |
