# `@mimas-ui/vue`

> **58 typed Vue 3 UI & Chart components** for **Mimas UI** — native `v-model` support, optional `MimasVue` plugin, `< 10 kB` gzip single-component tree-shaking, and zero CSS override wars.

## Install

```bash
npm install @mimas-ui/tokens@beta @mimas-ui/vue@beta
```

## Quick Start

```vue
<script setup lang="ts">
import '@mimas-ui/tokens';
import { ref } from 'vue';
import { MiButton, MiDrawer, MiSelect, miToast } from '@mimas-ui/vue';

const role = ref('fe');
const open = ref(false);
const roles = [
  { value: 'fe', label: 'Senior Frontend Engineer' },
  { value: 'fs', label: 'Full-Stack Architect' },
];
</script>

<template>
  <MiSelect v-model="role" label="Target Role" searchable :options="roles" />
  <MiButton variant="primary" @click="open = true">Open Drawer</MiButton>
  <MiDrawer v-model="open" side="right" size="xl" title="Inspector">
    <p>Works cleanly with Vue 3 v-model and Light/Dark tokens.</p>
  </MiDrawer>
</template>
```

## License

MIT © 2026 Rohit Nair (Mimas UI) · [GitHub](https://github.com/rohitNair321/Rohit-Nair296)
