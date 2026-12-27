# `@mimas-ui/tokens`

> **Build interfaces in orbit.** Zero-override CSS `@layer` design tokens and WCAG 2.2 AA Light/Dark themes for **Mimas UI**.

## Install

```bash
npm install @mimas-ui/tokens@beta
```

## Usage

Import once in your app's global stylesheet (`styles.scss`, `main.css`, or `main.tsx`):

```css
@import '@mimas-ui/tokens';
```

All Mimas tokens live inside `@layer mi-tokens`, so any unlayered `:root` variables in your host app override them automatically with **zero `!important`**.

### Light / Dark Modes & Accent Presets

- Dark mode activates automatically on `.dark`, `[data-mi-mode="dark"]`, or `[data-mi-theme="dark"]`.
- Built-in accent presets (`data-mi-preset`): `mimas` (default), `blue`, `cyan`, `earth`, `plum`.
- Bootstrap/sticky-shell safe overlay z-index defaults (`1100–1700`): `--mi-z-dropdown`, `--mi-z-tooltip`, `--mi-z-popover`, `--mi-z-drawer`, `--mi-z-dialog`, `--mi-z-alert`, `--mi-z-toast`.

## License

MIT © 2026 Rohit Nair (Mimas UI) · [GitHub](https://github.com/rohitNair321/Rohit-Nair296)
