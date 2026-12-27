<script setup lang="ts">
import { ref } from 'vue';
import { SNIPPETS } from '../.vitepress/theme/snippets';

const password = ref('Mimas#2026');
const otp = ref('482');
const pin = ref('19');
const completedCode = ref('');
</script>

# OTP Input (`<mi-otp-input>`) & Password Security (`<mi-password-input>`)

Authentication-ready security inputs with full Angular `ControlValueAccessor`, React controlled props, and Vue 3 `v-model` parity.

## Live Playground

<MiDemoCard title="Password Strength Meter, Generator & Segmented OTP" show-controls>
<div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(290px, 1fr));gap:24px;width:100%;align-items:start;">
<mi-password-input
  label="Account Password"
  generatable
  :value="password"
  @mi-input="password = $event.detail.value"
/>
<div style="display:grid;gap:18px;">
<mi-otp-input
  label="6-Digit Verification Code (Try Paste!)"
  :length="6"
  :value="otp"
  hint="Supports auto-advance, Backspace, Arrow keys & paste"
  @mi-input="otp = $event.detail.value"
  @mi-complete="completedCode = $event.detail.value"
/>
<mi-otp-input
  label="4-Digit Masked PIN"
  :length="4"
  masked
  :value="pin"
  @mi-input="pin = $event.detail.value"
/>
<div v-if="completedCode" style="font-size:12px;font-family:var(--mi-font-mono);color:var(--mi-success-text);">
Completed OTP: {{ completedCode }}
</div>
</div>
</div>
</MiDemoCard>

## Try It Practically

<MiCodeShowcase component-name="OTP & Password Security" :snippets="SNIPPETS.authInputs" />
