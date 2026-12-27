<script setup lang="ts">
import { ref } from 'vue';
import type { MiAccordionItem } from '@mimas-ui/elements';
import { SNIPPETS } from '../.vitepress/theme/snippets';

const openIds = ref<string[]>(['why-mimas']);
const code = SNIPPETS.accordion;

const faqItems: MiAccordionItem[] = [
  { id: 'why-mimas', title: 'Why build one core for Angular, React, and Vue?', subtitle: 'Architecture & maintenance efficiency', badge: 'Core', content: 'Mimas UI writes interaction logic, keyboard accessibility, animations, and Web Audio sound once in Lit + TypeScript, then exposes thin framework wrappers for native DX.' },
  { id: 'zero-important', title: 'How does Mimas eliminate PrimeNG CSS override wars?', subtitle: 'CSS Cascade Layers + Shadow Parts', badge: 'CSS', content: 'All default tokens live inside @layer mi-tokens and expose --mi-* variables plus ::part() hooks so your host Tailwind, Bootstrap, or SCSS rules win cleanly with zero !important hacks.' },
  { id: 'prepai-ready', title: 'Can I use Mimas UI with Angular Reactive Forms?', subtitle: 'Full ControlValueAccessor parity', badge: 'Angular', content: 'Yes! Every Mimas form control implements NG_VALUE_ACCESSOR so [(ngModel)], formControlName, Validators, and Angular Signals work out of the box without CUSTOM_ELEMENTS_SCHEMA.' },
];
</script>

# Accordion (`<mi-accordion>`)

Smooth CSS Grid (`0fr → 1fr`) disclosure panels with `title`, optional `subtitle`, right-side `badge`, single or `multiple` open panels, and `default` / `bordered` / `separated` variants.

## Live Playground

<MiDemoCard title="Separated Accordion With Subtitles & Badges" show-controls>
<div style="display: flex; flex-direction: column; gap: 20px; width: 100%;">
  <mi-accordion
    variant="separated"
    :items="faqItems"
    :value="openIds"
    @mi-change="(e: CustomEvent<{ openIds: string[] }>) => (openIds = e.detail.openIds)"
  />
</div>
</MiDemoCard>

## Complete Copy-Paste Code (Logic + Template + CSS)

<MiCodeShowcase
  :angular-html="code.angularHtml"
  :angular-ts="code.angularTs"
  :angular-css="code.angularCss"
  :react-tsx="code.reactTsx"
  :react-css="code.reactCss"
  :vue-sfc="code.vueSfc"
/>
