<script setup lang="ts">
import { computed, ref } from 'vue';
import { SNIPPETS } from '../.vitepress/theme/snippets';

const page = ref(1);
const pageSize = ref(4);
const compact = ref(false);

const catalog = Array.from({ length: 24 }, (_, i) => ({
  id: i + 1,
  title: `Mimas Module #${i + 1}`,
  tag: ['Forms', 'Charts', 'Overlays', 'Data'][i % 4],
}));

const visibleCards = computed(() => {
  const start = (page.value - 1) * pageSize.value;
  return catalog.slice(start, start + pageSize.value);
});
</script>

# Pagination (`<mi-pagination>`)

Standalone, reusable pagination component built to pair with **card grids, feeds, search results, or custom tables** — featuring smart ellipsis, first/prev/next/last buttons, optional page-size switcher, and compact mobile mode.

## Live Playground

<MiDemoCard title="Standalone Pagination Driving a Live Card Grid" show-controls>
<div style="display:grid;gap:14px;width:100%;">
<div style="display:flex;justify-content:flex-end;">
<mi-button size="sm" variant="secondary" @mi-click="compact = !compact">
Mode: {{ compact ? 'Compact Mobile' : 'Full Page Numbers' }}
</mi-button>
</div>
<div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(170px, 1fr));gap:10px;">
<mi-card v-for="c in visibleCards" :key="c.id" variant="default" padding="sm">
<div style="font-weight:700;font-size:13px;margin-bottom:4px;">{{ c.title }}</div>
<mi-badge variant="primary" size="sm">{{ c.tag }}</mi-badge>
</mi-card>
</div>
<mi-pagination
  :page="page"
  :total="catalog.length"
  :page-size="pageSize"
  :pageSizeOptions.prop="[4, 8, 12]"
  :compact="compact"
  show-page-size
  @mi-page-change="page = $event.detail.page; pageSize = $event.detail.pageSize"
/>
</div>
</MiDemoCard>

## Try It Practically

<MiCodeShowcase component-name="Pagination (<mi-pagination>)" :snippets="SNIPPETS.pagination" />

## API Reference

| Prop / Event | Type | Default | Description |
|---|---|---|---|
| `page` | `number` | `1` | Active 1-based page (`v-model` in Vue) |
| `total` | `number` | `0` | Total number of records |
| `page-size` / `pageSize` | `number` | `10` | Items per page |
| `siblings` | `number` | `1` | Sibling page buttons around current page |
| `show-page-size` / `show-edges` / `show-info` | `boolean` | `false` / `true` / `true` | Toggle page-size dropdown, first/last buttons, and summary text |
| `compact` | `boolean` | `false` | Compact mobile `Page X / Y` layout |
| Event | `mi-page-change` | — | Fired with `{ page, pageSize }` |
