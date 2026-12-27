<script setup lang="ts">
import { ref } from 'vue';
import { SNIPPETS } from '../.vitepress/theme/snippets';

const bio = ref<string>('Building cross-framework design systems in orbit with Mimas UI.');
</script>

# Textarea (`<mi-textarea>`)

Multi-line text input with optional **auto-resize**, live **character counter**, validation feedback, and full Angular `ControlValueAccessor` + React support.

## Live Playground

<MiDemoCard title="Auto-Resize & Character Counter" show-controls>
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px; width: 100%;">
    <mi-textarea
      label="Project summary (Auto-Resize)"
      placeholder="Describe your interface..."
      hint="Grows automatically as you type"
      auto-resize
      :max-length="200"
      :value="bio"
      @mi-input="(e: CustomEvent<{ value: string }>) => (bio = e.detail.value)"
    />
    <mi-textarea
      label="Error state"
      value="Too short"
      error="Please write at least 20 characters."
      :rows="3"
    />
  </div>
</MiDemoCard>

## Complete Copy-Paste Usage (Angular · React · Vue)

<MiCodeShowcase component-name="Textarea (<mi-textarea>)" :snippets="SNIPPETS.textarea" />

## API Reference

| Prop / Attr | Type | Default | Description |
|---|---|---|---|
| `value` | `string` | `''` | Textarea value |
| `label` / `placeholder` / `hint` / `error` | `string` | `''` | Field metadata & validation |
| `rows` | `number` | `3` | Initial visible rows |
| `max-length` / `maxLength` | `number` | `undefined` | Enables live `count / max` counter |
| `auto-resize` / `autoResize` | `boolean` | `false` | Auto-expands height on input |
| `resize` | `'vertical' \| 'none' \| 'both'` | `'vertical'` | CSS resize mode when `autoResize` is false |
| Events | `mi-input`, `mi-change`, `mi-blur` | — | Composed events (`detail: { value }`) |
