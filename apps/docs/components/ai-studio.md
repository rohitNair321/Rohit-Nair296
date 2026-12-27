<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue';
import {
  miToast,
  type MiAiComposerSubmitDetail,
  type MiAiEditorElement,
  type MiAiEditorRequestDetail,
  type MiAiModelOption,
  type MiAiSuggestion,
  type MiConversationMessage,
  type MiQuestionChangeDetail,
  type MiQuestionOption,
  type MiTaskItem,
} from '@mimas-ui/elements';
import { SNIPPETS } from '../.vitepress/theme/snippets';

const editorRef = ref<MiAiEditorElement | null>(null);
const streaming = ref(false);
const listening = ref(false);
const selectedModel = ref('gemini-3.5-flash-lite');
const attachments = ref<string[]>(['mimas-tokens.css', 'stage-2-spec.md']);
let streamTimer: number | null = null;

onBeforeUnmount(() => {
  if (streamTimer !== null) {
    window.clearTimeout(streamTimer);
    streamTimer = null;
  }
});

const tasks = ref<MiTaskItem[]>([
  { id: 't1', label: 'Parse workspace design tokens', status: 'completed', detail: '42 CSS custom properties verified' },
  { id: 't2', label: 'Audit WCAG 2.2 AA contrast in Light & Dark', status: 'completed', detail: '0 serious violations' },
  { id: 't3', label: 'Synthesize cross-framework wrappers', status: 'active', detail: 'Generating Angular 19, React 19 & Vue 3 bindings', progress: 74 },
  { id: 't4', label: 'Verify single-component tree-shaking (<10 kB)', status: 'pending' },
]);

const messages = ref<MiConversationMessage[]>([
  {
    id: 'm1',
    role: 'user',
    author: 'Rohit Nair',
    timestamp: '2:14 PM',
    content: 'Audit our Phase M4 AI components for XSS safety and mobile ergonomics.',
  },
  {
    id: 'm2',
    role: 'assistant',
    author: 'Mimas AI',
    timestamp: '2:14 PM',
    toolCalls: [
      { id: 'tc1', name: 'sanitize-audit', status: 'done', summary: '0 innerHTML sinks found' },
      { id: 'tc2', name: 'axe-wcag22', status: 'done', summary: 'Light & Dark AA pass' },
    ],
    content:
      'All **5 AI-native primitives** pass strict XSS & WCAG checks. Links are validated through `sanitizeUrl()` and fenced code renders safely:\n\n```ts\nimport { MiConversation, MiAiComposer } from \'@mimas-ui/react\';\n```\n\nCheck [Mimas Architecture](/guide/getting-started) for integration details.',
  },
]);

const models: MiAiModelOption[] = [
  { id: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash-Lite' },
  { id: 'qwen-3.8-27b', label: 'Groq Qwen 3.8 27B' },
  { id: 'local-ollama', label: 'Local Ollama' },
];

const slashCommands: MiAiSuggestion[] = [
  { id: 'review', label: 'review', description: 'Run multi-axis PR & accessibility audit', insertText: '/review ' },
  { id: 'summarize', label: 'summarize', description: 'Condense current spec into 3 bullets', insertText: '/summarize ' },
  { id: 'tests', label: 'tests', description: 'Generate Playwright + axe-core checks', insertText: '/tests ' },
];

const mentions: MiAiSuggestion[] = [
  { id: 'tokens', label: 'tokens.css', description: 'Semantic Light & Dark CSS variables', insertText: '@tokens.css ' },
  { id: 'table', label: 'mi-table.ts', description: 'Enterprise CRM & Grouped Data Grid', insertText: '@mi-table.ts ' },
];

const questionOptions: MiQuestionOption[] = [
  { id: 'angular', label: 'Angular 19 Standalone + Signals', description: 'ControlValueAccessor & partial Ivy APF' },
  { id: 'react', label: 'React 18 / 19 TypeScript', description: 'Tree-shakeable forwardRef JSX wrappers' },
  { id: 'vue', label: 'Vue 3 Composition API', description: 'Native v-model + .prop bindings' },
];

const editorHtml = ref(
  '<p>Mimas UI writes <strong>accessible interaction logic</strong> once in Lit and ships native wrappers across <code>Angular</code>, <code>React</code>, and <code>Vue 3</code>. Select any phrase here to test the floating <em>Ask AI</em> selection toolbar.</p>'
);

function onComposerSubmit(e: CustomEvent<MiAiComposerSubmitDetail>): void {
  const prompt = e.detail.value;
  messages.value = [
    ...messages.value,
    { id: `u-${Date.now()}`, role: 'user', author: 'You', timestamp: 'Just now', content: prompt },
  ];
  streaming.value = true;
  const replyId = `a-${Date.now()}`;
  messages.value = [
    ...messages.value,
    {
      id: replyId,
      role: 'assistant',
      author: 'Mimas AI',
      timestamp: 'Streaming...',
      streaming: true,
      toolCalls: [{ id: 'run-1', name: e.detail.model || 'mimas-agent', status: 'running' }],
      content: 'Analyzing your request in orbit...',
    },
  ];
  tasks.value = tasks.value.map((t) => (t.id === 't3' ? { ...t, status: 'completed', progress: 100 } : t.id === 't4' ? { ...t, status: 'active', progress: 88 } : t));

  streamTimer = window.setTimeout(() => {
    messages.value = messages.value.map((m) =>
      m.id === replyId
        ? {
            ...m,
            timestamp: 'Just now',
            streaming: false,
            toolCalls: [{ id: 'run-1', name: e.detail.model || 'mimas-agent', status: 'done' }],
            content: `Processed **"${prompt}"** cleanly using \`${e.detail.model}\` with zero \`innerHTML\` sinks.`,
          }
        : m
    );
    tasks.value = tasks.value.map((t) => ({ ...t, status: 'completed', progress: 100 }));
    streaming.value = false;
    streamTimer = null;
  }, 900);
}

function onStop(): void {
  if (streamTimer !== null) {
    window.clearTimeout(streamTimer);
    streamTimer = null;
  }
  streaming.value = false;
  messages.value = messages.value.map((m) => (m.streaming ? { ...m, streaming: false, timestamp: 'Stopped' } : m));
  miToast.neutral('Generation Stopped', 'Stream cancelled cleanly.');
}

function onQuestionSubmit(e: CustomEvent<MiQuestionChangeDetail>): void {
  const answer = e.detail.customText || e.detail.selectedIds.join(', ');
  miToast.success('Preference Saved', `Selected: ${answer}`, { sound: true });
}

function onEditorAiRequest(e: CustomEvent<MiAiEditorRequestDetail>): void {
  const original = e.detail.selectedText;
  void miToast.promise(
    new Promise<string>((resolve) =>
      setTimeout(() => resolve(`${original} (polished by Mimas AI)`), 650)
    ),
    {
      loading: { title: 'Polishing Selection...', description: original.slice(0, 48) },
      success: (rewritten) => {
        editorRef.value?.replaceSelection(rewritten);
        return { title: 'Selection Updated', description: 'Applied safely via TextNode replacement.' };
      },
      error: 'Rewrite failed',
    },
    { sound: true }
  );
}
</script>

# AI-Native Suite — Task List, Question Card, Conversation, Composer & Editor

Five production-ready AI product primitives built with **zero third-party runtime dependencies**, **strict zero-`innerHTML` XSS safety**, **IME-safe keyboard input**, and **touch-friendly mobile toolbars**.

## Composed Playground — Mimas AI Studio ("Mimas Inside Mimas")

Try typing `/` (for **Slash Skills**) or `@` (for **Context Mentions**) in `<mi-ai-composer>`, or send a message to watch `<mi-task-list>` (reusing `<mi-progress variant="ring">`) and `<mi-conversation>` stream live together.

<MiDemoCard title="Mimas AI Studio (Task List + Ring Progress + Conversation + AI Composer)" show-controls>
<div style="display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; width: 100%; min-width: 0;">
  <mi-task-list
    heading="Orbital Agent Pipeline"
    subtitle="Reuses <mi-progress variant='ring'> internally"
    :tasks.prop="tasks"
    clickable
    @mi-task-click="(e: CustomEvent<{ task: MiTaskItem }>) => miToast.info('Task Inspected', e.detail.task.label)"
  />
  <mi-conversation
    :messages.prop="messages"
    max-height="320px"
    @mi-message-action="(e: CustomEvent<{ action: string }>) => miToast.neutral('Message Action', `Triggered: ${e.detail.action}`)"
  />
  <mi-ai-composer
    :streaming.prop="streaming"
    :listening.prop="listening"
    :models.prop="models"
    :selected-model="selectedModel"
    :slashCommands.prop="slashCommands"
    :mentions.prop="mentions"
    :attachments.prop="attachments"
    @mi-submit="onComposerSubmit"
    @mi-stop="onStop"
    @mi-attach="() => { attachments = [...attachments, `context-${attachments.length + 1}.ts`]; miToast.info('Attached', 'Added context chip'); }"
    @mi-attachments-change="(e: CustomEvent<{ attachments: string[] }>) => (attachments = e.detail.attachments)"
    @mi-model-change="(e: CustomEvent<{ model: string }>) => (selectedModel = e.detail.model)"
    @mi-voice-toggle="(e: CustomEvent<{ listening: boolean }>) => { listening = e.detail.listening; miToast.neutral('Voice Input', listening ? 'Listening...' : 'Paused'); }"
  />
</div>
</MiDemoCard>

## Clarification Card & XSS-Safe AI Selection Editor

Press `A`–`D` inside `<mi-question-card>` (try selecting `D: Something else...` to see how keyboard shortcuts automatically disable while typing!), and highlight any text inside `<mi-ai-editor>` to launch the floating **Ask AI | B | I | U | S | `</>`** toolbar (automatically docks as a sticky top bar on touch devices).

<MiDemoCard title="Question Card + XSS-Safe AI Selection Editor">
<div style="display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; width: 100%; min-width: 0;">
  <mi-question-card
    step-label="Step 1 of 2"
    question="Which primary framework are you shipping with Mimas UI?"
    description="Use A–D keyboard shortcuts or enter a custom answer below."
    :options.prop="questionOptions"
    @mi-submit="onQuestionSubmit"
    @mi-skip="() => miToast.neutral('Skipped', 'Moved to next clarification step.')"
  />
  <mi-ai-editor
    ref="editorRef"
    label="Release Notes Draft"
    hint="Highlight text to trigger Ask AI or formatting"
    :value.prop="editorHtml"
    @mi-change="(e: CustomEvent<{ html: string }>) => (editorHtml = e.detail.html)"
    @mi-ai-request="onEditorAiRequest"
  />
</div>
</MiDemoCard>

## Try It Practically

<MiCodeShowcase :snippets="SNIPPETS.aiStudio" />
