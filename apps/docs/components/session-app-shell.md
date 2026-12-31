<script setup lang="ts">
import { computed, ref } from 'vue';
import type { MiPaginationItemStatus, MiSidebarSection } from '@mimas-ui/elements';
import { SNIPPETS } from '../.vitepress/theme/snippets';

const code = SNIPPETS.sessionAppShell;

// Interactive PrepAI-style Session Workspace State
const sidebarCollapsed = ref(false);
const mobileSidebarOpen = ref(false);
const activeNav = ref('mock-interview');
const unreadCount = ref(4);
const currentQuestion = ref(1);
const totalQuestions = 14;
const timerMode = ref<'countdown' | 'stopwatch'>('countdown');
const timerDuration = ref(3589);
const timerTone = ref<'primary' | 'success'>('success');
const lastTimerEvent = ref('Ready — press Play to start the session clock');

const questionStatuses = ref<Record<number, MiPaginationItemStatus>>({
  1: 'completed',
  2: 'completed',
  3: 'flagged',
  5: 'completed',
});

const completionPct = computed(() => Math.round((currentQuestion.value / totalQuestions) * 100));

const sidebarSections: MiSidebarSection[] = [
  {
    id: 'workspace',
    title: 'PrepAI Workspace',
    items: [
      { id: 'overview', label: 'Core Analysis', icon: 'home' },
      { id: 'prep-plan', label: '4-Week Prep Plan', icon: 'calendar', badge: 'W2', badgeVariant: 'primary' },
      { id: 'mock-interview', label: 'Mock & Coding', icon: 'flame', badge: 'Live', badgeVariant: 'success' },
      { id: 'notifications', label: 'Feedback Alerts', icon: 'bell', badge: 4, badgeVariant: 'danger' },
    ],
  },
  {
    id: 'tools',
    title: 'Session Tools',
    items: [
      { id: 'history', label: 'Past Sessions', icon: 'clock' },
      { id: 'settings', label: 'Preferences', icon: 'settings' },
    ],
  },
];

const questions = [
  'How does ASP.NET Core handle reverse-proxy forwarded headers behind IIS or Nginx?',
  'Explain how Angular 19 Signals interact with OnPush change detection.',
  'Design an idempotent webhook processor for high-volume payment retries.',
  'Compare CSS Container Queries with viewport media queries for reusable components.',
  'Walk through PostgreSQL JSONB indexing trade-offs (GIN vs expression B-tree).',
];

const activeQuestionText = computed(() => questions[(currentQuestion.value - 1) % questions.length]);

function onQuestionChange(e: CustomEvent<{ page: number }>) {
  currentQuestion.value = e.detail.page;
}

function toggleFlagCurrent() {
  const q = currentQuestion.value;
  const next = { ...questionStatuses.value };
  next[q] = next[q] === 'flagged' ? 'completed' : 'flagged';
  questionStatuses.value = next;
}

function finishAndNext() {
  const q = currentQuestion.value;
  questionStatuses.value = { ...questionStatuses.value, [q]: 'completed' };
  if (q < totalQuestions) {
    currentQuestion.value = q + 1;
  }
}

function markNotificationsRead() {
  unreadCount.value = 0;
}
</script>

# Session, Timer, Indicator & App Shell (`M7`)

Built directly from real-world SaaS & exam-session UX patterns (dogfooded with **PrepAI Studio**):

- **`<mi-timer>`:** Drift-free countdown & stopwatch (`pill` / `ring` / `minimal`), circular SVG progress arc, tabular digits, automatic warning/danger color shifts, optional Web Audio finish chime, and accessible `44×44px` touch controls.
- **`<mi-indicator>`:** Anchored counter badge (`count`, `max="99+"`) or pulsing status `dot` with crisp Light/Dark cutout ring wrapping any `<mi-icon>`, `<mi-button>`, or `<mi-avatar>`.
- **`<mi-sidebar>`:** Collapsible desktop icon-rail with circular `[≡<]` toggle, brand header & footer slots, grouped nav items with badges, `sanitizeUrl()` link safety, and automatic mobile slide-over drawer (`mobile-open`) with `Escape` dismissal.
- **Upgrades:** `<mi-pagination shape="circle" scrollable info-format="page" info-position="end" :itemStatuses.prop="...">`, `<mi-progress size="xs" flush>`, `<mi-button icon-only pill>`, and 10 new utility icons in `<mi-icon>` (`48` total).

## Live Playground — Interactive Exam & Study Shell (Mimas Inside Mimas)

<MiDemoCard title="Collapsible Sidebar + Indicator Bell + Session Timer + Circular Question Bar + Flush Progress" show-controls>
<div style="width: 100%; border: 1px solid var(--mi-border); border-radius: 14px; overflow: hidden; background: var(--mi-background); display: flex; min-height: 440px;">
  <mi-sidebar
    class="mi-m7-desktop-sidebar"
    brand-name="PrepAI"
    brand-subtitle="Studio v2"
    height="auto"
    width="230px"
    collapsed-width="68px"
    :sections.prop="sidebarSections"
    :active-id="activeNav"
    :collapsed.prop="sidebarCollapsed"
    :mobileOpen.prop="mobileSidebarOpen"
    @mi-select="(e: CustomEvent) => activeNav = e.detail.id"
    @mi-collapse-change="(e: CustomEvent) => sidebarCollapsed = e.detail.collapsed"
    @mi-mobile-open-change="(e: CustomEvent) => mobileSidebarOpen = e.detail.open"
  >
    <span
      slot="brand-icon"
      style="width: 30px; height: 30px; border-radius: 8px; background: var(--mi-primary); color: var(--mi-primary-fg, #fff); display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;"
    >
      <mi-icon name="sparkles" :size="16"></mi-icon>
    </span>
    <div slot="footer" style="display: flex; align-items: center; gap: 8px;">
      <mi-avatar name="Rohit Nair" size="sm" status="online"></mi-avatar>
      <span v-if="!sidebarCollapsed" style="font-size: 0.78rem; font-weight: 600; color: var(--mi-text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">Rohit Nair</span>
    </div>
  </mi-sidebar>
  <div style="flex: 1; min-width: 0; display: flex; flex-direction: column;">
    <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding: 12px 16px; border-bottom: 1px solid var(--mi-border); background: var(--mi-surface);">
      <div style="display: flex; align-items: center; gap: 8px; min-width: 0;">
        <mi-button
          variant="ghost"
          size="sm"
          icon-only
          pill
          aria-label="Open mobile navigation"
          @mi-click="mobileSidebarOpen = true"
        >
          <mi-icon name="menu" :size="17"></mi-icon>
        </mi-button>
        <strong style="font-size: 0.92rem; color: var(--mi-text);">Mock Session · {{ activeNav }}</strong>
      </div>
      <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">
        <mi-timer
          :mode="timerMode"
          variant="pill"
          size="sm"
          :tone="timerTone"
          :duration="timerDuration"
          show-reset
          :warning-threshold="300"
          :danger-threshold="60"
          @mi-state-change="(e: CustomEvent) => lastTimerEvent = `State: ${e.detail.state} (${e.detail.remaining}s left)`"
        ></mi-timer>
        <mi-indicator :count="unreadCount" :max="99" variant="danger" pulse status-label="Unread notifications">
          <mi-button
            variant="ghost"
            size="sm"
            icon-only
            pill
            aria-label="View notifications"
            @mi-click="markNotificationsRead"
          >
            <mi-icon name="bell" :size="18"></mi-icon>
          </mi-button>
        </mi-indicator>
      </div>
    </div>
    <div style="padding: 16px; flex: 1; display: flex; flex-direction: column; gap: 14px;">
      <mi-pagination
        shape="circle"
        scrollable
        :show-arrows="false"
        :show-edges="false"
        info-format="page"
        info-position="end"
        :siblings="7"
        :page="currentQuestion"
        :total="totalQuestions"
        :page-size="1"
        :itemStatuses.prop="questionStatuses"
        @mi-page-change="onQuestionChange"
      ></mi-pagination>
      <div style="padding: 16px; border: 1px solid var(--mi-border); border-radius: 12px; background: var(--mi-surface);">
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-bottom: 8px;">
          <mi-badge variant="primary" size="sm">Question {{ currentQuestion }} of {{ totalQuestions }}</mi-badge>
          <span style="font-size: 0.75rem; color: var(--mi-text-muted);">{{ lastTimerEvent }}</span>
        </div>
        <p style="margin: 0; font-size: 0.92rem; line-height: 1.55; color: var(--mi-text);">
          {{ activeQuestionText }}
        </p>
      </div>
      <div style="display: flex; gap: 8px; flex-wrap: wrap; align-items: center;">
        <mi-button size="sm" variant="outline" @mi-click="toggleFlagCurrent">
          Flag / Complete Q{{ currentQuestion }}
        </mi-button>
        <mi-button size="sm" variant="secondary" @mi-click="unreadCount += 1">
          +1 Alert ({{ unreadCount }})
        </mi-button>
        <mi-button size="sm" variant="ghost" @mi-click="timerDuration = timerDuration === 3589 ? 45 : 3589">
          Test {{ timerDuration === 3589 ? 'Danger (45s)' : 'Full (59:49)' }}
        </mi-button>
      </div>
    </div>
    <div style="background: var(--mi-surface);">
      <mi-progress :value="completionPct" tone="success" size="xs" flush label="Session completion"></mi-progress>
      <div style="padding: 10px 16px; display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;">
        <span style="font-size: 0.78rem; color: var(--mi-text-muted);">{{ completionPct }}% through session</span>
        <mi-button size="sm" variant="primary" pill @mi-click="finishAndNext">
          Finish &amp; Next
        </mi-button>
      </div>
    </div>
  </div>
</div>
</MiDemoCard>

## Timer Variants & Indicator Anchors

<MiDemoCard title="Pill, Ring & Minimal Timers + Cutout Notification Indicators">
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 20px; width: 100%;">
  <mi-timer variant="pill" tone="success" :duration="3589" show-reset></mi-timer>
  <mi-timer variant="ring" size="sm" tone="primary" :duration="900" show-reset></mi-timer>
  <mi-timer mode="stopwatch" variant="minimal" tone="neutral" :duration="1800" show-reset></mi-timer>
  <mi-indicator :count="4" variant="danger" pulse>
    <mi-button icon-only pill variant="secondary" aria-label="4 unread notifications">
      <mi-icon name="bell" :size="18"></mi-icon>
    </mi-button>
  </mi-indicator>
  <mi-indicator :count="128" :max="99" variant="primary">
    <mi-button icon-only variant="outline" aria-label="99+ unread messages">
      <mi-icon name="mail" :size="18"></mi-icon>
    </mi-button>
  </mi-indicator>
  <mi-indicator dot variant="success" position="bottom-right" :offset="4">
    <mi-avatar name="Mimas Orbit" size="md"></mi-avatar>
  </mi-indicator>
</div>
</MiDemoCard>

## Try It Practically — Copy & Paste

<MiCodeShowcase :snippets="code" />

<style scoped>
@media (max-width: 720px) {
  .mi-m7-desktop-sidebar:not([mobile-open]) {
    display: none;
  }
}
</style>
