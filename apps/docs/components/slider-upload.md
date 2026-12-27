<script setup lang="ts">
import { ref } from 'vue';
import { SNIPPETS } from '../.vitepress/theme/snippets';

const threshold = ref(82);
const budget = ref(45);
const uploadedNames = ref<string[]>([]);
</script>

# Slider (`<mi-slider>`) & File Upload (`<mi-file-upload>`)

Smooth range controls and accessible drag-and-drop file uploaders with built-in size validation and file removal.

## Live Playground

<MiDemoCard title="Range Sliders & Drag-and-Drop File Upload" show-controls>
<div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(290px, 1fr));gap:24px;width:100%;align-items:start;">
<div style="display:grid;gap:20px;">
<mi-slider label="ATS Match Threshold" :min="40" :max="100" unit="%" :value="threshold" @mi-input="threshold = $event.detail.value" />
<mi-slider label="Monthly Budget" :min="0" :max="200" :step="5" unit=" USD" :value="budget" @mi-input="budget = $event.detail.value" />
</div>
<div>
<mi-file-upload
  label="Upload Documents (Drag & Drop or Click)"
  accept=".pdf,.docx,.png,.jpg"
  :max-size-mb="5"
  multiple
  @mi-files-change="uploadedNames = $event.detail.files.map((f: File) => f.name)"
/>
<div v-if="uploadedNames.length" style="margin-top:8px;font-size:12px;font-family:var(--mi-font-mono);color:var(--mi-text-muted);">
Ready to upload: {{ uploadedNames.join(', ') }}
</div>
</div>
</div>
</MiDemoCard>

## Try It Practically

<MiCodeShowcase component-name="Slider & File Upload" :snippets="SNIPPETS.sliderUpload" />
