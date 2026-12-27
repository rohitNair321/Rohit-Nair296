# Mimas UI

> **Build interfaces in orbit.**  
> A lightweight, zero-override, cross-framework UI component library for **Angular**, **React**, **Vue**, and **Vanilla HTML** — powered by CSS Cascade Layers (`@layer`), semantic design tokens, and browser-native Web Components (`Lit`).

---

## Why Mimas UI?

- **One Core, Native Everywhere:** Write interaction logic, accessibility (WCAG 2.2 AA), animations, and sound synthesis once — consume natively in Angular, React, Vue, or plain HTML.
- **Zero `!important` CSS Wars:** All library styles live inside `@layer mi-reset, mi-tokens, mi-components`. Use Mimas's cosmic light/dark design system out of the box, OR override any style/token from your own Tailwind, Bootstrap, or SCSS project effortlessly.
- **Modular & Lightweight:** Import only what you need (`@mimas-ui/tokens`, `@mimas-ui/core`, `@mimas-ui/elements`, `@mimas-ui/angular`, `@mimas-ui/react`).

---

## Monorepo Architecture

```text
packages/
├── tokens/      @mimas-ui/tokens   — CSS @layer design tokens & 5 WCAG-audited light/dark themes
├── core/        @mimas-ui/core     — Pure TS ThemeController, Web Audio sound synth, a11y helpers
├── elements/    @mimas-ui/elements — Lit Light-DOM Web Components (<mi-button>, ...)
├── angular/     @mimas-ui/angular  — Standalone Angular 19+ wrappers & form bindings
└── react/       @mimas-ui/react    — Typed React 18/19 JSX wrappers & hooks

apps/
├── docs/            Interactive VitePress showcase & live playground
├── sandbox-angular/ Angular 19 verification app
└── sandbox-react/   React 19 verification app

server/              Optional Express 5 companion API (Docs demo mode, feedback, future Pro/AI API)
```

---

## Quick Start (Local Development)

```bash
# Install all workspace dependencies
npm install

# Build all library packages in dependency order
npm run build

# Start interactive documentation showcase
npm run docs:dev

# Run React sandbox
npm run dev:react

# Run Angular sandbox
npm run dev:angular
```

---

## License

Core packages are MIT licensed.
