# `@mimas-ui/elements`

> **48 universal Lit Web Components (`mi-*`)** for **Mimas UI** — open Shadow DOM, zero CSS override wars, WCAG 2.2 AA Light & Dark modes, and `< 10 kB` gzip single-component tree-shaking.

## Install

```bash
npm install @mimas-ui/tokens@beta @mimas-ui/elements@beta
```

## Quick Start

Import only what you need (tree-shakable, `"sideEffects": false`) or register everything at once:

```ts
import '@mimas-ui/tokens';
import { defineMiButton, miAlert, miToast } from '@mimas-ui/elements';

defineMiButton();
miToast.success('Ready', 'Mimas UI Web Components loaded.');
```

Or import individual subpaths (`@mimas-ui/elements/button`, `@mimas-ui/elements/select`, `@mimas-ui/elements/drawer`, `@mimas-ui/elements/table`, `@mimas-ui/elements/kanban`, `@mimas-ui/elements/qr-code`, `@mimas-ui/elements/signature-pad`, `@mimas-ui/elements/ai-composer`, etc.).

## Highlights

- **Core & Forms:** Button, Input, Textarea, Checkbox, Switch, Radio Group, Searchable/Multi Select, OTP, Password Strength, Slider, File Upload, Tag Input, Calendar, Date Picker.
- **Navigation & Overlays:** Nav Menu, Command Palette (`⌘K`), Breadcrumb, Stepper, Progress, Popover, Dropdown Menu, Context Menu, Dialog, 4-Side Drawer (`sm | md | lg | xl | full`), Hover Card, Banner Alert, Sound SweetAlert (`miAlert`), Promise Toast (`miToast`).
- **Data, AI & Specialists:** Enterprise Data Table v2 (CRM cells, grouping, aggregations, sticky/pinned columns, CSV), Task List, Question Card, XSS-Safe Streaming Conversation, AI Composer, AI Editor, ISO/IEC 18004 QR Code, Retina Signature Pad, and Kanban Board.

## License

MIT © 2026 Rohit Nair (Mimas UI) · [GitHub](https://github.com/rohitNair321/Rohit-Nair296)
