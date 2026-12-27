<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { getMimasTheme, isMimasSoundMuted, setMimasSoundMuted, type MimasPresetId } from '@mimas-ui/core';

withDefaults(
  defineProps<{
    title?: string;
    showControls?: boolean;
    showSound?: boolean;
  }>(),
  {
    title: 'Interactive Preview',
    showControls: false,
    showSound: false,
  }
);

const presets: Array<{ id: MimasPresetId; label: string; dot: string }> = [
  { id: 'mimas', label: 'Mimas', dot: '#7C3AED' },
  { id: 'modern-blue', label: 'Blue', dot: '#3B82F6' },
  { id: 'orbital-cyan', label: 'Cyan', dot: '#06B6D4' },
  { id: 'warm-earth', label: 'Earth', dot: '#6B9080' },
  { id: 'plum-mint', label: 'Plum', dot: '#A855F7' },
];

const activePreset = ref<MimasPresetId>('mimas');
const muted = ref<boolean>(isMimasSoundMuted());
let unsubscribe: (() => void) | undefined;

onMounted(() => {
  unsubscribe = getMimasTheme().subscribe((state) => {
    activePreset.value = state.preset;
  });
});

onUnmounted(() => {
  unsubscribe?.();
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
  <div class="mi-showcase-card">
    <div class="mi-showcase-card__bar">
      <div class="mi-showcase-card__title">
        <span class="mi-showcase-card__orb" aria-hidden="true" />
        <span>{{ title }}</span>
      </div>

      <div v-if="showControls || showSound" class="mi-showcase-card__controls">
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

    <div class="mi-showcase-card__stage">
      <slot />
    </div>
  </div>
</template>
