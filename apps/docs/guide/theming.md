<script setup lang="ts">
import { ref } from 'vue';
import { getMimasTheme, type MimasPresetId } from '@mimas-ui/core';

const activePreset = ref<MimasPresetId>('mimas');
const presets: Array<{ id: MimasPresetId; label: string }> = [
  { id: 'mimas', label: 'Mimas (Orbital Violet)' },
  { id: 'modern-blue', label: 'Modern Blue' },
  { id: 'orbital-cyan', label: 'Orbital Cyan' },
  { id: 'warm-earth', label: 'Warm Earth' },
  { id: 'plum-mint', label: 'Plum Mint' },
];

function applyPreset(id: MimasPresetId): void {
  activePreset.value = id;
  if (typeof window !== 'undefined') {
    getMimasTheme().setPreset(id);
  }
}
</script>

# Orbital-Ice Theming & Zero-Override CSS

Mimas UI is designed around **two equal use cases**:

1. **Out-of-the-box Orbital-Ice elegance:** Import `@mimas-ui/tokens/default.css` and get our WCAG 2.2 AA audited Glacial Light + Abyssal Orbit Dark theme plus 4 extra presets.
2. **Adopt your existing project's style:** Map 5 CSS custom properties (`--mi-primary`, `--mi-surface`, `--mi-background`, `--mi-text`, `--mi-border`) and every Mimas component transforms immediately — **zero `!important` hacks**.

## Live Theme Preset Switcher

Click any preset below (and toggle Light/Dark in the navbar!) to see `<mi-button>` update live:

<MiDemoCard title="Theme Presets">
  <mi-button
    v-for="p in presets"
    :key="p.id"
    :variant="activePreset === p.id ? 'primary' : 'secondary'"
    size="sm"
    sound
    @mi-click="applyPreset(p.id)"
  >
    {{ p.label }}
  </mi-button>
</MiDemoCard>

## Mapping to Your App's Existing Tokens

```css
/* Example: Adopting Mimas UI inside PrepAI or any custom SCSS app */
:root {
  --mi-primary: var(--primary);
  --mi-primary-fg: #FFFFFF;
  --mi-surface: var(--surface);
  --mi-background: var(--background);
  --mi-text: var(--text-primary);
  --mi-border: var(--border);
}

/* Dark mode overrides anchor safely on :root.dark / html.dark (even if your app also puts .dark on <body>) */
html.dark {
  --mi-primary: #10B981;
  --mi-primary-fg: #0F172A; /* High-contrast dark ink on bright dark-mode primaries */
}
```

## Runtime Theme Controller (`@mimas-ui/core`)

```ts
import { getMimasTheme } from '@mimas-ui/core';

const theme = getMimasTheme();
theme.setPreset('orbital-cyan');
theme.toggleMode(); // 'light' <-> 'dark'
theme.applyTokens({ primary: '#0EA5E9', radius_md: '12px' });
```
