<script setup lang="ts">
import { SNIPPETS } from '../.vitepress/theme/snippets';

const code = SNIPPETS.card;
</script>

# Card (`<mi-card>`)

Flexible container surface with `default`, `elevated`, Orbital-Ice `glass`, and `interactive` hover-glow variants plus automatic `header`, body, and `footer` slots.

## Live Playground

<MiDemoCard title="Card Variants & Slots" show-controls>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; width: 100%;">
  <mi-card variant="default">
    <div slot="header">Default Card</div>
    Clean hairline border and neutral surface matching your active theme.
  </mi-card>
  <mi-card variant="glass">
    <div slot="header">Orbital Glass</div>
    Frosted translucent glass surface with subtle backdrop blur.
    <div slot="footer" style="display: flex; justify-content: flex-end;">
      <mi-button size="sm" variant="soft">Inspect</mi-button>
    </div>
  </mi-card>
  <mi-card variant="interactive">
    <div slot="header">Interactive Card</div>
    Hover to preview orbital lift and primary border illumination.
  </mi-card>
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
