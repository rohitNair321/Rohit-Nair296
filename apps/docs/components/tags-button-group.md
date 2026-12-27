<script setup lang="ts">
import { ref } from 'vue';
import { SNIPPETS } from '../.vitepress/theme/snippets';

const skills = ref<string[]>(['TypeScript', 'Angular 19', 'ECharts']);
const suggestions = ['React 19', 'Vue 3', 'Node.js', 'Lit Web Components', 'PostgreSQL'];
const activeRange = ref<'day' | 'week' | 'month'>('week');
</script>

# Tag Input (`<mi-tag-input>`) & Button Group (`<mi-button-group>`)

Interactive multi-chip tag input with quick-add suggestions alongside seamless attached or spaced button groups.

## Live Playground

<MiDemoCard title="Multi-Tag Input & Attached Button Groups" show-controls>
<div style="display:grid;gap:22px;width:100%;">
<mi-tag-input
  label="Skills & Tech Stack (Press Enter or click suggestions)"
  :value.prop="skills"
  :suggestions.prop="suggestions"
  hint="Duplicate tags are prevented automatically; Backspace removes the last chip."
  @mi-change="skills = $event.detail.value"
/>
<div style="display:flex;flex-wrap:wrap;gap:18px;align-items:center;">
<mi-button-group attached>
<mi-button :variant="activeRange === 'day' ? 'primary' : 'secondary'" size="sm" @mi-click="activeRange = 'day'">Day</mi-button>
<mi-button :variant="activeRange === 'week' ? 'primary' : 'secondary'" size="sm" @mi-click="activeRange = 'week'">Week</mi-button>
<mi-button :variant="activeRange === 'month' ? 'primary' : 'secondary'" size="sm" @mi-click="activeRange = 'month'">Month</mi-button>
</mi-button-group>

<mi-button-group attached>
<mi-button variant="outline" size="sm" aria-label="Edit"><mi-icon name="edit" :size="15" /></mi-button>
<mi-button variant="outline" size="sm" aria-label="Copy"><mi-icon name="copy" :size="15" /></mi-button>
<mi-button variant="outline" size="sm" aria-label="Delete"><mi-icon name="trash" :size="15" /></mi-button>
</mi-button-group>
</div>
</div>
</MiDemoCard>

## Try It Practically

<MiCodeShowcase component-name="Tag Input & Button Group" :snippets="SNIPPETS.tagsButtonGroup" />
