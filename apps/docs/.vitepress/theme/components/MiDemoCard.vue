<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { getMimasTheme, isMimasSoundMuted, setMimasSoundMuted, type MimasPresetId } from '@mimas-ui/core';

type PreviewDevice = 'desktop' | 'tablet' | 'mobile';

withDefaults(
  defineProps<{
    title?: string;
    showControls?: boolean;
    showSound?: boolean;
    showDevices?: boolean;
  }>(),
  {
    title: 'Interactive Preview',
    showControls: false,
    showSound: false,
    showDevices: true,
  }
);

const presets: Array<{ id: MimasPresetId; label: string; dot: string }> = [
  { id: 'mimas', label: 'Mimas', dot: '#7C3AED' },
  { id: 'modern-blue', label: 'Blue', dot: '#3B82F6' },
  { id: 'orbital-cyan', label: 'Cyan', dot: '#06B6D4' },
  { id: 'warm-earth', label: 'Earth', dot: '#6B9080' },
  { id: 'plum-mint', label: 'Plum', dot: '#A855F7' },
];

const devices: Array<{ id: PreviewDevice; label: string; widthLabel: string }> = [
  { id: 'desktop', label: 'Desktop', widthLabel: 'Full width' },
  { id: 'tablet', label: 'Tablet', widthLabel: '768px' },
  { id: 'mobile', label: 'Mobile', widthLabel: '390px' },
];

const activePreset = ref<MimasPresetId>('mimas');
const muted = ref<boolean>(isMimasSoundMuted());
const device = ref<PreviewDevice>('desktop');
let unsubscribe: (() => void) | undefined;
let narrowMq: MediaQueryList | undefined;
let handleNarrowChange: ((e: MediaQueryListEvent) => void) | undefined;

onMounted(() => {
  unsubscribe = getMimasTheme().subscribe((state) => {
    activePreset.value = state.preset;
  });
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    narrowMq = window.matchMedia('(max-width: 959px)');
    if (narrowMq.matches) device.value = 'desktop';
    handleNarrowChange = (e: MediaQueryListEvent) => {
      if (e.matches) device.value = 'desktop';
    };
    narrowMq.addEventListener('change', handleNarrowChange);
  }
});

onUnmounted(() => {
  unsubscribe?.();
  if (narrowMq && handleNarrowChange) {
    narrowMq.removeEventListener('change', handleNarrowChange);
  }
});

function selectPreset(id: MimasPresetId): void {
  activePreset.value = id;
  if (typeof window !== 'undefined') {
    getMimasTheme().setPreset(id);
  }
}

function toggleMute(): void {
  muted.value = !muted.value;
  setMimasSoundMuted(muted.value);
}
</script>

<template>
  <div class="mi-showcase-card" :data-mi-device="device">
    <div class="mi-showcase-card__bar">
      <div class="mi-showcase-card__title">
        <span class="mi-showcase-card__orb" aria-hidden="true" />
        <span>{{ title }}</span>
      </div>

      <div class="mi-showcase-card__controls">
        <div
          v-if="showDevices"
          class="mi-device-switcher"
          role="group"
          aria-label="Preview viewport size"
        >
          <button
            v-for="d in devices"
            :key="d.id"
            type="button"
            class="mi-device-btn"
            :class="{ 'is-active': device === d.id }"
            :aria-pressed="device === d.id"
            :title="`${d.label} (${d.widthLabel})`"
            @click="device = d.id"
          >
            <svg
              v-if="d.id === 'desktop'"
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <line x1="8" y1="21" x2="16" y2="21" />
              <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
            <svg
              v-else-if="d.id === 'tablet'"
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <rect x="4" y="2" width="16" height="20" rx="2" />
              <line x1="12" y1="18" x2="12.01" y2="18" />
            </svg>
            <svg
              v-else
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <rect x="6" y="2" width="12" height="20" rx="2" />
              <line x1="12" y1="18" x2="12.01" y2="18" />
            </svg>
            <span>{{ d.label }}</span>
          </button>
        </div>

        <template v-if="showControls">
          <button
            v-for="p in presets"
            :key="p.id"
            type="button"
            class="mi-preset-chip"
            :class="{ 'is-active': activePreset === p.id }"
            @click="selectPreset(p.id)"
          >
            <span class="mi-preset-chip__dot" :style="{ background: p.dot }" />
            {{ p.label }}
          </button>
        </template>

        <button
          v-if="showSound"
          type="button"
          class="mi-preset-chip"
          :title="muted ? 'Unmute UI sounds' : 'Mute UI sounds'"
          @click="toggleMute"
        >
          {{ muted ? '🔇 Muted' : '🔊 Sound' }}
        </button>
      </div>
    </div>

    <div
      class="mi-showcase-card__stage"
      :class="{
        'mi-showcase-card__stage--framed': device !== 'desktop',
      }"
    >
      <div
        class="mi-device-frame"
        :class="`mi-device-frame--${device}`"
      >
        <div v-if="device !== 'desktop'" class="mi-device-frame__chrome">
          <span class="mi-device-frame__pill" aria-hidden="true" />
          <span class="mi-device-frame__meta">
            {{ device === 'mobile' ? '390px · Mobile Preview' : '768px · Tablet Preview' }}
          </span>
          <button
            type="button"
            class="mi-device-frame__reset"
            @click="device = 'desktop'"
          >
            Reset
          </button>
        </div>
        <div class="mi-device-frame__body">
          <slot />
        </div>
      </div>
    </div>
  </div>
</template>
