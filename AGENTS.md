# Mimas UI — Workspace Engineering & Architecture Constitution

> **Project:** Mimas UI (`@mimas-ui/*`) — *"Build interfaces in orbit."*
> **Repo:** `c:\devCoding\Rohit-Nair296` | **Obsidian Knowledge Vault:** `c:\devCoding\component-lib`
> **Mission:** Deliver a zero-override-war, framework-native-DX UI component & data-visualization library working identically across **Angular 19**, **React 18/19**, **Vue 3**, and **Vanilla HTML**.

---

## 1. Monorepo Architecture Map
- **7 Publishable Packages (`packages/`):**
  - `@mimas-ui/tokens` — Canonical `--mi-*` semantic design tokens inside `@layer mi-tokens`, Light/Dark modes, 5 accent presets (`mimas`, `blue`, `cyan`, `earth`, `plum`), z-index scale (`--mi-z-dropdown: 50` → `--mi-z-toast: 120`).
  - `@mimas-ui/core` — Zero-dep Web Audio synth (`playMimasSound`), `prefers-reduced-motion` guard, theme/preset helpers, shared TypeScript types.
  - `@mimas-ui/elements` — **30 Lit Web Components** (`mi-*` prefix) built with strict TypeScript + open Shadow DOM.
  - `@mimas-ui/charts` — **10 Apache ECharts (Apache 2.0) Web Components** reactive to CSS `--mi-*` tokens and Light/Dark switches via `MutationObserver` + `ResizeObserver`.
  - `@mimas-ui/angular` — Standalone Angular 19+ wrappers with `ControlValueAccessor` on form controls, packaged via **`ng-packagr`** (`compilationMode: "partial"`).
  - `@mimas-ui/react` — React 18/19 `forwardRef` typed wrappers with idiomatic `onMi*` event props.
  - `@mimas-ui/vue` — Vue 3 typed wrappers with native `v-model` + optional `MimasVue` plugin.
- **4 Apps (`apps/`):** `apps/docs` (VitePress), `apps/sandbox-angular`, `apps/sandbox-react`, `apps/sandbox-vue`.
- **Companion Backend (`server/`):** Strict TypeScript Express 5 API (`/health`, `/api/v1/demo/table`, `/api/v1/demo/components`, `/api/v1/feedback`).

---

## 2. Non-Negotiable Engineering Laws
1. **Strict TypeScript Everywhere:** Every package, Docs helper, and `server/` file must compile cleanly under strict TypeScript (`npm run typecheck` = 0 errors across `tsc`, `ngc`, and `vue-tsc`).
2. **Zero CSS Override Wars:**
   - NEVER use `!important` in library stylesheets.
   - NEVER style bare HTML tags (`button`, `input`, `table`, `p`) globally.
   - ALWAYS render Web Components in **open Shadow DOM** with `<slot>`, semantic `--mi-*` CSS custom properties, and `part="..."` hooks so host apps (Tailwind, Bootstrap, SCSS, legacy CSS) can style cleanly without leaks or specificity fights.
3. **Golden 4-Framework Parity Rule:** Every new component or prop/event upgrade MUST be delivered across all four targets in the same slice:
   - Lit core (`@mimas-ui/elements` or `@mimas-ui/charts`)
   - `@mimas-ui/angular` (with `ControlValueAccessor` for any value-bearing form control)
   - `@mimas-ui/react` (with `forwardRef` + typed props/callbacks)
   - `@mimas-ui/vue` (with `v-model` for form controls + typed emits)
   - Plus live interactive Docs (`apps/docs`) and smoke usage in all 3 sandboxes.
4. **Angular Packaging Rule:** Always build `@mimas-ui/angular` via `ng-packagr` (`partial` Ivy mode) — NEVER `tsup`/`esbuild` alone.
5. **Licensing Safety:** Only MIT / Apache 2.0 / ISC / zero-dependency implementations. **NEVER** add `highcharts` or any commercially restricted / GPL dependency.
6. **WCAG 2.2 AA & Dark Mode Parity:**
   - Every color pair must pass WCAG 2.2 AA in **both Light and Dark modes** (never `#38BDF8` on white, never white text on bright green/amber/red without darkened fills, use `--mi-primary-text: #A78BFA` in dark mode).
   - Theme preset dark selectors MUST target `:is([data-mi-mode='dark'], [data-mi-theme='dark'], .dark)` so VitePress and Tailwind `.dark` work seamlessly.
   - Always use `fill="currentColor"` on adaptive SVG wordmarks/icons.
7. **Tasteful Optional Sound:** Sound (`playMimasSound`) is opt-in / configurable and reserved for tactile confirmations (Buttons, SweetAlert, Toast) — never noisy controls like dropdowns or hover states — and MUST respect `prefers-reduced-motion`.
8. **SSR Safety:** Every `defineMi*()` and DOM API call must guard against `typeof window === 'undefined'` / `typeof customElements === 'undefined'`.
9. **Overlay Layering:** Use `--mi-z-*` CSS variables (`--mi-z-dropdown`, `--mi-z-tooltip`, `--mi-z-popover`, `--mi-z-drawer`, `--mi-z-dialog`, `--mi-z-alert`, `--mi-z-toast`) — never hardcode `z-index: 999999`. Never apply `overflow: hidden` to showcase wrappers that contain floating menus.
10. **Clean, Friendly Docs ("Try It Practically"):**
    - Every component doc page must include interactive live playgrounds (`<MiDemoCard>`) and practical copy-paste multi-framework snippets (`Angular HTML/TS/CSS | React TSX/CSS | Vue 3 SFC`) via `<MiCodeShowcase :snippets="...">`.
    - Store multi-file code snippets in `apps/docs/.vitepress/theme/snippets.ts` — NEVER embed raw `</script>` inside Markdown `<script setup>` strings.
    - Inside Vue Markdown templates, ALWAYS bind JS arrays/objects to Web Components using `:data.prop="..."` / `:columns.prop="..."` (never Lit's `.data="..."` syntax).
    - NEVER leave a blank line before 4-space-indented HTML tags inside Markdown.
    - Do NOT add `llms.txt` or "Copy for AI" buttons — keep the Docs clean, self-explanatory, and human-friendly.

---

## 3. Specialized Skills & Memory Protocol
- Load `.agents/skills/mimas-library-architect/SKILL.md` when auditing Mimas UI against market libraries, designing/proposing new components, or implementing new cross-framework components.
- Load `.agents/skills/mimas-heavy-testing/SKILL.md` when running `.tgz` real consumer tests, CSS hostility torture tests, Playwright + `axe-core` E2E/A11y suites, stress/memory tests, or SSR checks.
- **Verification Gate (Mandatory after every edit):**
  1. `npm run build:all` (all 11 packages/apps must pass with 0 errors and 0 Angular template warnings).
  2. `npm run typecheck` (all 18 tasks must pass with 0 errors).
- **Obsidian Vault Sync:** Read `c:\devCoding\component-lib\01-Sessions\LATEST.md` and `06-Mistakes\MISTAKES-INDEX.md` at session start, and update `LATEST.md` + `06-Mistakes` / `05-Learnings` at session end.
