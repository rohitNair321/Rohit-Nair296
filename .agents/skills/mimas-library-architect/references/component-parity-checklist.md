# Mimas UI — 9-Step Cross-Framework Component Parity Checklist

Use this checklist whenever adding a new component or upgrading an existing component's public API. Never leave one framework behind.

---

## Step 1: Lit Web Component Core (`packages/elements` or `packages/charts`)
- [ ] Create `packages/elements/src/<name>/mi-<name>.ts` (or `packages/charts/src/<name>/mi-<name>-chart.ts`).
- [ ] Use **open Shadow DOM** (Lit default) — NEVER override `createRenderRoot()` to Light DOM.
- [ ] Expose semantic `part="..."` attributes on key internal nodes (`base`, `trigger`, `panel`, `label`, `input`, `control`, `error`, etc.).
- [ ] Style exclusively with `--mi-*` tokens (with safe fallbacks) and `--mi-z-*` variables for overlays. Zero `!important`.
- [ ] Guard `customElements.define` inside an SSR-safe `export function defineMi<Name>(): void`:
  ```ts
  export function defineMiExample(): void {
    if (typeof customElements !== 'undefined' && !customElements.get('mi-example')) {
      customElements.define('mi-example', MiExampleElement);
    }
  }
  ```
- [ ] Dispatch semantic custom events with `bubbles: true, composed: true` and typed `detail` payloads (`mi-change`, `mi-input`, `mi-open`, `mi-close`, `mi-select`, etc.).
- [ ] Avoid empty `aria-label=""` — use Lit's `nothing` (`aria-label=${this.ariaLabel || nothing}`).
- [ ] Respect `@media (prefers-reduced-motion: reduce)` for all transitions/animations.
- [ ] Clean up any `window`/`document` listeners, `ResizeObserver`, `MutationObserver`, or timers in `disconnectedCallback()`.
- [ ] Export class, `defineMi<Name>`, and all public TypeScript types from `packages/elements/src/index.ts` (or `packages/charts/src/index.ts`) and register inside `registerMimasElements()` / `registerMimasCharts()`.

## Step 2: Angular 19+ Wrapper (`packages/angular`)
- [ ] Create/update standalone component in `packages/angular/src/lib/components/` with `schemas: [CUSTOM_ELEMENTS_SCHEMA]`.
- [ ] Call `defineMi<Name>()` inside the component module/constructor (SSR-safe).
- [ ] Forward all `@Input()` attributes/properties and `@Output()` event emitters with full TypeScript types.
- [ ] If the component holds a user-editable form value, implement **`ControlValueAccessor`** (`NG_VALUE_ACCESSOR` provider, `writeValue`, `registerOnChange`, `registerOnTouched`, `setDisabledState`) so both `[(ngModel)]` and Reactive Forms (`formControlName`) work natively!
- [ ] Export from `packages/angular/src/public-api.ts`.

## Step 3: React 18/19 Wrapper (`packages/react`)
- [ ] Create/update `React.forwardRef` wrapper in `packages/react/src/components/`.
- [ ] Sync complex object/array/boolean properties onto the underlying DOM element via `useEffect` / ref assignment (because React 18 stringifies non-primitive props on custom elements).
- [ ] Attach typed `addEventListener` listeners for `mi-*` custom events mapped to idiomatic React callbacks (`onMiChange`, `onChange`, etc.) and clean them up on unmount.
- [ ] Export component and prop types from `packages/react/src/index.ts`.

## Step 4: Vue 3 Wrapper (`packages/vue`)
- [ ] Create/update `defineComponent` wrapper in `packages/vue/src/components/`.
- [ ] Use Vue `h('mi-<name>', { ... })` with `'.propName'` prefix for JS objects/arrays when needed, and bind `modelValue` + `emit('update:modelValue', ...)` for native `v-model` on form controls.
- [ ] Export from `packages/vue/src/index.ts` and register in `MimasVue` plugin if applicable.

## Step 5: VitePress Documentation (`apps/docs`)
- [ ] Add/update component doc page in `apps/docs/components/<category>.md` (and link it in `apps/docs/.vitepress/config.ts` sidebar + `MiLandingHome.vue` Constellation Gallery if it's a new page/component).
- [ ] Include interactive `<MiDemoCard>` playground(s) demonstrating real states (variants, disabled, error, mobile preview where applicable).
- [ ] Remember Mistake #10 & #15:
  - No blank lines before 4-space-indented HTML inside Markdown.
  - Use Vue `:items.prop="..."` / `:data.prop="..."` (never `.items="..."`) in Markdown templates.
- [ ] Add complete, runnable, copy-paste multi-framework snippets (`angularHtml`, `angularTs`, `angularCss`, `reactTsx`, `reactCss`, `vueSfc`) to `apps/docs/.vitepress/theme/snippets.ts` and render `<MiCodeShowcase :snippets="SNIPPETS.<key>" />` under a **"Try It Practically"** section.
- [ ] Document the full Props / Events / Slots / CSS Parts / CSS Tokens API table.

## Step 6: Three Framework Sandboxes (`apps/sandbox-*`)
- [ ] Add a live interactive usage of the new component/feature in:
  - `apps/sandbox-angular/src/app.component.ts` (ensure every imported component is actually rendered in the template so `ngc` emits `0` `TS-998113` warnings!)
  - `apps/sandbox-react/src/App.tsx`
  - `apps/sandbox-vue/src/App.vue`

## Step 7: Build & Typecheck Gate
- [ ] Run `npm run build:all` → verify `11/11` pass with `0` errors and `0` Angular template warnings.
- [ ] Run `npm run typecheck` → verify `18/18` pass (`tsc`, `ngc`, `vue-tsc`).

## Step 8: Browser & Theme Sanity Check
- [ ] Verify in Light mode AND Dark mode across at least 2 accent presets (`mimas` + `cyan`/`earth`).
- [ ] Verify keyboard navigation (`Tab`, `Enter`, `Space`, `Escape`, Arrows) and `375px` mobile viewport.

## Step 9: Obsidian Vault Sync
- [ ] Update `c:\devCoding\component-lib\01-Sessions\LATEST.md` inventory count and status.
- [ ] Log any newly discovered pitfalls to `06-Mistakes/MISTAKES-INDEX.md` and reusable architecture insights to `05-Learnings/`.
