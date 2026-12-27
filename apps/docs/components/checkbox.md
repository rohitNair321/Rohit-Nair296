<script setup lang="ts">
import { ref } from 'vue';
import { SNIPPETS } from '../.vitepress/theme/snippets';

const terms = ref<boolean>(true);
const partial = ref<boolean>(true);
</script>

# Checkbox (`<mi-checkbox>`)

Accessible checkbox supporting `checked`, `indeterminate`, 2-line rich `description`, optional Web Audio click sound, and Angular `ControlValueAccessor` + React parity.

## Live Playground

<MiDemoCard title="Checkbox States" show-controls>
<div style="display: flex; flex-direction: column; gap: 14px; width: 100%;">
  <mi-checkbox
    label="Accept Mimas UI release terms"
    description="Receive changelogs for Angular, React, and Vue packages."
    :checked="terms"
    @mi-change="(e: CustomEvent<{ checked: boolean }>) => (terms = e.detail.checked)"
  />
  <mi-checkbox
    label="Select all components (Indeterminate)"
    :indeterminate="partial"
    @mi-change="partial = false"
  />
  <mi-checkbox label="Small checkbox" size="sm" checked />
  <mi-checkbox label="Disabled checkbox" disabled checked />
</div>
</MiDemoCard>

*Accepted: `{{ terms }}`*

## Complete Copy-Paste Usage (Angular · React · Vue)

<MiCodeShowcase component-name="Checkbox (<mi-checkbox>)" :snippets="SNIPPETS.checkbox" />
