# Changelog

All notable changes to **Mimas UI** (`@mimas-ui/*`) are documented in this file.
Versions follow [Semantic Versioning](https://semver.org/) in lockstep across the monorepo root, all 7 publishable packages, and internal apps.

---

## [0.2.0-beta.3] - 2026-12-31

### Added
- **Phase M6 — SaaS & AI Blocks (7 new components across Lit, Angular 19, React 18/19, Vue 3):**
  - `<mi-kbd>` keyboard shortcut keycap pills
  - `<mi-copy-button>` one-click clipboard copy with animated state & fallback focus restore
  - `<mi-empty-state>` rich zero-data placeholder with icon & action slots
  - `<mi-stat-card>` KPI metric card with trend delta pills & accessible loading skeletons
  - `<mi-timeline>` vertical/compact activity & audit trail with `aria-current="step"`
  - `<mi-split-pane>` draggable & keyboard-accessible dual-pane workspace with `@container` mobile stacking
  - `<mi-diff-viewer>` zero-`innerHTML` side-by-side & unified LCS diff viewer
- **Phase M7 — Session, Timer, Indicator & App Shell (3 new components, bringing total to 68):**
  - `<mi-timer>` monotonic (`performance.now()`) countdown & stopwatch with SVG progress ring, automatic warning/danger color shifts, and optional Web Audio chimes
  - `<mi-indicator>` anchored counter badge (`99+` cap) & pulsing status dot with crisp Light/Dark cutout border
  - `<mi-sidebar>` collapsible desktop icon-rail (`drawer-only`, brand/footer slots, `sanitizeUrl()` links) + accessible mobile modal drawer (`createFocusTrap`, `Escape`)
- **Component Upgrades:**
  - `<mi-select>` Async & Creatable (`creatable`, `loading`, `mi-search`, `mi-create`, full keyboard creation)
  - `<mi-pagination>` circular question/step navigator (`shape="circle"`, `show-arrows`, `info-format="page"`, `info-position="end"`, `scrollable`, `itemStatuses`) + Angular `(pageChange)`
  - `<mi-progress>` hairline `size="xs"` (`3px`) and square-edge `flush` mode
  - `<mi-button>` `icon-only` square/circle mode + Angular optional `ariaLabel` + Vue `pill`/`fullWidth`/`iconOnly` parity
  - `<mi-icon>` +10 utility icons (`panel-left-close`, `panel-left-open`, `menu`, `pause`, `play`, `rotate-ccw`, `clock`, `flame`, `chevron-left`, `arrow-left` → 48 total)
  - Angular 19 Signal DX: plain `(valueChange)` / `(checkedChange)` outputs across 14 wrappers + `ControlValueAccessor` on `MiCalendar`
- **Docs & Tooling:**
  - Left-anchored wide VitePress Docs canvas (`1180px` content width) + live `[Desktop | Tablet 768px | Mobile 390px]` preview switcher in `<MiDemoCard>`
  - In-repo automated SSR & regression test suite (`npm test`) and GitHub Actions CI workflow (`.github/workflows/ci.yml`)

### Changed
- `<mi-kanban>` upgraded to full-width `:host` + `@container (max-width: 560px)` responsive column tabs (keeping fixed move menu outside the container)
- `<mi-tooltip>` rewritten onto `autoUpdateFloating` + shared `overlay-stack` Escape + `disable-on-touch`
- Shared `defaultTrueBooleanConverter`, `defaultFalseBooleanConverter`, and `sanitizeCssDimension()` across all default-`true` & SSR-reflected boolean props
- Synced root `package.json` and all internal apps (`docs`, `sandbox-*`) to lockstep version `0.2.0-beta.3`

### Fixed
- **PrepAI Studio `beta.2` dogfooding fixes:**
  - Anchored dark-mode token selectors to `:root.dark` so `body.dark` in consumer apps no longer overrides `:root`/`html.dark` custom themes
  - Fixed `<mi-radio-group variant="card" orientation="vertical">` stretching cards to `180px` height
  - Replaced hardcoded `#FFFFFF` confirm button foreground in `miAlert` (and sibling primitives) with `var(--mi-primary-fg, #FFFFFF)`
  - Collapsed empty `16px` tabpanel margin on `<mi-tabs>` in tab-bar-only mode (`barOnly`)
  - Clamped `<mi-hover-card>` via `autoUpdateFloating` and prevented sticky-open on touch devices
- **Multi-Device Responsiveness:** Eliminated horizontal overflow (`0px`) across all 23 Docs pages on Tablet `768×1024`, iPhone `390×844`, and Android `360×800`; enforced `>=16px` mobile inputs (no iOS Safari zoom); added ECharts `confine: true` tooltips; fixed `<mi-popover>` dynamic width coordinate preservation & CSS injection blocking

---

## [0.2.0-beta.2] - 2026-12-27

### Added
- `<mi-drawer size="xl">` (`900px`) for wide study readers and split editors
- `confirmVariant` option on `miAlert` (non-destructive amber warnings vs red danger actions)
- Angular `MiSelect` plain `(valueChange)` output for Signals
- Package `README.md` documentation across all 7 publishable `@mimas-ui/*` packages

### Changed
- Raised default `--mi-z-*` overlay scale (`1100–1700`) above Bootstrap/sticky app shells

---

## [0.2.0-beta.1] - 2026-12-27

### Added
- Initial `@beta` npm release of all 7 `@mimas-ui/*` packages (`tokens`, `core`, `elements`, `charts`, `angular`, `react`, `vue`) shipping 58 cross-framework components across Phases S1–S2 and M1–M5.
