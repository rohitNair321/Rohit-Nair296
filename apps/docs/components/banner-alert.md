<script setup lang="ts">
import { SNIPPETS } from '../.vitepress/theme/snippets';
</script>

# Inline Banner Alert (`<mi-banner-alert>`)

Non-modal inline alert banners for status feedback, form summaries, and system notices — with `soft`, `accent`, and `solid` styles, WCAG 2.2 AA contrast tokens, action button slot, and optional dismiss `×`.

## Live Playground

<MiDemoCard title="Inline Alert Variants & Styles" show-controls>
<div style="display:grid;gap:12px;width:100%;">
<mi-banner-alert variant="info" appearance="soft" title="Mimas UI v0.2.0 Ready" message="All components run natively in Angular 19, React 19, Vue 3, and plain HTML." dismissible />
<mi-banner-alert variant="success" appearance="accent" title="Build Verified" message="11/11 packages built and 18/18 strict TypeScript checks passed." />
<mi-banner-alert variant="warning" appearance="accent" title="Quota Notice" message="You have used 85% of your demo API requests this hour.">
<mi-button slot="action" size="sm" variant="outline">Inspect Usage</mi-button>
</mi-banner-alert>
<mi-banner-alert variant="danger" appearance="solid" title="Connection Interrupted" message="Retrying connection to the companion API server..." dismissible />
</div>
</MiDemoCard>

## Try It Practically

<MiCodeShowcase component-name="Inline Banner Alert (<mi-banner-alert>)" :snippets="SNIPPETS.bannerAlert" />

## API Reference

| Prop / Slot | Type | Default | Description |
|---|---|---|---|
| `variant` | `'info' \| 'success' \| 'warning' \| 'danger' \| 'neutral'` | `'info'` | Semantic alert tone |
| `appearance` | `'soft' \| 'accent' \| 'solid'` | `'soft'` | Soft tint, left accent bar, or high-emphasis solid fill |
| `title` / `message` | `string` | `''` | Alert heading and body copy |
| `dismissible` | `boolean` | `false` | Renders dismiss `×` button firing `mi-dismiss` |
| Slots | default, `action` | — | Optional body markup and trailing action controls |
