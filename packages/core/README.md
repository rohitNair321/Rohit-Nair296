# `@mimas-ui/core`

> Framework-agnostic runtime utilities for **Mimas UI** — ThemeController, zero-asset Web Audio sound synth, focus trapping, and URL sanitization.

## Install

```bash
npm install @mimas-ui/core@beta
```

## Highlights

- **`getMimasTheme()`** — Sync Light/Dark modes (`light | dark | system`) and accent presets (`mimas | blue | cyan | earth | plum`).
- **`playMimasSound(type)`** — Zero-asset procedural Web Audio UI chimes (`<2 KB`), respecting `prefers-reduced-motion` and mute state (`setMimasSoundMuted`).
- **`createFocusTrap(container)`** — Accessible modal/drawer keyboard focus management.
- **`sanitizeUrl(raw, options)`** — Blocks `javascript:`, `vbscript:`, protocol-relative, and unsafe `data:` URLs.
- **SSR-Safe & Tree-Shakable** (`"sideEffects": false`, zero runtime dependencies).

## License

MIT © 2026 Rohit Nair (Mimas UI) · [GitHub](https://github.com/rohitNair321/Rohit-Nair296)
