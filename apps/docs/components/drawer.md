<script setup lang="ts">
import { ref } from 'vue';
import { SNIPPETS } from '../.vitepress/theme/snippets';

const open = ref(false);
const side = ref<'right' | 'left' | 'top' | 'bottom'>('right');
const size = ref<'sm' | 'md' | 'lg' | 'xl'>('md');

function openDrawer(edge: 'right' | 'left' | 'top' | 'bottom') {
  side.value = edge;
  open.value = true;
}
</script>

# Drawer (`<mi-drawer>`)

Accessible slide-over sheet opening from **`right`**, **`left`**, **`top`**, or **`bottom`** with frosted backdrop, focus trap, Escape/backdrop close, and configurable `--mi-z-drawer`.

## Live Playground

<MiDemoCard title="4-Side Slide-Over Drawers" show-controls>
<div style="display:flex;flex-wrap:wrap;gap:10px;width:100%;">
<mi-button variant="primary" @mi-click="openDrawer('right')">Right Drawer</mi-button>
<mi-button variant="secondary" @mi-click="openDrawer('left')">Left Drawer</mi-button>
<mi-button variant="outline" @mi-click="openDrawer('top')">Top Drawer</mi-button>
<mi-button variant="soft" @mi-click="openDrawer('bottom')">Bottom Sheet</mi-button>
</div>
<mi-drawer :open="open" :side="side" :size="size" :title="`Slide-Over (${side})`" description="Focus-trapped drawer with Escape and backdrop close." @mi-close="open = false">
<p style="margin:0 0 12px;">Use drawers for settings panels, filters, shopping carts, or mobile action sheets.</p>
<div style="display:flex;gap:8px;flex-wrap:wrap;">
<mi-button size="sm" :variant="size === 'sm' ? 'primary' : 'secondary'" @mi-click="size = 'sm'">Small</mi-button>
<mi-button size="sm" :variant="size === 'md' ? 'primary' : 'secondary'" @mi-click="size = 'md'">Medium</mi-button>
<mi-button size="sm" :variant="size === 'lg' ? 'primary' : 'secondary'" @mi-click="size = 'lg'">Large</mi-button>
<mi-button size="sm" :variant="size === 'xl' ? 'primary' : 'secondary'" @mi-click="size = 'xl'">XL (880px)</mi-button>
</div>
<div slot="footer">
<mi-button variant="cancel" size="sm" @mi-click="open = false">Cancel</mi-button>
<mi-button variant="primary" size="sm" @mi-click="open = false">Apply Changes</mi-button>
</div>
</mi-drawer>
</MiDemoCard>

## Try It Practically

<MiCodeShowcase component-name="Drawer (<mi-drawer>)" :snippets="SNIPPETS.drawer" />

## API Reference

| Prop / Event | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | `false` | Opens or closes the drawer (`v-model` in Vue) |
| `side` | `'right' \| 'left' \| 'top' \| 'bottom'` | `'right'` | Edge from which the drawer slides in |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl' \| 'full'` | `'md'` | Width (`320 / 440 / 640 / 880px / 100vw`) or height (`240 / 380 / 540px / 72dvh / 100dvh`) |
| `title` / `description` | `string` | `''` | Header title & subtitle |
| `close-on-backdrop` / `close-on-escape` | `boolean` | `true` | Dismissal controls |
| Event | `mi-close` | — | Fired with `{ reason: 'close-button' \| 'backdrop' \| 'escape' }` |
| CSS Variable | `--mi-z-drawer` | `1400` | Stack order token (sits cleanly above Bootstrap/app navbars) |
