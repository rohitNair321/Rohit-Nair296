<script setup lang="ts">
import { SNIPPETS } from '../.vitepress/theme/snippets';
</script>

# Hover Card (`<mi-hover-card>`)

Rich interactive detail popup revealed when hovering or keyboard-focusing a trigger element. Includes a cursor-safe delay bridge so users can smoothly move into the card and click buttons or links inside it.

## Live Playground

<MiDemoCard title="Hover Over the Profile or Metric Chip" show-controls>
<div style="display:flex;flex-wrap:wrap;gap:28px;align-items:center;padding:18px 0;">
<mi-hover-card placement="bottom" width="300px">
<span style="display:inline-flex;align-items:center;gap:8px;padding:6px 12px;border-radius:999px;border:1px solid var(--mi-border);background:var(--mi-surface);">
<mi-avatar name="Rohit Nair" size="xs" status="online" />
<strong>@rohitnair</strong>
</span>
<div slot="content">
<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
<mi-avatar name="Rohit Nair" size="md" status="online" />
<div>
<div style="font-weight:700;">Rohit Nair</div>
<div style="font-size:12px;color:var(--mi-text-muted);">Creator · Mimas UI</div>
</div>
</div>
<p style="margin:0 0 10px;font-size:13px;color:var(--mi-text-secondary);">Engineering zero-override cross-framework UI primitives for Angular 19, React 19, and Vue 3.</p>
<mi-badge variant="success" pulse>58 Components Live</mi-badge>
</div>
</mi-hover-card>

<mi-hover-card placement="top" width="270px">
<mi-badge variant="primary" appearance="outline">Hover for Package Stats</mi-badge>
<div slot="content">
<div style="font-weight:700;margin-bottom:4px;">@mimas-ui/charts</div>
<div style="font-size:12px;color:var(--mi-text-muted);margin-bottom:8px;">Apache ECharts · 20.6 kB gzipped</div>
<div style="display:flex;gap:6px;">
<mi-badge variant="success" size="sm">Apache 2.0</mi-badge>
<mi-badge variant="info" size="sm">Tree-Shaken</mi-badge>
</div>
</div>
</mi-hover-card>
</div>
</MiDemoCard>

## Try It Practically

<MiCodeShowcase component-name="Hover Card (<mi-hover-card>)" :snippets="SNIPPETS.hoverCard" />

## API Reference

| Prop / Slot | Type | Default | Description |
|---|---|---|---|
| `placement` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'bottom'` | Preferred popup position (auto-flips & clamps inside the viewport) |
| `width` | `string` | `'290px'` | Max card width (automatically clamped to `calc(100vw - 16px)` on mobile) |
| `open-delay` / `close-delay` | `number` | `160` / `200` | Delay in milliseconds for smooth cursor bridging |
| `open-on-focus` (`openOnFocus`) | `boolean` | `true` | Opens card on keyboard focus; set `false` for hover-only behavior |
| `disable-on-touch` (`disableOnTouch`) | `boolean` | `true` | Prevents sticky-open cards when tapping triggers on touchscreens |
| Events | `mi-open-change` | — | Fires `{ open: boolean }` whenever the card opens or closes |
| Slots | default, `content` | — | Trigger element & rich popup content |
| CSS Variable | `--mi-z-popover` | `1300` | Stack order token |
