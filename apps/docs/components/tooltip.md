<script setup lang="ts">
import { SNIPPETS } from '../.vitepress/theme/snippets';
</script>

# Tooltip (`<mi-tooltip>`)

Accessible hover & keyboard-focus tooltip supporting `top`, `bottom`, `left`, and `right` placement plus instant `Escape` dismissal.

## Live Playground

<MiDemoCard title="Tooltip Placements (Hover or Focus via Tab)" show-controls>
  <div style="display: flex; flex-wrap: wrap; gap: 16px; padding: 20px 0;">
    <mi-tooltip content="Appears above the trigger" placement="top">
      <mi-button variant="secondary" size="sm">Top</mi-button>
    </mi-tooltip>
    <mi-tooltip content="Appears below the trigger" placement="bottom">
      <mi-button variant="secondary" size="sm">Bottom</mi-button>
    </mi-tooltip>
    <mi-tooltip content="Appears to the left" placement="left">
      <mi-button variant="secondary" size="sm">Left</mi-button>
    </mi-tooltip>
    <mi-tooltip content="Appears to the right" placement="right">
      <mi-button variant="secondary" size="sm">Right</mi-button>
    </mi-tooltip>
  </div>
</MiDemoCard>

## Complete Copy-Paste Usage (Angular · React · Vue)

<MiCodeShowcase component-name="Tooltip (<mi-tooltip>)" :snippets="SNIPPETS.tooltip" />
