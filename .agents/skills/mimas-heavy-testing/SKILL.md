---
name: mimas-heavy-testing
description: Plan, scaffold, and execute Mimas UI's 6-Layer Heavy Testing Suite to verify real-world installability, host-CSS immunity, cross-framework parity (Angular 19, React 19, Vue 3), accessibility (WCAG 2.2 AA), scale performance, memory safety, bundle tree-shaking, and SSR compatibility before releasing or advancing to Sprint 3.
---

# Mimas UI — 6-Layer Heavy Testing & Host-Compatibility Playbook

Workspace sandboxes (`apps/sandbox-*`) prove that components compile *inside* the monorepo, where npm workspaces symlink source packages and share `node_modules`. Real developers install packed npm tarballs into messy, opinionated host applications running **Tailwind CSS**, **Bootstrap**, **Angular Material**, **legacy SCSS resets**, **SSR frameworks**, and **strict TypeScript**.

Use this 6-Layer Testing Pyramid to torture-test Mimas UI so any developer in the industry can drop it into *any* UI without fighting CSS, broken types, or runtime crashes.

---

## Layer 1: Real `.tgz` Tarball Consumer Apps (Zero Workspace Cheating)
Workspace symlinks hide packaging bugs (`exports` map typos, missing `files` entries, forgotten `peerDependencies`, unbundled relative imports, broken `.d.ts` resolution, or Angular Ivy partial metadata failures).

### Procedure
1. Pack all 7 publishable packages from `c:\devCoding\Rohit-Nair296`:
   - `npm pack --workspace=@mimas-ui/tokens --pack-destination=.pack-test`
   - `npm pack --workspace=@mimas-ui/core --pack-destination=.pack-test`
   - `npm pack --workspace=@mimas-ui/elements --pack-destination=.pack-test`
   - `npm pack --workspace=@mimas-ui/charts --pack-destination=.pack-test`
   - `npm pack --workspace=@mimas-ui/angular --pack-destination=.pack-test`
   - `npm pack --workspace=@mimas-ui/react --pack-destination=.pack-test`
   - `npm pack --workspace=@mimas-ui/vue --pack-destination=.pack-test`
2. Build **3 completely standalone consumer apps** *outside* the npm workspaces tree (e.g., `c:\devCoding\mimas-consumer-tests\app-angular`, `app-react`, `app-vue`), each installing ONLY the packed `.tgz` tarballs (matching real `npm install @mimas-ui/*` behavior).
3. Implement the **same real-world Mini-SaaS App ("Orbital Ops")** in all three frameworks:
   - **Auth Flow:** `<mi-input>`, `<mi-password-input>`, `<mi-otp-input>`, `<mi-checkbox>`, `<mi-button>` wired to native framework forms (**Angular Reactive Forms `FormGroup` + validators**, **React controlled state + form submit**, **Vue 3 `v-model` + reactive state**).
   - **Analytics Dashboard:** 4 KPIs + `<mi-bar-blocks-chart>`, `<mi-glow-area-chart>`, `<mi-pie-chart>`, `<mi-candlestick-chart>`, `<mi-radar-chart>` + live Dark/Light & Preset switcher.
   - **Operations Grid:** `<mi-table>` with sticky header, left/right pinned columns, inline sparklines, tree hierarchy rows, search, pagination, column toggle, CSV export, and `<mi-drawer>` / `<mi-dialog>` row detail editors.
   - **Feedback & Overlays:** `<mi-toast-container>` (`miToast`), `<mi-alert>` (`miAlert`), `<mi-hover-card>`, `<mi-tooltip>`, `<mi-file-upload>`, `<mi-tag-input>`, `<mi-slider>`.
4. Run a full production build (`ng build`, `vite build`, `tsc --noEmit`, `vue-tsc --noEmit`) in each standalone app — zero warnings, zero missing modules.

---

## Layer 2: Host-CSS Hostility Torture Test (The Anti-PrimeNG Guarantee)
Prove Mimas UI never breaks inside hostile real-world host apps AND stays easy to theme.

### Torture Harness Matrix
Mount a dedicated test page rendering all components under **4 hostile CSS environments** (toggleable live):
1. **Tailwind CSS v4 Preflight** (`*, ::before, ::after { box-sizing: border-box; border: 0 solid; margin: 0; padding: 0; }`).
2. **Bootstrap 5 Global CSS** (aggressive `.btn`, `input`, `table`, `label`, `h1-h6`, `font-size: 1rem` rules).
3. **Legacy Enterprise Nightmare CSS** (the worst-case real-world app):
   ```css
   * { box-sizing: content-box; letter-spacing: 2px; }
   button { background: magenta !important; color: yellow !important; border-radius: 0 !important; }
   input, select, textarea { border: 4px dashed red !important; height: 18px !important; }
   table, th, td { border: 3px solid lime !important; padding: 0 !important; }
   ```
4. **Custom Brand Skinning Test:** Override `--mi-primary`, `--mi-radius-md`, `--mi-font-family`, `--mi-z-dropdown`, and `mi-button::part(base)` in host CSS *without* `!important` — verify host overrides apply cleanly on the first try.

**Pass Criterion:** Zero visual distortion under Environments 1–3; instant clean brand skinning under Environment 4.

---

## Layer 3: Automated Browser E2E, Keyboard & `axe-core` A11y (Playwright)
Unit tests in JSDOM cannot reliably test Shadow DOM layout, ECharts `<canvas>`, `ResizeObserver`, CSS custom property inheritance, or real focus trapping. Use **Playwright** against real Chromium (plus WebKit/Firefox spot checks):
- **Keyboard-Only Flows:** Navigate forms, open/select/close `<mi-select>`, trap & restore focus in `<mi-dialog>` and `<mi-drawer>`, dismiss overlays via `Escape`, expand/collapse `<mi-accordion>` and `<mi-tabs>` via Arrow keys, type/paste into `<mi-otp-input>`.
- **Overlay Escape & Z-Index:** Open `<mi-select>` inside a scrolled card, open `<mi-tooltip>` inside `<mi-drawer>`, trigger `miToast` while `<mi-dialog>` is open — verify stacking order respects `--mi-z-*`.
- **Automated WCAG 2.2 AA Audit:** Run `@axe-core/playwright` across every component page in **both Light and Dark modes** → **0 Critical and 0 Serious violations**.
- **Console Purity Gate:** Fail test immediately on any uncaught `pageerror`, `console.error`, Angular hydration/expression error, or React/Vue warning.

---

## Layer 4: Multi-Viewport & Theme Visual Matrix
Capture and inspect automated Playwright screenshots across:
- **Viewports:** Desktop (`1440×900`), Tablet (`768×1024`), Mobile (`375×812`).
- **Modes & Presets:** Light + Dark × (`mimas`, `cyan`, `earth`).
- Verify zero horizontal scrollbar bleed at `375px`, clean `<mi-table>` mobile card collapse (`@container`), readable `<mi-skeleton>` mobile presets, and non-clipped popovers/dialogs.

---

## Layer 5: Scale Stress, Memory Leak & Tree-Shaking Budgets
1. **1,000-Row Enterprise Table Stress Test:**
   - Feed `1,000` rows (plus nested tree children + inline sparklines + pinned left/right columns) into `<mi-table>`.
   - Measure initial render, live search keystroke latency (`< 50ms`), column sort (`< 50ms`), and CSV export of all 1,000 rows (`< 100ms`).
2. **Chart Mount/Unmount Memory Leak Test:**
   - Mount and unmount `<mi-glow-area-chart>` and `<mi-candlestick-chart>` **50 times** in a loop while toggling Light/Dark mode.
   - Verify ECharts instances, `ResizeObserver`, and `MutationObserver` disconnect cleanly with no runaway DOM nodes or JS heap growth.
3. **Tree-Shaking & Bundle Size Budget:**
   - Create a minimal Vite consumer app importing ONLY `MiButton` (`@mimas-ui/react` / `@mimas-ui/vue` / `@mimas-ui/angular`).
   - Verify production bundle does **NOT** include `echarts`, `MiTableElement`, or unrelated components (`gzip < 15 kB` for single-component button import).

---

## Layer 6: Node.js SSR & Hydration Smoke Check
Run a pure Node.js ESM script (`node --input-type=module`) importing `@mimas-ui/core`, `@mimas-ui/elements`, `@mimas-ui/charts`, `@mimas-ui/react`, and `@mimas-ui/vue` where `window`, `document`, and `customElements` are `undefined`.
- **Pass Criterion:** Zero top-level runtime crashes; `registerMimasElements()` and `registerMimasCharts()` safely no-op on the server.
