<script setup lang="ts">
import { computed, ref } from 'vue';
import type { MiButtonSize, MiButtonVariant } from '@mimas-ui/elements';

type CodeLang = 'angular' | 'react' | 'vue' | 'html';

const label = ref<string>('Launch Orbit');
const variant = ref<MiButtonVariant>('primary');
const size = ref<MiButtonSize>('md');
const pill = ref<boolean>(false);
const loading = ref<boolean>(false);
const disabled = ref<boolean>(false);
const sound = ref<boolean>(true);
const customBg = ref<string>('');
const customRadius = ref<number>(8);
const lang = ref<CodeLang>('angular');
const copied = ref<boolean>(false);

const inlineStyle = computed<Record<string, string>>(() => {
  const s: Record<string, string> = {};
  if (customBg.value) {
    s['--mi-btn-bg'] = customBg.value;
    s['--mi-btn-bg-hover'] = customBg.value;
  }
  if (!pill.value && customRadius.value !== 8) {
    s['--mi-btn-radius'] = `${customRadius.value}px`;
  }
  return s;
});

const generatedCode = computed<string>(() => {
  const attrs: string[] = [];
  if (variant.value !== 'primary') attrs.push(`variant="${variant.value}"`);
  if (size.value !== 'md') attrs.push(`size="${size.value}"`);
  if (pill.value) attrs.push('pill');
  if (loading.value) attrs.push(lang.value === 'react' ? 'loading' : lang.value === 'angular' ? '[loading]="true"' : 'loading');
  if (disabled.value) attrs.push('disabled');
  if (sound.value) attrs.push('sound');

  const cssVars: string[] = [];
  if (customBg.value) cssVars.push(`--mi-btn-bg: ${customBg.value};`);
  if (!pill.value && customRadius.value !== 8) cssVars.push(`--mi-btn-radius: ${customRadius.value}px;`);

  const attrStr = attrs.length ? ' ' + attrs.join(' ') : '';
  const cssBlock = cssVars.length
    ? `\n\n/* Optional custom CSS token override (no !important needed) */\n.my-button {\n  ${cssVars.join('\n  ')}\n}`
    : '';
  const classAttr = cssVars.length ? (lang.value === 'react' ? ' className="my-button"' : ' class="my-button"') : '';

  switch (lang.value) {
    case 'angular':
      return `<mi-button${classAttr}${attrStr} (miClick)="onAction()">\n  ${label.value}\n</mi-button>${cssBlock}`;
    case 'react':
      return `<MiButton${classAttr}${attrStr} onClick={onAction}>\n  ${label.value}\n</MiButton>${cssBlock}`;
    case 'vue':
      return `<mi-button${classAttr}${attrStr} @mi-click="onAction">\n  ${label.value}\n</mi-button>${cssBlock}`;
    default:
      return `<mi-button${classAttr}${attrStr}>${label.value}</mi-button>${cssBlock}`;
  }
});

async function copyCode(): Promise<void> {
  if (typeof navigator === 'undefined' || !navigator.clipboard) return;
  await navigator.clipboard.writeText(generatedCode.value);
  copied.value = true;
  setTimeout(() => (copied.value = false), 1400);
}

function resetCustomCss(): void {
  customBg.value = '';
  customRadius.value = 8;
}
</script>

<template>
  <div class="mi-workbench">
    <!-- Section 1: Live Visual Stage -->
    <div class="mi-showcase-card__bar">
      <div class="mi-showcase-card__title">
        <span class="mi-showcase-card__orb" aria-hidden="true" />
        <span>Live Interactive Workbench — Edit Label, Props & CSS Live</span>
      </div>
      <button v-if="customBg || customRadius !== 8" type="button" class="mi-preset-chip" @click="resetCustomCss">
        Reset CSS
      </button>
    </div>

    <div class="mi-showcase-card__stage" style="justify-content: center; min-height: 112px; border-radius: 0;">
      <mi-button
        :variant="variant"
        :size="size"
        :pill="pill"
        :loading="loading"
        :disabled="disabled"
        :sound="sound"
        :style="inlineStyle"
      >
        {{ label }}
      </mi-button>
    </div>

    <!-- Section 2: Interactive Controls & Live CSS Customization -->
    <div class="mi-workbench__controls">
      <label class="mi-wb-field">
        <span>Button Text</span>
        <input v-model="label" type="text" class="mi-wb-input" placeholder="Button label" />
      </label>

      <label class="mi-wb-field">
        <span>Variant</span>
        <select v-model="variant" class="mi-wb-select">
          <option value="primary">primary</option>
          <option value="secondary">secondary</option>
          <option value="outline">outline</option>
          <option value="soft">soft</option>
          <option value="ghost">ghost</option>
          <option value="danger">danger</option>
        </select>
      </label>

      <label class="mi-wb-field">
        <span>Size</span>
        <select v-model="size" class="mi-wb-select">
          <option value="sm">sm (32px)</option>
          <option value="md">md (40px)</option>
          <option value="lg">lg (48px)</option>
        </select>
      </label>

      <label class="mi-wb-field">
        <span>Custom Color (--mi-btn-bg)</span>
        <div class="mi-wb-color-row">
          <input
            type="color"
            class="mi-wb-color"
            :value="customBg || '#7C3AED'"
            @input="customBg = ($event.target as HTMLInputElement).value"
          />
          <input
            v-model="customBg"
            type="text"
            class="mi-wb-input"
            style="flex: 1; min-width: 0;"
            placeholder="Theme default"
          />
        </div>
      </label>

      <label class="mi-wb-field">
        <span>Radius ({{ pill ? 'pill' : customRadius + 'px' }})</span>
        <input v-model.number="customRadius" type="range" min="0" max="24" :disabled="pill" />
      </label>

      <div class="mi-wb-field">
        <span>Flags</span>
        <div style="display: flex; flex-wrap: wrap; gap: 8px; padding-top: 4px;">
          <label style="display: inline-flex; gap: 4px; align-items: center; font-weight: 500;">
            <input v-model="pill" type="checkbox" /> pill
          </label>
          <label style="display: inline-flex; gap: 4px; align-items: center; font-weight: 500;">
            <input v-model="loading" type="checkbox" /> loading
          </label>
          <label style="display: inline-flex; gap: 4px; align-items: center; font-weight: 500;">
            <input v-model="disabled" type="checkbox" /> disabled
          </label>
          <label style="display: inline-flex; gap: 4px; align-items: center; font-weight: 500;">
            <input v-model="sound" type="checkbox" /> sound
          </label>
        </div>
      </div>
    </div>

    <!-- Section 3: Separate Live Generated Code Panel -->
    <div class="mi-workbench__code">
      <div class="mi-workbench__code-bar">
        <div class="mi-workbench__code-tabs">
          <button
            v-for="l in (['angular', 'react', 'vue', 'html'] as const)"
            :key="l"
            type="button"
            class="mi-code-tab"
            :class="{ 'is-active': lang === l }"
            @click="lang = l"
          >
            {{ l.toUpperCase() }}
          </button>
        </div>
        <button type="button" class="mi-code-tab" @click="copyCode">
          {{ copied ? '✓ Copied' : 'Copy Code' }}
        </button>
      </div>
      <pre class="mi-workbench__pre"><code>{{ generatedCode }}</code></pre>
    </div>
  </div>
</template>
