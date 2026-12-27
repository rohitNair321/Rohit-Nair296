# Mimas UI — Market Benchmark & Component Gap Matrix

> **Baseline Inventory (40 Production Components):**
> - **Elements (30):** `button`, `button-group`, `input`, `textarea`, `checkbox`, `switch`, `radio-group`, `select`, `otp-input`, `password-input`, `slider`, `file-upload`, `tag-input`, `card`, `badge`, `accordion`, `tabs`, `tooltip`, `spinner` (8 styles), `skeleton` (9 presets), `dialog` (7 placements), `drawer` (4 sides), `hover-card`, `banner-alert`, `alert` (Sound SweetAlert), `toast` (Sound Toast), `pagination`, `icon` (38 SVGs), `avatar`, `table` (Enterprise Data Grid: sticky header, pinned cols, sparklines, tree hierarchy, column toggle, CSV export).
> - **Charts (10 — Apache ECharts):** `bar-blocks`, `glow-area`, `radial-score`, `radar`, `pie` (Pie/Donut/Rose), `candlestick` (OHLC + MA5 + DataZoom), `line` (SLA benchmark), `bar` (Grouped/Stacked/Horizontal), `activity-rings`, `sparkline`.

---

## Competitive Comparison Snapshot

| Capability Area | Radix / Shadcn | PrimeNG | MUI | BoardUI / Arc / Kobra | Mimas UI Status |
|---|---|---|---|---|---|
| Cross-Framework (Angular + React + Vue + HTML) | React only | Angular only | React only | React only | **Mimas Advantage (4 targets, 1 core)** |
| Zero Override Wars (`@layer` + Shadow DOM + `::part`) | Copy-paste Tailwind | Frequent CSS fights | Emotion/SX lock-in | Tailwind only | **Mimas Advantage** |
| Core Form Controls + Auth (OTP, Password Strength, Tags, Upload) | Partial (needs extras) | Yes | Partial | Partial | **Shipped (Strong)** |
| Built-in Sound Feedback (Web Audio API, zero MP3) | No | No | No | Kobra/Arc select items | **Shipped (Differentiator)** |
| Enterprise Data Table (Pinned Cols, Tree, Sparklines, CSV) | TanStack DIY | PrimeNG Table | MUI DataGrid (Paid Pro!) | Basic | **Shipped Free (Huge Differentiator!)** |
| Built-in Reactive Data-Viz Suite (10 Charts) | Recharts DIY | Chart.js basic | MUI X Charts (Paid!) | Evil Charts / BoardUI | **Shipped Free (10 ECharts)** |
| Command Palette (`Cmd+K`) & Context/Dropdown Menus | Yes (`cmdk`, Radix Menu) | Yes (`TieredMenu`) | Yes | Yes (Kobra/BoardUI) | **GAP — Tier 1** |
| Date Picker & Date Range Picker | Yes (React DayPicker) | Yes (`Calendar`) | Yes (MUI X Paid Range!) | Yes (BoardUI) | **GAP — Tier 1** |
| Navigation & Progress (Breadcrumb, Stepper, Progress Bar) | Yes | Yes | Yes | Yes | **GAP — Tier 1** |
| Popover & Combobox Multi-Select | Yes | Yes (`MultiSelect`) | Yes (`Autocomplete`) | Yes | **GAP — Tier 1** |
| Empty State, Stat/KPI Card, Timeline, Rating | Blocks | Partial | Rating/Timeline | Yes (Arc/BoardUI) | **GAP — Tier 2** |
| Split Pane / Resizable, Carousel, Tree View, Copy Button | Partial | Yes | No | Kobra Carousel | **GAP — Tier 2** |
| Agentic AI Blocks (Streaming Chat, Reasoning Steps, Diff) | AI Elements | No | No | Kobra Generative UI | **Planned — Sprint 3 (On Hold)** |

---

## Prioritized Gap Roadmap (Before Sprint 3)

### Tier 1 — High-Impact Industry Essentials (Build Before Calling Catalog "Complete")
Every real SaaS dashboard, admin panel, or consumer app hits these within its first week:

1. **`<mi-dropdown-menu>` & `<mi-context-menu>`** — Action menus (`...` row menus, user profile menus, right-click menus, keyboard arrows, icons, shortcuts, destructive actions, nested sub-groups, separators). *Note: `<mi-select>` is for form values; `<mi-dropdown-menu>` is for commands/actions.*
2. **`<mi-command-palette>` (`Cmd+K` / `Ctrl+K`)** — Spotlight-style fuzzy search dialog with grouped commands, keyboard shortcuts, recent items, and instant jump navigation. Iconic in modern dev/SaaS UIs (Linear, Vercel, Raycast, BoardUI, Kobra).
3. **`<mi-date-picker>` (Single Date + Date Range + Presets)** — Calendar grid, month/year switcher, min/max bounds, disabled dates, quick presets ("Last 7 days", "This Month"), full Angular CVA + React + Vue `v-model`. *(MUI charges for Date Range Picker — offering it free in Mimas is a massive draw!)*
4. **`<mi-popover>`** — Click-triggered interactive floating panel (unlike `<mi-tooltip>` which is text-only and `<mi-hover-card>` which is hover-only) for filter panels, quick-edit forms, and confirmations, with viewport edge flip.
5. **`<mi-breadcrumb>` + `<mi-stepper>` + `<mi-progress>`** — Essential navigation & flow indicators:
   - `<mi-breadcrumb>`: collapsible ellipsis trail + custom separators.
   - `<mi-stepper>`: multi-step horizontal/vertical onboarding & checkout wizard with completed/active/error states.
   - `<mi-progress>`: determinate linear bar (striped/animated/segmented) + circular mini ring + buffer mode.
6. **`<mi-select multiple>` (Multi-Select Combobox Upgrade)** — Upgrade existing `<mi-select>` to support `multiple` with inline removable chips, "Select All", and `maxTagCount` collapse (`+3 more`).

### Tier 2 — High-Polish SaaS & Visual Showcase Components (Pick Selectively)
7. **`<mi-stat-card>` (KPI Metric Card)** — Title, big tabular numeral, trend delta badge (`+12.4%`), optional inline `<mi-sparkline-chart>` slot, and comparison subtitle.
8. **`<mi-timeline>`** — Vertical/horizontal activity feed, audit log, and order/deployment status tracker with icon nodes and status colors.
9. **`<mi-rating>`** — Accessible star/heart/custom-icon rating with half-star precision, readonly display mode, and form CVA/`v-model`.
10. **`<mi-empty-state>`** — Structured zero-data / 404 / error placeholder with icon/illustration slot, headline, description, and CTA button slot.
11. **`<mi-copy-button>` & `<mi-kbd>`** — Micro-DX utilities: one-click copy-to-clipboard with morphing check animation + semantic keyboard shortcut keycap pills (`⌘ K`).
12. **`<mi-carousel>`** — Smooth snap-scroll horizontal slider with arrows, pagination dots, autoplay, and keyboard/swipe support (popularized by Kobra & Shadcn).
13. **`<mi-split-pane>`** — Draggable resizable panels (essential for IDE, docs, and AI workbench layouts).

### Tier 3 — Defer or Cut (Avoid Bloat Trap)
- **Rich Text / WYSIWYG Editor** — Massive maintenance sink (TipTap/Lexical are entire companies). Better to offer a thin styling theme adapter later.
- **Full Drag-and-Drop Kanban Engine** — Complex pointer/touch physics; defer until core library is battle-tested and published.
- **Video Player / Audio DAW** — Niche media components; skip unless a flagship app explicitly requires them.
