<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { setMimasSoundMuted, type MimasPresetId } from '@mimas-ui/core';
import { miAlert, miToast } from '@mimas-ui/elements';
import { HOME_QUICKSTART_CODE } from '../snippets';

const activePreset = ref<MimasPresetId>('mimas');
const soundOn = ref<boolean>(true);
const livePulse = ref<boolean>(true);
const timeframe = ref<'weekly' | 'sprint'>('weekly');
const commandTab = ref<string>('controls');
const galleryFilter = ref<string>('all');
const installCopied = ref<boolean>(false);

const healthScore = ref<number>(96);
const selectedTarget = ref<string>('angular');
const activeBarNote = ref<string>('Click any Bar Block column to fire a live telemetry toast');

const presets: Array<{ id: MimasPresetId; label: string; color: string; glow: string }> = [
  { id: 'mimas', label: 'Mimas Violet', color: '#7C3AED', glow: 'rgba(124, 58, 237, 0.45)' },
  { id: 'blue', label: 'Deep Ocean', color: '#2563EB', glow: 'rgba(37, 99, 235, 0.45)' },
  { id: 'cyan', label: 'Glacial Cyan', color: '#0891B2', glow: 'rgba(8, 145, 178, 0.45)' },
  { id: 'earth', label: 'Orbital Sage', color: '#059669', glow: 'rgba(5, 150, 105, 0.45)' },
  { id: 'plum', label: 'Nebula Plum', color: '#A21CAF', glow: 'rgba(162, 28, 175, 0.45)' },
];

const weeklyBars = ref([
  { label: 'Mon', value: 48 },
  { label: 'Tue', value: 74 },
  { label: 'Wed', value: 62 },
  { label: 'Thu', value: 94 },
  { label: 'Fri', value: 82 },
  { label: 'Sat', value: 69 },
  { label: 'Sun', value: 58 },
]);

const sprintBars = [
  { label: 'S0', value: 18 },
  { label: 'S1A', value: 36 },
  { label: 'S1B', value: 58 },
  { label: 'S1C', value: 76 },
  { label: 'S1D', value: 88 },
  { label: 'S2', value: 98 },
];

const roleOptions = [
  { value: 'angular', label: 'Angular 19+', description: 'Standalone proxy · ControlValueAccessor', badge: 'Ivy' },
  { value: 'react', label: 'React 18 / 19', description: 'Typed forwardRef JSX wrappers', badge: 'ESM' },
  { value: 'vue', label: 'Vue 3', description: 'Native v-model + MimasVue plugin', badge: 'SFC' },
];

const commandTabs = [
  { id: 'controls', label: 'Controls' },
  { id: 'feed', label: 'Live Feed', badge: '3' },
];

const telemetryColumns = [
  { key: 'package', label: 'Package', type: 'code' },
  { key: 'items', label: 'Exports', sortable: true },
  { key: 'status', label: 'Status', type: 'badge', sortable: true },
  { key: 'size', label: 'Gzip', type: 'number', suffix: ' kB', align: 'right', sortable: true },
  { key: 'parity', label: 'Parity', type: 'progress', align: 'right' },
];

const telemetryRows = [
  { id: '1', package: '@mimas-ui/tokens', items: 'CSS @layer + 5 Presets', status: 'stable', size: 3.3, parity: 100 },
  { id: '2', package: '@mimas-ui/core', items: 'Theme + Web Audio + Focus', status: 'stable', size: 7.1, parity: 100 },
  { id: '3', package: '@mimas-ui/elements', items: '18 Lit Web Components', status: 'stable', size: 86.3, parity: 100 },
  { id: '4', package: '@mimas-ui/charts', items: '4 Apache ECharts Widgets', status: 'stable', size: 20.6, parity: 100 },
  { id: '5', package: '@mimas-ui/angular', items: '21 Ivy Partial Wrappers', status: 'stable', size: 23.1, parity: 100 },
  { id: '6', package: '@mimas-ui/react', items: '21 React 18/19 Wrappers', status: 'stable', size: 16.4, parity: 100 },
  { id: '7', package: '@mimas-ui/vue', items: '21 Vue 3 v-model Wrappers', status: 'stable', size: 13.0, parity: 100 },
];

const liveEvents = ref([
  { id: 1, title: 'Bar Blocks Chart hydrated', meta: 'Apache ECharts · 20.6 kB', tone: 'success' },
  { id: 2, title: 'Vue 3 Sandbox verified', meta: 'vue-tsc · 0 errors', tone: 'primary' },
  { id: 3, title: 'WCAG 2.2 AA tokens active', meta: 'Light & Dark contrast >= 4.5:1', tone: 'info' },
]);

interface GalleryItem {
  id: string;
  title: string;
  desc: string;
  category: 'charts' | 'data' | 'forms' | 'overlays' | 'layout';
  link: string;
  badge: string;
}

const galleryItems: GalleryItem[] = [
  { id: 'bar-blocks', title: '10 Signature ECharts', desc: 'Bar Blocks, Stock Candlestick, Pie/Donut/Rose, Activity Rings & Sparklines.', category: 'charts', link: '/components/charts', badge: '10 Charts' },
  { id: 'data-table', title: 'Enterprise Data Grid', desc: 'Sticky headers, pinned left/right columns, inline sparklines, tree hierarchy & CSV export.', category: 'data', link: '/components/table', badge: 'Pro Grid' },
  { id: 'select', title: 'Searchable Select', desc: 'Keyboard-navigable 2-line options with badges and zero clip overflow.', category: 'forms', link: '/components/select', badge: 'CVA + v-model' },
  { id: 'sweet-alert', title: 'Sound SweetAlert & Toast', desc: 'Imperative Promise dialogs & countdown toasts with <2KB Web Audio.', category: 'overlays', link: '/components/alert', badge: 'Web Audio' },
  { id: 'tabs', title: 'Sliding Indicator Tabs', desc: 'Smooth ResizeObserver-synced pill & underline tabs with arrow nav.', category: 'layout', link: '/components/tabs', badge: 'Motion' },
  { id: 'loading', title: '8 Spinners & 9 Mobile Skeletons', desc: 'Ring, Orbit, Cube, Wave, DNA + container-query Mobile Feed/Chat/KPI/Kanban.', category: 'layout', link: '/components/loading', badge: '@container' },
  { id: 'button', title: 'Button & Live Workbench', desc: '7 variants (incl. Cancel & Danger), loading state, ::part(base) CSS.', category: 'forms', link: '/components/button', badge: 'Zero !important' },
  { id: 'dialog', title: 'Corner Dialog & 4-Side Drawer', desc: '7-position corner modals plus Left/Right/Top/Bottom slide-over sheets.', category: 'overlays', link: '/components/drawer', badge: 'Overlays' },
  { id: 'hover-card', title: 'Hover Card & Banner Alert', desc: 'Cursor-safe rich detail popups on hover + inline dismissible status alerts.', category: 'overlays', link: '/components/hover-card', badge: 'Interactive' },
  { id: 'pagination', title: 'Standalone Pagination', desc: 'Reusable smart-ellipsis pager with page-size picker for cards & tables.', category: 'data', link: '/components/pagination', badge: 'Pager' },
  { id: 'icon-avatar', title: '38 Icons & Profile Avatars', desc: 'Zero-dependency SVG icons (profile, settings, login, lock) + presence avatars.', category: 'layout', link: '/components/icon-avatar', badge: 'Identity' },
  { id: 'auth-inputs', title: 'OTP & Password Strength', desc: '6-digit pasteable OTP input + 4-bar password strength meter & generator.', category: 'forms', link: '/components/auth-inputs', badge: 'Security' },
  { id: 'slider-upload', title: 'Slider, File Upload & Tags', desc: 'Range slider, drag-and-drop uploader, multi-tag chips & button groups.', category: 'forms', link: '/components/slider-upload', badge: 'Inputs' },
];

const filteredGallery = computed(() =>
  galleryFilter.value === 'all'
    ? galleryItems
    : galleryItems.filter((item) => item.category === galleryFilter.value)
);

const aiCodeTab = ref<'angular' | 'react' | 'vue'>('angular');
const aiCodeMap = HOME_QUICKSTART_CODE;

let pulseTimer: number | null = null;

onMounted(() => {
  const prefersReduced =
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    livePulse.value = false;
    return;
  }

  pulseTimer = window.setInterval(() => {
    if (!livePulse.value) return;
    const next = weeklyBars.value.map((d, idx) => {
      if (idx !== 3 && idx !== 4) return d;
      const delta = Math.round((Math.random() - 0.45) * 6);
      return { ...d, value: Math.max(45, Math.min(98, d.value + delta)) };
    });
    weeklyBars.value = next;
  }, 3600);
});

onBeforeUnmount(() => {
  if (pulseTimer !== null) {
    window.clearInterval(pulseTimer);
    pulseTimer = null;
  }
});

function selectPreset(id: MimasPresetId): void {
  activePreset.value = id;
}

function toggleSound(): void {
  soundOn.value = !soundOn.value;
  setMimasSoundMuted(!soundOn.value);
}

function onBarClick(e: CustomEvent<{ name?: string; value?: number }>): void {
  const label = e.detail?.name ?? 'Column';
  const val = e.detail?.value ?? 0;
  activeBarNote.value = `Telemetry point selected: ${label} (${val}k runs)`;
  miToast.info(`Telemetry: ${label}`, `${val}k cross-framework renders recorded.`, { sound: soundOn.value });
}

async function triggerOrbitalAlert(): Promise<void> {
  const ok = await miAlert({
    variant: 'success',
    title: 'Mimas UI Telemetry Ready',
    message: 'One Lit Web Component core powering Angular 19, React 19, Vue 3 & HTML.',
    confirmText: 'Fire Sound Toast',
    cancelText: 'Close',
    showCancel: true,
    sound: soundOn.value,
  });
  if (ok) {
    miToast.success('Orbit Synchronized', `Active theme preset: ${activePreset.value}`, { sound: soundOn.value });
  }
}

async function copyInstall(): Promise<void> {
  if (typeof navigator === 'undefined' || !navigator.clipboard) return;
  await navigator.clipboard.writeText('npm install @mimas-ui/tokens @mimas-ui/elements @mimas-ui/charts');
  installCopied.value = true;
  setTimeout(() => (installCopied.value = false), 1500);
}
</script>

<template>
  <div class="mi-landing" :data-mi-preset="activePreset">
    <!-- Atmospheric Orbital Backdrop (adapts seamlessly to Light & Dark) -->
    <div class="mi-orbital-backdrop" aria-hidden="true">
      <div class="mi-beam mi-beam--left"></div>
      <div class="mi-beam mi-beam--center"></div>
      <div class="mi-beam mi-beam--right"></div>
      <svg class="mi-orbit-rings" viewBox="0 0 1200 420" fill="none" preserveAspectRatio="xMidYMin slice">
        <ellipse cx="600" cy="40" rx="520" ry="185" stroke="currentColor" stroke-dasharray="4 8" stroke-opacity="0.14" />
        <ellipse cx="600" cy="40" rx="360" ry="128" stroke="currentColor" stroke-opacity="0.11" />
        <circle cx="958" cy="112" r="4.5" fill="var(--mi-accent, #38BDF8)" />
        <circle cx="244" cy="116" r="3.5" fill="var(--mi-primary, #7C3AED)" />
      </svg>
    </div>

    <!-- HERO SECTION -->
    <section class="mi-hero-section">
      <a class="mi-release-pill" href="/components/charts">
        <span class="mi-release-dot" aria-hidden="true"></span>
        <span>v0.2.0 Live · 40 Components · 10 Apache ECharts · Angular · React · Vue 3</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M5 12h14M13 5l7 7-7 7" />
        </svg>
      </a>

      <h1 class="mi-hero-title">
        One Component Orbit.<br />
        <span class="mi-hero-gradient">Native in Every Framework.</span>
      </h1>

      <p class="mi-hero-subtitle">
        Zero-override UI components, Apache ECharts data visualizations, and tactile Web Audio feedback — engineered once in strict TypeScript for Angular 19, React 19, Vue 3, and plain HTML.
      </p>

      <div class="mi-hero-actions">
        <a class="mi-cta mi-cta--primary" href="/guide/getting-started">
          <span>Start Building Free</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </a>
        <a class="mi-cta mi-cta--ghost" href="/components/charts">
          <span>Explore Charts &amp; Grid</span>
        </a>
        <button type="button" class="mi-install-pill" @click="copyInstall">
          <code>npm i @mimas-ui/elements</code>
          <span class="mi-install-badge">{{ installCopied ? 'Copied' : 'Copy' }}</span>
        </button>
      </div>

      <!-- Framework Parity Ribbon (Crisp SVGs, zero emoji) -->
      <div class="mi-stack-ribbon">
        <span class="mi-stack-chip">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><polygon points="12 2 22 7 19 19 12 22 5 19 2 7 12 2" /></svg>
          Angular 19+ <em>Ivy Partial</em>
        </span>
        <span class="mi-stack-chip">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="2.5" /><ellipse cx="12" cy="12" rx="10" ry="4" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" /></svg>
          React 18 / 19 <em>forwardRef</em>
        </span>
        <span class="mi-stack-chip">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 4l10 17L22 4h-4l-6 10L6 4H2z" /></svg>
          Vue 3 <em>Native v-model</em>
        </span>
        <span class="mi-stack-chip">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 17l6-6 4 4 8-8" /><path d="M17 7h4v4" /></svg>
          Apache ECharts <em>Apache 2.0</em>
        </span>
        <span class="mi-stack-chip">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 10h18M9 4v16" /></svg>
          CSS @layer <em>Zero !important</em>
        </span>
      </div>
    </section>

    <!-- LIVE INTERACTIVE ORBITAL TELEMETRY DECK -->
    <section class="mi-telemetry-section" aria-label="Interactive Mimas UI Live Telemetry Deck">
      <div class="mi-telemetry-grid">
        <!-- Card 1: Bar Blocks Live Telemetry -->
        <article class="mi-deck-card mi-deck-card--wide">
          <header class="mi-deck-card__head">
            <div>
              <div class="mi-deck-eyebrow">LIVE CHART · @mimas-ui/charts</div>
              <h2 class="mi-deck-title">Segmented Bar Blocks</h2>
            </div>
            <div class="mi-deck-actions">
              <mi-button size="sm" :variant="timeframe === 'weekly' ? 'primary' : 'secondary'" @mi-click="timeframe = 'weekly'">Weekly</mi-button>
              <mi-button size="sm" :variant="timeframe === 'sprint' ? 'primary' : 'secondary'" @mi-click="timeframe = 'sprint'">Sprint</mi-button>
            </div>
          </header>

          <mi-bar-blocks-chart
            :data.prop="timeframe === 'weekly' ? weeklyBars : sprintBars"
            unit="k"
            height="240px"
            @mi-point-click="onBarClick"
          />
          <div class="mi-deck-footnote">{{ activeBarNote }}</div>
        </article>

        <!-- Card 2: Radial Health Score + Scrubber -->
        <article class="mi-deck-card">
          <header class="mi-deck-card__head">
            <div>
              <div class="mi-deck-eyebrow">ORBITAL HEALTH</div>
              <h2 class="mi-deck-title">System Readiness</h2>
            </div>
            <mi-badge variant="success" pulse>WCAG AA</mi-badge>
          </header>

          <mi-radial-score-chart
            :value="healthScore"
            label="Audit Score"
            variant="primary"
            height="196px"
          />

          <div class="mi-scrubber-row">
            <label for="mi-hero-score">Live value: <strong>{{ healthScore }}%</strong></label>
            <input id="mi-hero-score" v-model.number="healthScore" type="range" min="25" max="100" />
          </div>

          <div class="mi-stat-rows">
            <div class="mi-stat-row"><span>Token Cascade</span><strong>@layer</strong></div>
            <div class="mi-stat-row"><span>Web Audio Engine</span><strong>&lt;2 kB</strong></div>
          </div>
        </article>

        <!-- Card 3: Interactive Controls & Live Activity -->
        <article class="mi-deck-card">
          <header class="mi-deck-card__head">
            <div>
              <div class="mi-deck-eyebrow">INTERACTIVE PRIMITIVES</div>
              <h2 class="mi-deck-title">Live Controls</h2>
            </div>
          </header>

          <mi-tabs
            variant="pill"
            :tabs.prop="commandTabs"
            :value="commandTab"
            @mi-change="commandTab = $event.detail.value"
          >
            <div slot="panel-controls" class="mi-deck-stack">
              <mi-select
                label="Target Adapter"
                :options.prop="roleOptions"
                :value="selectedTarget"
                searchable
                @mi-change="selectedTarget = $event.detail.value"
              />
              <mi-switch
                label="Tactile Web Audio"
                :checked="soundOn"
                sound
                @mi-change="toggleSound"
              />
              <div class="mi-deck-btn-row">
                <mi-button size="sm" variant="primary" :sound="soundOn" @mi-click="triggerOrbitalAlert">
                  Test SweetAlert
                </mi-button>
                <mi-button
                  size="sm"
                  variant="soft"
                  :sound="soundOn"
                  @mi-click="miToast.success('Toast Fired', `Preset: ${activePreset}`, { sound: soundOn })"
                >
                  Fire Toast
                </mi-button>
              </div>
            </div>

            <div slot="panel-feed" class="mi-feed-list">
              <div v-for="ev in liveEvents" :key="ev.id" class="mi-feed-item">
                <mi-badge :variant="ev.tone" dot>{{ ev.tone }}</mi-badge>
                <div>
                  <div class="mi-feed-item__title">{{ ev.title }}</div>
                  <div class="mi-feed-item__meta">{{ ev.meta }}</div>
                </div>
              </div>
            </div>
          </mi-tabs>
        </article>

        <!-- Card 4: Live Package Telemetry Table -->
        <article class="mi-deck-card mi-deck-card--wide">
          <header class="mi-deck-card__head">
            <div>
              <div class="mi-deck-eyebrow">DATA GRID · &lt;mi-table&gt;</div>
              <h2 class="mi-deck-title">Live Package Matrix</h2>
            </div>
            <a class="mi-inline-link" href="/components/table">Open Full Grid Docs →</a>
          </header>

          <mi-table
            :columns.prop="telemetryColumns"
            :rows.prop="telemetryRows"
            :pageSize="4"
            compact
            striped
            searchPlaceholder="Filter packages (e.g. charts, vue, angular)..."
          />
        </article>
      </div>

      <!-- FLOATING ORBITAL THEME DOCK -->
      <div class="mi-theme-dock" role="toolbar" aria-label="Live orbital theme switcher">
        <span class="mi-theme-dock__label">Orbital Theme</span>
        <div class="mi-orb-group">
          <button
            v-for="p in presets"
            :key="p.id"
            type="button"
            class="mi-color-orb"
            :class="{ 'is-active': activePreset === p.id }"
            :style="{ '--orb-color': p.color, '--orb-glow': p.glow }"
            :title="p.label"
            :aria-label="`Switch theme preset to ${p.label}`"
            :aria-pressed="activePreset === p.id"
            @click="selectPreset(p.id)"
          ></button>
        </div>
        <span class="mi-theme-dock__divider" aria-hidden="true"></span>
        <button
          type="button"
          class="mi-dock-toggle"
          :class="{ 'is-active': livePulse }"
          @click="livePulse = !livePulse"
        >
          <span class="mi-pulse-dot" :class="{ 'is-live': livePulse }" aria-hidden="true"></span>
          <span>{{ livePulse ? 'Live Pulse' : 'Paused' }}</span>
        </button>
        <button
          type="button"
          class="mi-dock-toggle"
          :class="{ 'is-active': soundOn }"
          @click="toggleSound"
        >
          <span>{{ soundOn ? 'Sound ON' : 'Muted' }}</span>
        </button>
      </div>
    </section>

    <!-- CONSTELLATION VISUAL COMPONENT BENTO GALLERY -->
    <section class="mi-gallery-section">
      <div class="mi-section-head">
        <div>
          <div class="mi-deck-eyebrow">CONSTELLATION CATALOG</div>
          <h2 class="mi-section-title">Explore Live Components</h2>
          <p class="mi-section-desc">
            Every component ships with Angular 19, React 19, Vue 3, and HTML examples you can copy and try practically right away.
          </p>
        </div>

        <div class="mi-filter-bar" role="tablist" aria-label="Filter component gallery">
          <button
            v-for="cat in ['all', 'charts', 'data', 'forms', 'overlays', 'layout']"
            :key="cat"
            type="button"
            class="mi-filter-pill"
            :class="{ 'is-active': galleryFilter === cat }"
            @click="galleryFilter = cat"
          >
            {{ cat }}
          </button>
        </div>
      </div>

      <div class="mi-bento-grid">
        <a
          v-for="item in filteredGallery"
          :key="item.id"
          class="mi-bento-card"
          :href="item.link"
        >
          <div class="mi-bento-card__preview" aria-hidden="true">
            <template v-if="item.id === 'bar-blocks'">
              <div class="mi-mini-bars">
                <span style="height: 36%"></span>
                <span style="height: 68%"></span>
                <span style="height: 52%"></span>
                <span style="height: 92%"></span>
                <span style="height: 76%"></span>
              </div>
            </template>
            <template v-else-if="item.id === 'data-table'">
              <div class="mi-mini-grid">
                <div class="mi-mini-grid__row is-head"><span></span><span></span><span></span></div>
                <div class="mi-mini-grid__row"><span></span><span></span><span></span></div>
                <div class="mi-mini-grid__row"><span></span><span></span><span></span></div>
              </div>
            </template>
            <template v-else-if="item.id === 'select'">
              <div class="mi-mini-select">
                <div class="mi-mini-select__trigger">Searchable Select ▾</div>
                <div class="mi-mini-select__row is-hi"><span>Angular 19</span><em>Ivy</em></div>
                <div class="mi-mini-select__row"><span>React 19</span><em>ESM</em></div>
              </div>
            </template>
            <template v-else-if="item.id === 'sweet-alert'">
              <div class="mi-mini-alert">
                <span class="mi-mini-alert__halo">✓</span>
                <span>miAlert({ sound: true })</span>
              </div>
            </template>
            <template v-else-if="item.id === 'tabs'">
              <div class="mi-mini-tabs">
                <span class="is-on">Overview</span>
                <span>Tokens</span>
                <span>API</span>
              </div>
            </template>
            <template v-else-if="item.id === 'loading'">
              <div class="mi-mini-spinners">
                <mi-spinner type="orbit" size="sm" />
                <mi-spinner type="bars" size="sm" />
                <mi-spinner type="dots" size="sm" />
              </div>
            </template>
            <template v-else-if="item.id === 'button'">
              <div class="mi-mini-buttons">
                <span class="mb-p">Primary</span>
                <span class="mb-s">Soft</span>
                <span class="mb-c">Cancel</span>
              </div>
            </template>
            <template v-else-if="item.id === 'auth-inputs'">
              <div style="display:flex;gap:6px;">
                <span v-for="d in ['4','8','2','•','•','•']" :key="d" style="width:28px;height:34px;border-radius:7px;border:1px solid var(--mi-primary);background:var(--mi-surface);display:inline-flex;align-items:center;justify-content:center;font-family:var(--mi-font-mono);font-weight:700;font-size:13px;">{{ d }}</span>
              </div>
            </template>
            <template v-else-if="item.id === 'slider-upload'">
              <div style="display:flex;flex-direction:column;gap:8px;width:190px;">
                <div style="height:6px;border-radius:99px;background:linear-gradient(90deg, var(--mi-primary) 72%, var(--mi-border) 72%);"></div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  <mi-badge variant="primary" size="sm">TypeScript ×</mi-badge>
                  <mi-badge variant="info" size="sm">ECharts ×</mi-badge>
                </div>
              </div>
            </template>
            <template v-else-if="item.id === 'icon-avatar'">
              <div style="display:flex;align-items:center;gap:12px;">
                <mi-avatar name="Rohit Nair" size="sm" status="online" />
                <mi-icon name="settings" :size="20" />
                <mi-icon name="login" :size="20" />
                <mi-icon name="shield" :size="20" />
              </div>
            </template>
            <template v-else-if="item.id === 'pagination'">
              <div class="mi-mini-tabs">
                <span>Prev</span>
                <span class="is-on">1</span>
                <span>2</span>
                <span>…</span>
                <span>12</span>
              </div>
            </template>
            <template v-else-if="item.id === 'hover-card'">
              <div class="mi-mini-dialog">
                <div class="mi-mini-dialog__head">Hover Detail Popup</div>
                <div class="mi-mini-dialog__line"></div>
              </div>
            </template>
            <template v-else>
              <div class="mi-mini-dialog">
                <div class="mi-mini-dialog__head">Focus-Trapped Sheet</div>
                <div class="mi-mini-dialog__line"></div>
                <div class="mi-mini-dialog__actions"><span>Cancel</span><span class="is-p">Confirm</span></div>
              </div>
            </template>
          </div>

          <div class="mi-bento-card__meta">
            <div class="mi-bento-card__top">
              <h3>{{ item.title }}</h3>
              <span class="mi-bento-badge">{{ item.badge }}</span>
            </div>
            <p>{{ item.desc }}</p>
          </div>
        </a>
      </div>
    </section>

    <!-- TRY IT PRACTICALLY ACROSS FRAMEWORKS -->
    <section class="mi-ai-section">
      <div class="mi-ai-card">
        <div class="mi-ai-copy">
          <div class="mi-deck-eyebrow">DEVELOPER EXPERIENCE</div>
          <h2 class="mi-section-title">One Consistent API. Drop-In Simplicity.</h2>
          <p class="mi-section-desc">
            Every Mimas component follows predictable prop names, standard events, and CSS <code>@layer</code> tokens — so whether you code by hand or share our docs link in VS Code, integrating components works cleanly on the first try.
          </p>
          <div class="mi-ai-checks">
            <span>Identical props &amp; events across Angular, React &amp; Vue</span>
            <span>Zero !important CSS override wars</span>
            <span>Try It Practically copy-paste examples on every page</span>
          </div>
        </div>

        <div class="mi-ai-codebox">
          <div class="mi-ai-tabs">
            <button
              v-for="tab in (['angular', 'react', 'vue'] as const)"
              :key="tab"
              type="button"
              class="mi-code-tab"
              :class="{ 'is-active': aiCodeTab === tab }"
              @click="aiCodeTab = tab"
            >
              {{ tab === 'vue' ? 'Vue 3' : tab.charAt(0).toUpperCase() + tab.slice(1) }}
            </button>
          </div>
          <pre class="mi-workbench__pre"><code>{{ aiCodeMap[aiCodeTab] }}</code></pre>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.mi-landing {
  position: relative;
  overflow-x: clip;
  padding: 28px 20px 84px;
  color: var(--mi-text);
  font-family: var(--mi-font-family);
}

/* Orbital Atmospheric Backdrop */
.mi-orbital-backdrop {
  position: absolute;
  inset: 0 0 auto 0;
  height: 540px;
  pointer-events: none;
  overflow: hidden;
  z-index: 0;
}

.mi-beam {
  position: absolute;
  top: -80px;
  width: 240px;
  height: 440px;
  filter: blur(78px);
  opacity: 0.22;
  border-radius: 999px;
}

.dark .mi-beam {
  opacity: 0.34;
}

.mi-beam--left {
  left: 16%;
  background: var(--mi-primary, #7C3AED);
}

.mi-beam--center {
  left: 50%;
  transform: translateX(-50%);
  width: 340px;
  background: linear-gradient(180deg, var(--mi-accent, #38BDF8), var(--mi-primary, #7C3AED));
}

.mi-beam--right {
  right: 16%;
  background: var(--mi-accent, #38BDF8);
}

.mi-orbit-rings {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  color: var(--mi-text);
}

/* Hero */
.mi-hero-section {
  position: relative;
  z-index: 1;
  max-width: 960px;
  margin: 20px auto 44px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.mi-release-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid var(--mi-border);
  background: var(--mi-glass-bg);
  backdrop-filter: blur(12px);
  color: var(--mi-text-secondary);
  font-size: 0.8125rem;
  font-weight: 500;
  text-decoration: none;
  transition: border-color 160ms ease, color 160ms ease;
}

.mi-release-pill:hover {
  border-color: var(--mi-primary);
  color: var(--mi-primary-text);
}

.mi-release-dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: var(--mi-success, #22C55E);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--mi-success, #22C55E) 22%, transparent);
}

.mi-hero-title {
  margin: 0;
  font-size: clamp(2.25rem, 5.2vw, 3.85rem);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.035em;
  color: var(--mi-text);
}

.mi-hero-gradient {
  background: linear-gradient(120deg, var(--mi-primary, #7C3AED) 10%, var(--mi-accent, #38BDF8) 92%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.mi-hero-subtitle {
  margin: 0;
  max-width: 680px;
  font-size: 1.0625rem;
  line-height: 1.6;
  color: var(--mi-text-muted);
}

.mi-hero-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 10px;
  margin-top: 4px;
}

.mi-cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 44px;
  padding: 0 20px;
  border-radius: 10px;
  font-size: 0.875rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  border: 1px solid transparent;
  transition: background-color 150ms ease, border-color 150ms ease, box-shadow 150ms ease;
}

.mi-cta--primary {
  background: var(--mi-primary, #7C3AED);
  color: #ffffff;
  box-shadow: 0 8px 24px var(--mi-primary-glow, rgba(124, 58, 237, 0.28));
}

.mi-cta--primary:hover {
  background: var(--mi-primary-hover, #6D28D9);
}

.mi-cta--ghost {
  background: var(--mi-surface);
  color: var(--mi-text);
  border-color: var(--mi-border);
}

.mi-cta--ghost:hover {
  border-color: var(--mi-primary);
  color: var(--mi-primary-text);
}

.mi-cta--ai {
  background: var(--mi-primary-soft);
  color: var(--mi-primary-text);
  border-color: color-mix(in srgb, var(--mi-primary) 35%, transparent);
}

.mi-cta--ai:hover {
  border-color: var(--mi-primary);
}

.mi-install-pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 44px;
  padding: 0 12px 0 16px;
  border-radius: 10px;
  border: 1px solid var(--mi-border);
  background: var(--mi-surface);
  color: var(--mi-text);
  cursor: pointer;
  font-family: var(--mi-font-mono);
  font-size: 0.8125rem;
}

.mi-install-pill:hover {
  border-color: var(--mi-primary);
}

.mi-install-badge {
  padding: 3px 8px;
  border-radius: 6px;
  background: var(--mi-surface-alt);
  color: var(--mi-text-muted);
  font-family: var(--mi-font-family);
  font-size: 0.72rem;
  font-weight: 600;
}

.mi-stack-ribbon {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px 14px;
  margin-top: 8px;
}

.mi-stack-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--mi-text-secondary);
}

.mi-stack-chip em {
  font-style: normal;
  font-size: 0.72rem;
  color: var(--mi-text-muted);
}

/* Telemetry Deck */
.mi-telemetry-section {
  position: relative;
  z-index: 1;
  max-width: 1220px;
  margin: 0 auto 72px;
}

.mi-telemetry-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

@media (max-width: 1024px) {
  .mi-telemetry-grid {
    grid-template-columns: 1fr;
  }
}

.mi-deck-card {
  border-radius: 18px;
  border: 1px solid var(--mi-border);
  background: var(--mi-glass-bg);
  backdrop-filter: blur(14px);
  padding: 20px;
  box-shadow: var(--mi-shadow-md);
  display: flex;
  flex-direction: column;
  gap: 14px;
  overflow: visible;
}

.mi-deck-card--wide {
  grid-column: span 2;
}

@media (max-width: 1024px) {
  .mi-deck-card--wide {
    grid-column: span 1;
  }
}

.mi-deck-card__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.mi-deck-eyebrow {
  font-family: var(--mi-font-mono);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--mi-primary-text);
  margin-bottom: 4px;
}

.mi-deck-title {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--mi-text);
  border: none;
  padding: 0;
}

.mi-deck-actions {
  display: flex;
  gap: 6px;
}

.mi-deck-footnote {
  font-family: var(--mi-font-mono);
  font-size: 0.74rem;
  color: var(--mi-text-muted);
}

.mi-scrubber-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 0.8rem;
  color: var(--mi-text-muted);
}

.mi-stat-rows {
  display: grid;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--mi-border);
}

.mi-stat-row {
  display: flex;
  justify-content: space-between;
  font-size: 0.8rem;
  color: var(--mi-text-muted);
}

.mi-stat-row strong {
  color: var(--mi-text);
  font-family: var(--mi-font-mono);
}

.mi-deck-stack {
  display: grid;
  gap: 14px;
  padding-top: 8px;
}

.mi-deck-btn-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.mi-feed-list {
  display: grid;
  gap: 10px;
  padding-top: 8px;
}

.mi-feed-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px;
  border-radius: 10px;
  border: 1px solid var(--mi-border);
  background: var(--mi-background);
}

.mi-feed-item__title {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--mi-text);
}

.mi-feed-item__meta {
  font-size: 0.72rem;
  color: var(--mi-text-muted);
  font-family: var(--mi-font-mono);
}

.mi-inline-link {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--mi-primary-text);
  text-decoration: none;
}

.mi-inline-link:hover {
  text-decoration: underline;
}

/* Floating Orbital Theme Dock */
.mi-theme-dock {
  margin: 22px auto 0;
  width: fit-content;
  max-width: 100%;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 10px 14px;
  padding: 10px 18px;
  border-radius: 999px;
  border: 1px solid var(--mi-border-strong);
  background: var(--mi-glass-bg);
  backdrop-filter: blur(16px);
  box-shadow: var(--mi-shadow-lg);
}

.mi-theme-dock__label {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--mi-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.mi-orb-group {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.mi-color-orb {
  width: 24px;
  height: 24px;
  border-radius: 999px;
  border: 2px solid transparent;
  background: radial-gradient(circle at 30% 30%, #ffffff 0%, var(--orb-color) 42%, color-mix(in srgb, var(--orb-color) 70%, #000000) 100%);
  cursor: pointer;
  transition: transform 140ms ease, box-shadow 140ms ease, border-color 140ms ease;
}

.mi-color-orb:hover {
  transform: scale(1.12);
}

.mi-color-orb.is-active {
  border-color: var(--mi-text);
  box-shadow: 0 0 0 3px var(--orb-glow);
  transform: scale(1.12);
}

.mi-theme-dock__divider {
  width: 1px;
  height: 20px;
  background: var(--mi-border);
}

.mi-dock-toggle {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid var(--mi-border);
  background: var(--mi-background);
  color: var(--mi-text-secondary);
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
}

.mi-dock-toggle.is-active {
  border-color: var(--mi-primary);
  color: var(--mi-primary-text);
  background: var(--mi-primary-soft);
}

.mi-pulse-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: var(--mi-text-muted);
}

.mi-pulse-dot.is-live {
  background: var(--mi-success, #22C55E);
  box-shadow: 0 0 8px var(--mi-success, #22C55E);
}

/* Constellation Gallery */
.mi-gallery-section,
.mi-ai-section {
  position: relative;
  z-index: 1;
  max-width: 1220px;
  margin: 0 auto 72px;
}

.mi-section-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
}

.mi-section-title {
  margin: 0;
  font-size: clamp(1.5rem, 2.8vw, 2.1rem);
  font-weight: 800;
  letter-spacing: -0.025em;
  color: var(--mi-text);
  border: none;
  padding: 0;
}

.mi-section-desc {
  margin: 8px 0 0;
  max-width: 580px;
  font-size: 0.95rem;
  line-height: 1.55;
  color: var(--mi-text-muted);
}

.mi-filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.mi-filter-pill {
  height: 32px;
  padding: 0 13px;
  border-radius: 999px;
  border: 1px solid var(--mi-border);
  background: var(--mi-surface);
  color: var(--mi-text-secondary);
  font-size: 0.78rem;
  font-weight: 600;
  text-transform: capitalize;
  cursor: pointer;
}

.mi-filter-pill.is-active {
  background: var(--mi-primary);
  border-color: var(--mi-primary);
  color: #ffffff;
}

.mi-bento-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
  gap: 16px;
}

.mi-bento-card {
  display: flex;
  flex-direction: column;
  border-radius: 16px;
  border: 1px solid var(--mi-border);
  background: var(--mi-surface);
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  transition: border-color 160ms ease, box-shadow 160ms ease;
}

.mi-bento-card:hover {
  border-color: var(--mi-primary);
  box-shadow: var(--mi-shadow-md);
}

.mi-bento-card__preview {
  height: 132px;
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--mi-background);
  background-image: radial-gradient(rgba(148, 163, 184, 0.22) 1px, transparent 1px);
  background-size: 16px 16px;
  border-bottom: 1px solid var(--mi-border);
}

.mi-bento-card__meta {
  padding: 14px 16px 16px;
}

.mi-bento-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
}

.mi-bento-card__top h3 {
  margin: 0;
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--mi-text);
}

.mi-bento-badge {
  font-family: var(--mi-font-mono);
  font-size: 0.68rem;
  font-weight: 600;
  padding: 2px 7px;
  border-radius: 6px;
  background: var(--mi-primary-soft);
  color: var(--mi-primary-text);
  white-space: nowrap;
}

.mi-bento-card__meta p {
  margin: 0;
  font-size: 0.8125rem;
  line-height: 1.45;
  color: var(--mi-text-muted);
}

/* Miniature Previews */
.mi-mini-bars {
  display: flex;
  align-items: flex-end;
  gap: 8px;
  height: 82px;
  width: 140px;
}
.mi-mini-bars span {
  flex: 1;
  border-radius: 4px;
  background: repeating-linear-gradient(
    to top,
    var(--mi-primary) 0px,
    var(--mi-primary) 7px,
    transparent 7px,
    transparent 10px
  );
}

.mi-mini-grid {
  width: 190px;
  border: 1px solid var(--mi-border);
  border-radius: 8px;
  overflow: hidden;
  background: var(--mi-surface);
}
.mi-mini-grid__row {
  display: grid;
  grid-template-columns: 1.4fr 1fr 0.7fr;
  gap: 8px;
  padding: 8px 10px;
  border-top: 1px solid var(--mi-border);
}
.mi-mini-grid__row.is-head {
  border-top: none;
  background: var(--mi-surface-alt);
}
.mi-mini-grid__row span {
  height: 7px;
  border-radius: 99px;
  background: color-mix(in srgb, var(--mi-text-muted) 32%, transparent);
}
.mi-mini-grid__row.is-head span {
  background: color-mix(in srgb, var(--mi-primary) 48%, transparent);
}

.mi-mini-select {
  width: 195px;
  display: grid;
  gap: 4px;
  font-size: 0.72rem;
}
.mi-mini-select__trigger {
  padding: 6px 10px;
  border-radius: 7px;
  border: 1px solid var(--mi-primary);
  background: var(--mi-surface);
  color: var(--mi-text);
  font-weight: 600;
}
.mi-mini-select__row {
  display: flex;
  justify-content: space-between;
  padding: 5px 10px;
  border-radius: 6px;
  border: 1px solid var(--mi-border);
  background: var(--mi-surface);
  color: var(--mi-text-secondary);
}
.mi-mini-select__row.is-hi {
  background: var(--mi-primary-soft);
  color: var(--mi-primary-text);
}
.mi-mini-select__row em {
  font-style: normal;
  font-family: var(--mi-font-mono);
  font-size: 0.65rem;
}

.mi-mini-alert {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  border-radius: 12px;
  border: 1px solid var(--mi-border);
  background: var(--mi-surface);
  font-family: var(--mi-font-mono);
  font-size: 0.72rem;
  color: var(--mi-text);
}
.mi-mini-alert__halo {
  width: 26px;
  height: 26px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--mi-success-bg);
  color: var(--mi-success-text);
  font-weight: 700;
}

.mi-mini-tabs {
  display: inline-flex;
  gap: 4px;
  padding: 4px;
  border-radius: 10px;
  border: 1px solid var(--mi-border);
  background: var(--mi-surface);
  font-size: 0.75rem;
}
.mi-mini-tabs span {
  padding: 5px 10px;
  border-radius: 7px;
  color: var(--mi-text-muted);
}
.mi-mini-tabs span.is-on {
  background: var(--mi-primary);
  color: #ffffff;
  font-weight: 600;
}

.mi-mini-spinners {
  display: inline-flex;
  align-items: center;
  gap: 20px;
}

.mi-mini-buttons {
  display: inline-flex;
  gap: 8px;
  font-size: 0.75rem;
  font-weight: 600;
}
.mi-mini-buttons span {
  padding: 6px 12px;
  border-radius: 8px;
}
.mi-mini-buttons .mb-p { background: var(--mi-primary); color: #ffffff; }
.mi-mini-buttons .mb-s { background: var(--mi-primary-soft); color: var(--mi-primary-text); }
.mi-mini-buttons .mb-c { border: 1px solid var(--mi-border); background: var(--mi-surface); color: var(--mi-text-secondary); }

.mi-mini-dialog {
  width: 190px;
  padding: 12px;
  border-radius: 10px;
  border: 1px solid var(--mi-border);
  background: var(--mi-surface);
  display: grid;
  gap: 8px;
}
.mi-mini-dialog__head { font-size: 0.75rem; font-weight: 700; color: var(--mi-text); }
.mi-mini-dialog__line { height: 7px; width: 78%; border-radius: 99px; background: color-mix(in srgb, var(--mi-text-muted) 28%, transparent); }
.mi-mini-dialog__actions { display: flex; justify-content: flex-end; gap: 6px; font-size: 0.68rem; }
.mi-mini-dialog__actions span { padding: 3px 8px; border-radius: 5px; border: 1px solid var(--mi-border); }
.mi-mini-dialog__actions span.is-p { background: var(--mi-primary); border-color: var(--mi-primary); color: #ffffff; }

/* AI Section */
.mi-ai-card {
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  gap: 28px;
  padding: 28px;
  border-radius: 20px;
  border: 1px solid var(--mi-border);
  background: var(--mi-glass-bg);
  backdrop-filter: blur(14px);
  align-items: center;
}

@media (max-width: 900px) {
  .mi-ai-card {
    grid-template-columns: 1fr;
  }
}

.mi-ai-checks {
  display: grid;
  gap: 8px;
  margin-top: 18px;
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--mi-text-secondary);
}

.mi-ai-checks span::before {
  content: '✓ ';
  color: var(--mi-success, #22C55E);
  font-weight: 700;
}

.mi-ai-codebox {
  display: grid;
  gap: 10px;
  min-width: 0;
}

.mi-ai-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
</style>
