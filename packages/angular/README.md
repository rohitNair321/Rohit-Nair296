# `@mimas-ui/angular`

> **58 standalone Angular 18/19+ UI & Chart components** for **Mimas UI** — built with `ng-packagr` (Ivy partial APF), full `ControlValueAccessor` form support, **zero `CUSTOM_ELEMENTS_SCHEMA`**, and automatic tree-shaking (`echarts` = 0 bytes unless you import a chart).

## Install

```bash
npm install @mimas-ui/tokens@beta @mimas-ui/angular@beta
```

Import the default token stylesheet once in `src/styles.scss`:

```scss
@import '@mimas-ui/tokens';
```

## Quick Start (Standalone + Signals + Reactive Forms)

```ts
import { Component, signal } from '@angular/core';
import { MiButton, MiDrawer, MiSelect, miAlert, miToast, type MiSelectOption } from '@mimas-ui/angular';

@Component({
  selector: 'app-demo',
  standalone: true,
  imports: [MiButton, MiSelect, MiDrawer],
  template: `
    <mi-select
      label="Target Role"
      searchable
      [options]="roles"
      [value]="role()"
      (valueChange)="role.set($event)"
    />

    <mi-button variant="primary" (miClick)="drawerOpen.set(true)">
      Open Wide Reader
    </mi-button>

    <mi-drawer
      [open]="drawerOpen()"
      side="right"
      size="xl"
      title="Focus Study Reader"
      (miClose)="drawerOpen.set(false)"
    >
      <p>Clean Shadow DOM drawer with Escape &amp; focus trap.</p>
    </mi-drawer>
  `,
})
export class DemoComponent {
  readonly role = signal('fe');
  readonly drawerOpen = signal(false);
  readonly roles: MiSelectOption[] = [
    { value: 'fe', label: 'Senior Frontend Engineer' },
    { value: 'fs', label: 'Full-Stack Architect' },
  ];

  async confirmDelete() {
    const ok = await miAlert({
      variant: 'warning',
      confirmVariant: 'danger',
      title: 'Delete Resume?',
      message: 'This action cannot be undone.',
      confirmText: 'Delete',
      showCancel: true,
    });
    if (ok) miToast.success('Deleted', 'Removed cleanly.');
  }
}
```

## License

MIT © 2026 Rohit Nair (Mimas UI) · [GitHub](https://github.com/rohitNair321/Rohit-Nair296)
