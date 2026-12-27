<script setup lang="ts">
import { ref } from 'vue';
import { miAlert, type MiAlertConfirmVariant, type MiAlertVariant } from '@mimas-ui/elements';
import { SNIPPETS } from '../.vitepress/theme/snippets';

const lastResult = ref<string>('Click any alert button above');
const code = SNIPPETS.alert;

async function launchAlert(variant: MiAlertVariant, confirmVariant: MiAlertConfirmVariant = 'auto'): Promise<void> {
  const configs: Record<MiAlertVariant, { title: string; message: string; showCancel?: boolean; confirmText: string }> = {
    success: { title: 'Resume Saved Successfully', message: 'Your updated bullets are synced and ready for ATS scoring.', confirmText: 'Awesome' },
    error: { title: 'Upload Failed', message: 'Only valid PDF resumes under 5MB are supported.', confirmText: 'Try Again' },
    warning: { title: '1 Active Plan Limit Reached', message: 'Archive or complete your current plan before creating a new one.', showCancel: false, confirmText: 'Got It' },
    info: { title: 'Orbital Sound Engine Active', message: 'Synthesized via <2KB Web Audio API with zero external MP3 downloads.', confirmText: 'Got It' },
    confirm: { title: 'Delete Saved Analysis?', message: 'This will permanently remove your mock scorecard and history.', showCancel: true, confirmText: 'Delete' },
  };

  const cfg = configs[variant];
  const confirmed = await miAlert({
    variant,
    confirmVariant,
    title: cfg.title,
    message: cfg.message,
    confirmText: cfg.confirmText,
    cancelText: 'Cancel',
    showCancel: cfg.showCancel ?? false,
    sound: true,
  });

  lastResult.value = `${variant.toUpperCase()} (${confirmVariant}) -> ${confirmed ? 'Confirmed (true)' : 'Cancelled (false)'}`;
}
</script>

# Sound SweetAlert (`<mi-alert>` / `miAlert()`)

Graduated and upgraded from PrepAI's SweetAlert-style modal — featuring spring physics, animated glowing status halos, focus trapping, Promise-based `await miAlert(...)` API, and **zero-asset Web Audio procedural chimes** (`<2KB`, zero `.mp3` fetches, muteable, `prefers-reduced-motion` safe).

## Live Playground

<MiDemoCard title="Trigger Sound SweetAlerts (Click Sound Chip to Mute/Unmute)" show-controls show-sound>
<mi-button variant="primary" @mi-click="launchAlert('success')">Success Chime</mi-button>
<mi-button variant="danger" @mi-click="launchAlert('error')">Error Sound</mi-button>
<mi-button variant="outline" @mi-click="launchAlert('warning')">Warning Notice (Amber)</mi-button>
<mi-button variant="secondary" @mi-click="launchAlert('info')">Info Tap</mi-button>
<mi-button variant="soft" @mi-click="launchAlert('confirm', 'danger')">Destructive Confirm (Red)</mi-button>
</MiDemoCard>

*Last Promise result: `{{ lastResult }}`*

## Complete Copy-Paste Code (Logic + Template + CSS)

<MiCodeShowcase
  :angular-html="code.angularHtml"
  :angular-ts="code.angularTs"
  :angular-css="code.angularCss"
  :react-tsx="code.reactTsx"
  :react-css="code.reactCss"
  :vue-sfc="code.vueSfc"
/>

## API Reference (`MiAlertOptions` / `<mi-alert>`)

| Option / Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `'success' \| 'error' \| 'warning' \| 'info' \| 'confirm'` | `'info'` | Status halo icon & default tone |
| `confirmVariant` (`confirm-variant`) | `'auto' \| 'primary' \| 'danger' \| 'warning' \| 'success'` | `'auto'` | Confirm button tone (`auto` maps `error` → red `danger`, `warning` → WCAG-AA amber `warning`, others → `primary`) |
| `confirmText` / `cancelText` | `string` | `'OK'` / `'Cancel'` | Action button labels |
| `showCancel` | `boolean` | `false` | Displays secondary cancel button |
| `sound` | `boolean` | `true` | Plays procedural Web Audio chime (`prefers-reduced-motion` safe) |
| CSS Variable | `--mi-z-alert` | `1600` | Stack order token |
