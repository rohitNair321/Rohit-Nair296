# `@mimas-ui/charts`

> **10 reactive Apache ECharts (Apache 2.0) Web Components** for **Mimas UI** — automatically reactive to `--mi-*` theme tokens, Light/Dark mode switches, and container resizes.

## Install

```bash
npm install @mimas-ui/tokens@beta @mimas-ui/charts@beta
```

## Included Charts

- `<mi-bar-blocks-chart>` — Segmented orbital bar blocks
- `<mi-glow-area-chart>` — Multi-series glowing area chart
- `<mi-radial-score-chart>` — Radial KPI score ring
- `<mi-radar-chart>` — Multi-axis skill & benchmark radar
- `<mi-pie-chart>` — Pie, Donut & Nightingale Rose chart
- `<mi-candlestick-chart>` — Financial OHLC candlestick with moving average
- `<mi-line-chart>` — Multi-series line chart with benchmark line
- `<mi-bar-chart>` — Grouped & stacked bar chart
- `<mi-activity-rings-chart>` — Concentric activity rings
- `<mi-sparkline-chart>` — Compact trend sparkline

Every chart supports individual subpath imports (`@mimas-ui/charts/bar-blocks`, `@mimas-ui/charts/radar`, etc.) and cleans up ECharts instances, `ResizeObserver`, and `MutationObserver` on disconnect.

## License

MIT © 2026 Rohit Nair (Mimas UI) · [GitHub](https://github.com/rohitNair321/Rohit-Nair296)
