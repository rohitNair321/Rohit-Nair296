<script setup lang="ts">
import { ref } from 'vue';
import { SNIPPETS } from '../.vitepress/theme/snippets';

const soundEnabled = ref<boolean>(true);
const compact = ref<boolean>(false);
</script>

# Switch (`<mi-switch>`)

Accessible `role="switch"` toggle with spring thumb motion, `sm / md / lg` sizes, optional description, Web Audio tactile sound, and Angular `ControlValueAccessor` + React bindings.

## Live Playground

<MiDemoCard title="Switch Sizes & Opt-In Tactile Sound" show-controls show-sound>
  <div style="display: flex; flex-direction: column; gap: 16px; width: 100%;">
    <mi-switch
      label="Enable tactile UI chimes"
      description="Uses <2KB Web Audio synthesis with zero MP3 downloads."
      sound
      :checked="soundEnabled"
      @mi-change="(e: CustomEvent<{ checked: boolean }>) => (soundEnabled = e.detail.checked)"
    />
    <div style="display: flex; flex-wrap: wrap; gap: 20px; align-items: center;">
      <mi-switch size="sm" label="Small" sound :checked="compact" @mi-change="(e: CustomEvent<{ checked: boolean }>) => (compact = e.detail.checked)" />
      <mi-switch size="md" label="Medium" sound checked />
      <mi-switch size="lg" label="Large" label-position="left" sound checked />
      <mi-switch label="Disabled" disabled checked />
    </div>
  </div>
</MiDemoCard>

## Complete Copy-Paste Usage (Angular · React · Vue)

<MiCodeShowcase component-name="Switch (<mi-switch>)" :snippets="SNIPPETS.switch" />
