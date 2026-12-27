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
