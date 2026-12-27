<script setup lang="ts">
import { ref } from 'vue';
import { miAlert, type MiAlertVariant } from '@mimas-ui/elements';
import { SNIPPETS } from '../.vitepress/theme/snippets';

const lastResult = ref<string>('Click any alert button above');
const code = SNIPPETS.alert;

async function launchAlert(variant: MiAlertVariant): Promise<void> {
  const configs: Record<MiAlertVariant, { title: string; message: string; showCancel?: boolean; confirmText: string }> = {
    success: { title: 'Resume Saved Successfully', message: 'Your updated bullets are synced and ready for ATS scoring.', confirmText: 'Awesome' },
    error: { title: 'Upload Failed', message: 'Only valid PDF resumes under 5MB are supported.', confirmText: 'Try Again' },
    warning: { title: 'Delete Saved Analysis?', message: 'This will permanently remove your mock scorecard and history.', showCancel: true, confirmText: 'Delete' },
    info: { title: 'Orbital Sound Engine Active', message: 'Synthesized via <2KB Web Audio API with zero external MP3 downloads.', confirmText: 'Got It' },
    confirm: { title: 'Publish @mimas-ui v0.1.0?', message: 'This will release all 5 packages via GitHub Actions OIDC Provenance.', showCancel: true, confirmText: 'Publish Now' },
  };

  const cfg = configs[variant];
  const confirmed = await miAlert({
    variant,
    title: cfg.title,
    message: cfg.message,
    confirmText: cfg.confirmText,
    cancelText: 'Cancel',
    showCancel: cfg.showCancel ?? false,
    sound: true,
  });

  lastResult.value = `${variant.toUpperCase()} alert -> ${confirmed ? 'Confirmed (true)' : 'Cancelled (false)'}`;
}
</script>

# Sound SweetAlert (`<mi-alert>` / `miAlert()`)

Graduated and upgraded from PrepAI's SweetAlert-style modal — featuring spring physics, animated glowing status halos, focus trapping, Promise-based `await miAlert(...)` API, and **zero-asset Web Audio procedural chimes** (`<2KB`, zero `.mp3` fetches, muteable, `prefers-reduced-motion` safe).

## Live Playground

<MiDemoCard title="Trigger Sound SweetAlerts (Click Sound Chip to Mute/Unmute)" show-controls show-sound>
<mi-button variant="primary" @mi-click="launchAlert('success')">Success Chime</mi-button>
<mi-button variant="danger" @mi-click="launchAlert('error')">Error Sound</mi-button>
<mi-button variant="outline" @mi-click="launchAlert('warning')">Warning Confirm</mi-button>
<mi-button variant="secondary" @mi-click="launchAlert('info')">Info Tap</mi-button>
<mi-button variant="soft" @mi-click="launchAlert('confirm')">Confirm Action</mi-button>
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
