<script setup lang="ts">
import { ref } from 'vue';
import type { MiRadioOption } from '@mimas-ui/elements';
import { SNIPPETS } from '../.vitepress/theme/snippets';

const framework = ref<string>('angular');
const tier = ref<string>('pro');

const frameworkOptions: MiRadioOption[] = [
  { value: 'angular', label: 'Angular 19+', description: 'Standalone host proxy + ControlValueAccessor' },
  { value: 'react', label: 'React 18 / 19', description: 'Typed forwardRef JSX wrappers' },
  { value: 'vue', label: 'Vue 3', description: 'Native Custom Elements & v-model' },
];

const tierOptions: MiRadioOption[] = [
  { value: 'free', label: 'Core Free (MIT)', description: 'A-to-Z primitives + Sound SweetAlert' },
  { value: 'pro', label: 'Mimas Pro', description: 'Bar Blocks Charts + Data Grid + AI Pack' },
];
</script>

# Radio Group (`<mi-radio-group>`)

Accessible `role="radiogroup"` with roving arrow-key navigation (`ArrowUp`/`ArrowDown`/`ArrowLeft`/`ArrowRight`), `default` & sleek selectable `card` variants, and Angular `ControlValueAccessor` + React parity.

## Live Playground

<MiDemoCard title="Card Variant & Default Radio Group" show-controls>
<div style="display: flex; flex-direction: column; gap: 22px; width: 100%;">
  <mi-radio-group
    label="Choose your primary framework (Card Variant)"
    variant="card"
    orientation="horizontal"
    :options.prop="frameworkOptions"
    :value="framework"
    @mi-change="(e: CustomEvent<{ value: string }>) => (framework = e.detail.value)"
  />
  <mi-radio-group
    label="License tier (Default Vertical)"
    :options.prop="tierOptions"
    :value="tier"
    @mi-change="(e: CustomEvent<{ value: string }>) => (tier = e.detail.value)"
  />
</div>
</MiDemoCard>

*Selected: `{{ framework }}` / `{{ tier }}`*

## Complete Copy-Paste Usage (Angular · React · Vue)

<MiCodeShowcase component-name="Radio Group (<mi-radio-group>)" :snippets="SNIPPETS.radioGroup" />
