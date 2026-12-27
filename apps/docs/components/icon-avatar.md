<script setup lang="ts">
import { computed, ref } from 'vue';
import { MI_ICON_NAMES } from '@mimas-ui/elements';
import { SNIPPETS } from '../.vitepress/theme/snippets';

const query = ref('');
const copiedName = ref('');

const filteredIcons = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return MI_ICON_NAMES;
  return MI_ICON_NAMES.filter((name) => name.includes(q));
});

async function copyIconTag(name: string) {
  if (typeof navigator === 'undefined' || !navigator.clipboard) return;
  await navigator.clipboard.writeText(`<mi-icon name="${name}" />`);
  copiedName.value = name;
  setTimeout(() => (copiedName.value = ''), 1400);
}
</script>

# Icons (`<mi-icon>`) & Profile Avatar (`<mi-avatar>`)

Zero-dependency vector SVG icon set (38 consistent `1.85px` stroke icons covering profile, settings, login/logout, security lock/shield, eye visibility, charts, tables, and actions) paired with a presence-aware **Profile Avatar** (`<mi-avatar>`).

## Live Profile Avatar & Auth Action Bar

<MiDemoCard title="Profile Avatars, Status Indicators & Auth Buttons" show-controls>
<div style="display:flex;flex-direction:column;gap:16px;width:100%;">
<div style="display:flex;flex-wrap:wrap;align-items:center;gap:14px;">
<mi-avatar name="Rohit Nair" size="xs" status="online" />
<mi-avatar name="Rohit Nair" size="sm" status="online" />
<mi-avatar name="Anita Sharma" size="md" status="busy" />
<mi-avatar name="Dev Orbit" size="lg" shape="rounded" status="away" />
<mi-avatar name="Mimas Core" size="xl" status="offline" />
</div>
<div style="display:flex;flex-wrap:wrap;gap:10px;">
<mi-button variant="primary">
<mi-icon slot="prefix" name="login" :size="16" />
Sign In
</mi-button>
<mi-button variant="secondary">
<mi-icon slot="prefix" name="profile" :size="16" />
Profile
</mi-button>
<mi-button variant="outline">
<mi-icon slot="prefix" name="settings" :size="16" />
Settings
</mi-button>
<mi-button variant="soft">
<mi-icon slot="prefix" name="shield" :size="16" />
Security Lock
</mi-button>
</div>
</div>
</MiDemoCard>

## Interactive Icon Catalog (Click Any Icon to Copy Tag)

<MiDemoCard title="38 Built-In Vector Icons (Click to Copy)" show-controls>
<div style="display:grid;gap:14px;width:100%;">
<mi-input placeholder="Filter icons (e.g. login, profile, settings, lock, chart)..." clearable :value="query" @mi-input="query = $event.detail.value" @mi-clear="query = ''" />
<div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(112px, 1fr));gap:8px;">
<button
  v-for="name in filteredIcons"
  :key="name"
  type="button"
  style="display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 8px;border-radius:10px;border:1px solid var(--mi-border);background:var(--mi-surface);color:var(--mi-text);cursor:pointer;font-size:11px;font-family:var(--mi-font-mono);"
  @click="copyIconTag(name)"
>
<mi-icon :name="name" :size="20" />
<span>{{ copiedName === name ? 'Copied!' : name }}</span>
</button>
</div>
</div>
</MiDemoCard>

## Try It Practically

<MiCodeShowcase component-name="Icon & Avatar (<mi-icon> / <mi-avatar>)" :snippets="SNIPPETS.iconAvatar" />
