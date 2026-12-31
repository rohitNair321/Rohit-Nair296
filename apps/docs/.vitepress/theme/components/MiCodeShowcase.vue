<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import type { ComponentSnippetSet } from '../snippets';

export interface CodeFileEntry {
  name: string;
  code: string;
}

type FrameworkKey = 'angular' | 'react' | 'vue';

const props = withDefaults(
  defineProps<{
    title?: string;
    componentName?: string;
    snippets?: ComponentSnippetSet;
    angularTs?: string;
    angularHtml?: string;
    angularCss?: string;
    reactTsx?: string;
    reactCss?: string;
    vueSfc?: string;
  }>(),
  {
    title: 'Try It Practically',
    componentName: 'Mimas UI Component',
  }
);

const framework = ref<FrameworkKey>('angular');
const activeFileIdx = ref<number>(0);
const copied = ref<boolean>(false);

const resolved = computed(() => ({
  angularHtml: props.angularHtml ?? props.snippets?.angularHtml ?? '',
  angularTs: props.angularTs ?? props.snippets?.angularTs ?? '',
  angularCss: props.angularCss ?? props.snippets?.angularCss ?? '',
  reactTsx: props.reactTsx ?? props.snippets?.reactTsx ?? '',
  reactCss: props.reactCss ?? props.snippets?.reactCss ?? '',
  vueSfc: props.vueSfc ?? props.snippets?.vueSfc ?? '',
}));

const files = computed<CodeFileEntry[]>(() => {
  const s = resolved.value;
  if (framework.value === 'angular') {
    const list: CodeFileEntry[] = [];
    if (s.angularHtml) list.push({ name: 'component.html', code: s.angularHtml.trim() });
    if (s.angularTs) list.push({ name: 'component.ts', code: s.angularTs.trim() });
    if (s.angularCss) list.push({ name: 'component.css', code: s.angularCss.trim() });
    return list;
  }
  if (framework.value === 'react') {
    const list: CodeFileEntry[] = [];
    if (s.reactTsx) list.push({ name: 'Component.tsx', code: s.reactTsx.trim() });
    if (s.reactCss) list.push({ name: 'styles.css', code: s.reactCss.trim() });
    return list;
  }
  return s.vueSfc ? [{ name: 'Component.vue', code: s.vueSfc.trim() }] : [];
});

watch(framework, () => {
  activeFileIdx.value = 0;
});

const currentFile = computed<CodeFileEntry | undefined>(() => files.value[activeFileIdx.value] ?? files.value[0]);

async function copyActive(): Promise<void> {
  if (!currentFile.value || typeof navigator === 'undefined' || !navigator.clipboard) return;
  await navigator.clipboard.writeText(currentFile.value.code);
  copied.value = true;
  setTimeout(() => (copied.value = false), 1400);
}
</script>

<template>
  <div class="mi-code-showcase">
    <div class="mi-code-showcase__top">
      <div class="mi-workbench__code-tabs">
        <span class="mi-showcase-card__title" style="margin-right: 6px;">
          <span class="mi-showcase-card__orb" aria-hidden="true"></span>
          {{ title }}
        </span>
        <button
          v-if="resolved.angularHtml || resolved.angularTs"
          type="button"
          class="mi-code-tab"
          :class="{ 'is-active': framework === 'angular' }"
          @click="framework = 'angular'"
        >
          Angular
        </button>
        <button
          v-if="resolved.reactTsx"
          type="button"
          class="mi-code-tab"
          :class="{ 'is-active': framework === 'react' }"
          @click="framework = 'react'"
        >
          React
        </button>
        <button
          v-if="resolved.vueSfc"
          type="button"
          class="mi-code-tab"
          :class="{ 'is-active': framework === 'vue' }"
          @click="framework = 'vue'"
        >
          Vue 3
        </button>
      </div>

      <button type="button" class="mi-code-tab is-active" @click="copyActive">
        {{ copied ? 'Copied' : `Copy ${currentFile?.name ?? 'Code'}` }}
      </button>
    </div>

    <div v-if="files.length > 1" class="mi-code-showcase__sub">
      <button
        v-for="(file, idx) in files"
        :key="file.name"
        type="button"
        class="mi-file-pill"
        :class="{ 'is-active': activeFileIdx === idx }"
        @click="activeFileIdx = idx"
      >
        {{ file.name }}
      </button>
    </div>

    <div class="mi-code-showcase__body">
      <pre class="mi-workbench__pre" tabindex="0" aria-label="Code example"><code>{{ currentFile?.code }}</code></pre>
    </div>
  </div>
</template>
