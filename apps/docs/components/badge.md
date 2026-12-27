<script setup lang="ts">
import { ref } from 'vue';
import { SNIPPETS } from '../.vitepress/theme/snippets';

const tags = ref<string[]>(['Angular 19', 'React 19', 'Lit Web Components', 'Zero !important']);

function removeTag(tag: string): void {
  tags.value = tags.value.filter((t) => t !== tag);
}
</script>

# Badge (`<mi-badge>`)

WCAG 2.2 AA contrast-verified status badges with `soft`, `solid`, and `outline` appearances, live animated `pulse` indicator dots, and dismissible chips.

## Live Playground

<MiDemoCard title="Status Variants, Pulse Dots & Dismissible Chips" show-controls>
<div style="display: flex; flex-direction: column; gap: 14px; width: 100%;">
  <div style="display: flex; flex-wrap: wrap; gap: 8px;">
    <mi-badge variant="primary">Primary</mi-badge>
    <mi-badge variant="success" pulse>Live Online</mi-badge>
    <mi-badge variant="warning" dot>Beta</mi-badge>
    <mi-badge variant="danger">Error</mi-badge>
    <mi-badge variant="info">Info</mi-badge>
    <mi-badge variant="neutral">Neutral</mi-badge>
  </div>
  <div style="display: flex; flex-wrap: wrap; gap: 8px;">
    <mi-badge appearance="solid" variant="primary">Solid Primary</mi-badge>
    <mi-badge appearance="solid" variant="success">Solid Success</mi-badge>
    <mi-badge appearance="outline" variant="primary">Outline Primary</mi-badge>
    <mi-badge appearance="outline" variant="info">Outline Info</mi-badge>
  </div>
  <div style="display: flex; flex-wrap: wrap; gap: 8px;">
    <mi-badge
      v-for="tag in tags"
      :key="tag"
      variant="primary"
      dismissible
      @mi-dismiss="removeTag(tag)"
    >
      {{ tag }}
    </mi-badge>
  </div>
</div>
</MiDemoCard>

## Complete Copy-Paste Usage (Angular · React · Vue)

<MiCodeShowcase component-name="Badge (<mi-badge>)" :snippets="SNIPPETS.badge" />

## API Reference

| Prop / Event | Type | Default | Description |
|---|---|---|---|
| `variant` | `'primary' \| 'success' \| 'warning' \| 'danger' \| 'info' \| 'neutral'` | `'primary'` | Semantic color palette |
| `appearance` | `'soft' \| 'solid' \| 'outline'` | `'soft'` | Visual fill style |
| `size` | `'sm' \| 'md'` | `'md'` | Badge height |
| `dot` / `pulse` | `boolean` | `false` | Static status dot or live animated pulse |
| `dismissible` | `boolean` | `false` | Adds `×` dismiss button firing `mi-dismiss` |
| CSS Part | `base` | — | Override cleanly with `mi-badge::part(base)` |
