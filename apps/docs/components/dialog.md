<script setup lang="ts">
import { ref } from 'vue';
import type { MiDialogPlacement, MiDialogSize } from '@mimas-ui/elements';
import { SNIPPETS } from '../.vitepress/theme/snippets';

const open = ref<boolean>(false);
const dialogSize = ref<MiDialogSize>('md');
const placement = ref<MiDialogPlacement>('center');

function launch(pos: MiDialogPlacement, size: MiDialogSize = 'md'): void {
  placement.value = pos;
  dialogSize.value = size;
  open.value = true;
}
</script>

# Dialog / Corner Modals (`<mi-dialog>`)

Accessible modal dialog featuring frosted backdrop blur, **7 placement positions** (`center`, `top`, `bottom`, `top-right`, `top-left`, `bottom-right`, `bottom-left`), automatic **`createFocusTrap()`**, `Escape` & backdrop dismissal, and configurable `--mi-z-dialog`.

## Live Playground

<MiDemoCard title="Dialog Sizes & Multi-Corner Placement" show-controls>
<div style="display:flex;flex-wrap:wrap;gap:8px;width:100%;">
<mi-button variant="primary" size="sm" @mi-click="launch('center', 'md')">Center (Default)</mi-button>
<mi-button variant="secondary" size="sm" @mi-click="launch('top', 'md')">Top</mi-button>
<mi-button variant="secondary" size="sm" @mi-click="launch('bottom', 'md')">Bottom</mi-button>
<mi-button variant="outline" size="sm" @mi-click="launch('top-right', 'sm')">Top-Right Corner</mi-button>
<mi-button variant="outline" size="sm" @mi-click="launch('bottom-right', 'sm')">Bottom-Right Corner</mi-button>
<mi-button variant="outline" size="sm" @mi-click="launch('bottom-left', 'sm')">Bottom-Left Corner</mi-button>
<mi-button variant="soft" size="sm" @mi-click="launch('center', 'lg')">Large Center</mi-button>
</div>
<mi-dialog
  :open="open"
  :size="dialogSize"
  :placement="placement"
  :title="`Modal (${placement})`"
  description="Press Escape or click outside to dismiss. Tab stays trapped cleanly inside."
  @mi-close="open = false"
>
  <p style="margin: 0;">Mimas UI dialogs can dock to any corner or center seamlessly while respecting your host app's <code>--mi-z-dialog</code> token.</p>
  <div slot="footer">
    <mi-button variant="cancel" size="sm" @mi-click="open = false">Cancel</mi-button>
    <mi-button variant="primary" size="sm" @mi-click="open = false">Confirm</mi-button>
  </div>
</mi-dialog>
</MiDemoCard>

## Try It Practically

<MiCodeShowcase component-name="Dialog (<mi-dialog>)" :snippets="SNIPPETS.dialog" />
