# `@mimas-ui/react`

> **58 typed React 18/19 UI & Chart components** for **Mimas UI** — `forwardRef` wrappers over Shadow DOM Web Components with `< 10 kB` gzip single-component tree-shaking and zero CSS override wars.

## Install

```bash
npm install @mimas-ui/tokens@beta @mimas-ui/react@beta
```

## Quick Start

```tsx
import '@mimas-ui/tokens';
import { useState } from 'react';
import { MiButton, MiDrawer, MiSelect, miAlert, miToast } from '@mimas-ui/react';

export function App() {
  const [role, setRole] = useState('fe');
  const [open, setOpen] = useState(false);

  return (
    <>
      <MiSelect
        label="Target Role"
        searchable
        value={role}
        options={[
          { value: 'fe', label: 'Senior Frontend Engineer' },
          { value: 'fs', label: 'Full-Stack Architect' },
        ]}
        onChange={setRole}
      />
      <MiButton variant="primary" onClick={() => setOpen(true)}>
        Open Drawer
      </MiButton>
      <MiDrawer open={open} side="right" size="xl" title="Inspector" onClose={() => setOpen(false)}>
        <p>Zero CSS override wars with Shadow DOM + CSS tokens.</p>
      </MiDrawer>
    </>
  );
}
```

## License

MIT © 2026 Rohit Nair (Mimas UI) · [GitHub](https://github.com/rohitNair321/Rohit-Nair296)
