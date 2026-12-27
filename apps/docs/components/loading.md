<script setup lang="ts">
import { ref } from 'vue';
import type { MiSkeletonPreset, MiSpinnerType } from '@mimas-ui/elements';
import { SNIPPETS } from '../.vitepress/theme/snippets';

const activePreset = ref<MiSkeletonPreset>('mobile-feed');
const mobileFrame = ref<boolean>(false);
const spinnerTypes: MiSpinnerType[] = ['ring', 'orbit', 'dots', 'bars', 'pulse', 'cube', 'wave', 'dna'];
const skeletonPresets: MiSkeletonPreset[] = [
  'mobile-feed',
  'mobile-chat',
  'dashboard-kpi',
  'chart',
  'kanban',
  'table',
  'card',
  'list',
  'profile',
];
</script>

# Spinner & Skeleton (`<mi-spinner>`, `<mi-skeleton>`)

- **8 Animated Spinner Styles:** `ring`, `orbit`, `dots`, `bars`, `pulse`, `cube`, `wave`, and `dna` (all `prefers-reduced-motion` safe).
- **9 Web & Mobile Responsive Skeleton Presets:** `mobile-feed`, `mobile-chat`, `dashboard-kpi`, `chart`, `kanban`, `table`, `card`, `list`, and `profile` — powered by CSS Container Queries (`@container`) so they adapt automatically to mobile frames or desktop sidebars.

## 8 Spinner Variants

<MiDemoCard title="Ring · Orbit · Dots · Bars · Pulse · Cube · Wave · DNA" show-controls>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 14px; width: 100%; text-align: center;">
  <div v-for="t in spinnerTypes" :key="t" style="display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; border: 1px solid var(--mi-border); border-radius: 10px; background: var(--mi-surface);">
    <mi-spinner :type="t" size="lg" />
    <code style="font-size: 12px;">{{ t }}</code>
  </div>
</div>
</MiDemoCard>

## Web & Mobile App Skeleton Presets

Click **"Preview as Mobile (360px)"** to watch `@container` queries collapse `table`, `dashboard-kpi`, and `kanban` automatically!

<MiDemoCard title="9 Responsive Skeleton Presets" show-controls>
<div style="display: flex; flex-direction: column; gap: 16px; width: 100%;">
  <div style="display: flex; flex-wrap: wrap; gap: 6px; align-items: center;">
    <mi-button v-for="p in skeletonPresets" :key="p" size="sm" :variant="activePreset === p ? 'primary' : 'secondary'" @mi-click="activePreset = p">{{ p }}</mi-button>
    <mi-button size="sm" :variant="mobileFrame ? 'soft' : 'outline'" style="margin-left: auto;" @mi-click="mobileFrame = !mobileFrame">
      {{ mobileFrame ? 'Frame: Mobile (360px)' : 'Preview as Mobile (360px)' }}
    </mi-button>
  </div>
  <div :style="mobileFrame ? 'max-width: 360px; margin: 0 auto; width: 100%; padding: 12px; border: 2px dashed var(--mi-primary); border-radius: 16px;' : 'width: 100%;'">
    <mi-skeleton :preset="activePreset" :rows="3" />
  </div>
</div>
</MiDemoCard>

## Try It Practically

<MiCodeShowcase component-name="Spinner & Skeleton" :snippets="SNIPPETS.loading" />
