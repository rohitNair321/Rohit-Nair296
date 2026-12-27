# Getting Started

**Mimas UI** is a modular, framework-agnostic UI design system built so you can ship crisp, accessible interfaces in **Angular**, **React**, **Vue**, or plain **HTML** from a single core.

## Installation

::: code-group

```bash [Angular]
npm install @mimas-ui/tokens @mimas-ui/angular
```

```bash [React]
npm install @mimas-ui/tokens @mimas-ui/react
```

```bash [Vue 3]
npm install @mimas-ui/tokens @mimas-ui/vue
```

```bash [Vanilla HTML]
npm install @mimas-ui/tokens @mimas-ui/elements
```

:::

## 1. Load Design Tokens (Optional Default Theme)

Import `@mimas-ui/tokens/default.css` once in your app's global stylesheet (`styles.scss` or `main.tsx`):

```css
@import '@mimas-ui/tokens/default.css';
```

> **Have your own design system?** Because Mimas tokens live inside `@layer mi-tokens`, any unlayered CSS variables or host classes in your app win automatically — **zero `!important` hacks**.

### Overlay Z-Index Scale (Bootstrap & App-Shell Safe)

Mimas UI defaults its overlay z-index ladder to **`1100–1700`** so dropdowns, drawers, dialogs, alerts, and toasts float cleanly above Bootstrap (`1020–1080`), Angular Material (`1000`), and sticky headers out of the box. Override any layer in `:root` if your host app uses higher stacking values:

```css
:root {
  --mi-z-dropdown: 1100;
  --mi-z-tooltip: 1200;
  --mi-z-popover: 1300;
  --mi-z-drawer: 1400;
  --mi-z-dialog: 1500;
  --mi-z-alert: 1600;
  --mi-z-toast: 1700;
}
```

## 2. Use Your First Component

::: code-group

```ts [Angular (Standalone)]
import { Component } from '@angular/core';
import { MiButton } from '@mimas-ui/angular';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MiButton],
  template: `
    <mi-button variant="primary" (miClick)="onLaunch()">
      Launch Orbit
    </mi-button>
  `,
})
export class AppComponent {
  onLaunch() {
    console.log('Launched!');
  }
}
```

```tsx [React]
import '@mimas-ui/tokens/default.css';
import { MiButton } from '@mimas-ui/react';

export function App() {
  return (
    <MiButton variant="primary" onClick={() => console.log('Launched!')}>
      Launch Orbit
    </MiButton>
  );
}
```

```vue [Vue 3]
<script setup lang="ts">
import '@mimas-ui/tokens/default.css';
import { MiButton } from '@mimas-ui/vue';
</script>

<template>
  <MiButton variant="primary" @click="console.log('Launched!')">
    Launch Orbit
  </MiButton>
</template>
```

```html [Vanilla HTML]
<script type="module">
  import '@mimas-ui/tokens/default.css';
  import { defineMiButton } from '@mimas-ui/elements/button';
  // Or call registerMimasElements() from '@mimas-ui/elements' to register all 30 elements
  defineMiButton();
</script>

<mi-button variant="primary">Launch Orbit</mi-button>
```

:::
