<script setup lang="ts">
import { ref } from 'vue';
import { SNIPPETS } from '../.vitepress/theme/snippets';

const isLoading = ref<boolean>(false);
const clickCount = ref<number>(0);

function triggerLoading(): void {
  isLoading.value = true;
  setTimeout(() => {
    isLoading.value = false;
  }, 1400);
}

function onCount(): void {
  clickCount.value += 1;
}
</script>

# Button (`<mi-button>`)

Accessible, animated button primitive with WCAG 2.2 AA contrast tokens, zero-layout-shift loading state, optional Web Audio tactile sound, and CSS Shadow Parts for clean host styling.

## Interactive Live Workbench

Edit the label, props, and live CSS variables below — the preview and code update in real time:

<MiButtonPlayground />

## All Variants

<MiDemoCard title="Button Variants" show-controls show-sound>
<mi-button variant="primary" sound @mi-click="onCount">Primary</mi-button>
<mi-button variant="secondary" sound @mi-click="onCount">Secondary</mi-button>
<mi-button variant="outline" sound @mi-click="onCount">Outline</mi-button>
<mi-button variant="soft" sound @mi-click="onCount">Soft</mi-button>
<mi-button variant="ghost" sound @mi-click="onCount">Ghost</mi-button>
<mi-button variant="cancel" sound @mi-click="onCount">Cancel</mi-button>
<mi-button variant="danger" sound @mi-click="onCount">Danger</mi-button>
</MiDemoCard>

*Live click counter from `mi-click`: **{{ clickCount }}***

## Sizes, Pill, Loading & Opt-In Tactile Sound

<MiDemoCard title="Sizes & Interactive States" show-sound>
<mi-button size="sm">Small (32px)</mi-button>
<mi-button size="md">Medium (40px)</mi-button>
<mi-button size="lg">Large (48px)</mi-button>
<mi-button pill variant="soft">Pill Shape</mi-button>
<mi-button :loading="isLoading" @mi-click="triggerLoading">{{ isLoading ? 'Saving...' : 'Test Loading' }}</mi-button>
<mi-button disabled>Disabled</mi-button>
<mi-button variant="outline" sound>Click with Sound 🔊</mi-button>
</MiDemoCard>

## Zero-Override Host Styling (No `!important`)

Style any `<mi-button>` with your own class using `::part(base)` or component CSS tokens:

<MiDemoCard title="Host CSS Override Proof">
<mi-button class="mi-custom-emerald">Custom Emerald Host Style</mi-button>
</MiDemoCard>

```css
.mi-custom-emerald::part(base) {
  background: #059669;
  border-radius: 999px;
}
```

## Complete Copy-Paste Usage (Angular · React · Vue)

<MiCodeShowcase component-name="Button (<mi-button>)" :snippets="SNIPPETS.button" />

## API Reference

| Name | Type | Default | Description |
|---|---|---|---|
| `variant` | `'primary' \| 'secondary' \| 'outline' \| 'soft' \| 'ghost' \| 'danger'` | `'primary'` | Visual style variant |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Button height (`32px` / `40px` / `48px`) |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Native button `type` |
| `loading` | `boolean` | `false` | Displays orbital spinner while preserving width |
| `disabled` | `boolean` | `false` | Disables click & keyboard interaction |
| `pill` | `boolean` | `false` | Applies full rounded pill border radius |
| `full-width` / `fullWidth` | `boolean` | `false` | Stretches button to `100%` container width |
| `sound` | `boolean` | `false` | Optional Web Audio click chime (opt-in, respects `prefers-reduced-motion`) |
| Event | `mi-click` *(Angular: `(miClick)`, React: `onClick`)* | — | Emitted on click when enabled |
| CSS Parts | `base`, `label`, `spinner` | — | Direct styling via `::part(base)` |
| CSS Variables | `--mi-btn-bg`, `--mi-btn-bg-hover`, `--mi-btn-color`, `--mi-btn-radius`, `--mi-btn-height` | — | Per-instance token overrides |
