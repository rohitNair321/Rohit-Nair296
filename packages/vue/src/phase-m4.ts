import { defineComponent, h, ref, type PropType } from 'vue';
import {
  defineMiAiComposer,
  defineMiAiEditor,
  defineMiConversation,
  defineMiQuestionCard,
  defineMiTaskList,
  type MiAiComposerSubmitDetail,
  type MiAiEditorChangeDetail,
  type MiAiEditorElement,
  type MiAiEditorRequestDetail,
  type MiAiModelOption,
  type MiAiSuggestion,
  type MiConversationActionDetail,
  type MiConversationElement,
  type MiConversationMessage,
  type MiQuestionChangeDetail,
  type MiQuestionOption,
  type MiTaskClickDetail,
  type MiTaskItem,
} from '@mimas-ui/elements';

export const MiTaskList = /* @__PURE__ */ defineComponent({
  name: 'MiTaskList',
  props: {
    heading: { type: String, default: 'Agent Tasks' },
    subtitle: { type: String, default: '' },
    tasks: { type: Array as PropType<MiTaskItem[]>, default: () => [] },
    collapsed: { type: Boolean, default: undefined },
    clickable: { type: Boolean, default: false },
  },
  emits: ['task-click', 'update:collapsed', 'toggle'],
  setup(props, { emit, attrs }) {
    defineMiTaskList();
    return () =>
      h('mi-task-list', {
        ...attrs,
        heading: props.heading,
        subtitle: props.subtitle,
        '.tasks': props.tasks,
        ...(props.collapsed !== undefined ? { '.collapsed': props.collapsed } : {}),
        '.clickable': props.clickable,
        'onMi-task-click': (e: Event) => emit('task-click', (e as CustomEvent<MiTaskClickDetail>).detail),
        'onMi-toggle': (e: Event) => {
          const val = (e as CustomEvent<{ collapsed: boolean }>).detail.collapsed;
          emit('update:collapsed', val);
          emit('toggle', val);
        },
      });
  },
});

export const MiQuestionCard = /* @__PURE__ */ defineComponent({
  name: 'MiQuestionCard',
  props: {
    question: { type: String, default: '' },
    description: { type: String, default: '' },
    stepLabel: { type: String, default: '' },
    options: { type: Array as PropType<MiQuestionOption[]>, default: () => [] },
    selectedIds: { type: Array as PropType<string[]>, default: undefined },
    multiple: { type: Boolean, default: false },
    allowCustom: { type: Boolean, default: true },
    customLabel: { type: String, default: 'Something else...' },
    customPlaceholder: { type: String, default: 'Describe your preference...' },
    submitLabel: { type: String, default: 'Continue' },
    skipLabel: { type: String, default: 'Skip' },
    showSkip: { type: Boolean, default: true },
    customText: { type: String, default: undefined },
  },
  emits: ['change', 'submit', 'skip', 'update:selectedIds', 'update:customText'],
  setup(props, { emit, attrs }) {
    defineMiQuestionCard();
    return () =>
      h('mi-question-card', {
        ...attrs,
        question: props.question,
        description: props.description,
        '.stepLabel': props.stepLabel,
        '.options': props.options,
        ...(props.selectedIds !== undefined ? { '.selectedIds': props.selectedIds } : {}),
        '.multiple': props.multiple,
        '.allowCustom': props.allowCustom,
        '.customLabel': props.customLabel,
        '.customPlaceholder': props.customPlaceholder,
        '.submitLabel': props.submitLabel,
        '.skipLabel': props.skipLabel,
        '.showSkip': props.showSkip,
        ...(props.customText !== undefined ? { '.customText': props.customText } : {}),
        'onMi-change': (e: Event) => {
          const detail = (e as CustomEvent<MiQuestionChangeDetail>).detail;
          emit('update:selectedIds', detail.selectedIds);
          emit('update:customText', detail.customText);
          emit('change', detail);
        },
        'onMi-submit': (e: Event) => emit('submit', (e as CustomEvent<MiQuestionChangeDetail>).detail),
        'onMi-skip': () => emit('skip'),
      });
  },
});

export const MiConversation = /* @__PURE__ */ defineComponent({
  name: 'MiConversation',
  props: {
    messages: { type: Array as PropType<MiConversationMessage[]>, default: () => [] },
    maxHeight: { type: String, default: '420px' },
    emptyText: { type: String, default: 'Start a conversation below.' },
    showActions: { type: Boolean, default: true },
    autoScroll: { type: Boolean, default: true },
  },
  emits: ['message-action'],
  setup(props, { emit, attrs, expose }) {
    defineMiConversation();
    const elRef = ref<MiConversationElement | null>(null);
    expose({
      scrollToBottom: (smooth = false) => elRef.value?.scrollToBottom(smooth),
    });
    return () =>
      h('mi-conversation', {
        ...attrs,
        ref: elRef,
        '.messages': props.messages,
        '.maxHeight': props.maxHeight,
        '.emptyText': props.emptyText,
        '.showActions': props.showActions,
        '.autoScroll': props.autoScroll,
        'onMi-message-action': (e: Event) =>
          emit('message-action', (e as CustomEvent<MiConversationActionDetail>).detail),
      });
  },
});

export const MiAiComposer = /* @__PURE__ */ defineComponent({
  name: 'MiAiComposer',
  props: {
    modelValue: { type: String, default: undefined },
    placeholder: { type: String, default: 'Ask Mimas AI anything... Type / for skills or @ for context' },
    disabled: { type: Boolean, default: false },
    streaming: { type: Boolean, default: false },
    models: { type: Array as PropType<MiAiModelOption[]>, default: () => [] },
    selectedModel: { type: String, default: undefined },
    slashCommands: { type: Array as PropType<MiAiSuggestion[]>, default: () => [] },
    mentions: { type: Array as PropType<MiAiSuggestion[]>, default: () => [] },
    attachments: { type: Array as PropType<string[]>, default: () => [] },
    showAttach: { type: Boolean, default: true },
    showVoice: { type: Boolean, default: true },
    listening: { type: Boolean, default: false },
  },
  emits: ['update:modelValue', 'update:selectedModel', 'update:attachments', 'attachments-change', 'submit', 'stop', 'attach', 'voice-toggle'],
  setup(props, { emit, attrs }) {
    defineMiAiComposer();
    return () =>
      h('mi-ai-composer', {
        ...attrs,
        ...(props.modelValue !== undefined ? { '.value': props.modelValue } : {}),
        placeholder: props.placeholder,
        '.disabled': props.disabled,
        '.streaming': props.streaming,
        '.models': props.models,
        ...(props.selectedModel !== undefined ? { '.selectedModel': props.selectedModel } : {}),
        '.slashCommands': props.slashCommands,
        '.mentions': props.mentions,
        '.attachments': props.attachments,
        '.showAttach': props.showAttach,
        '.showVoice': props.showVoice,
        '.listening': props.listening,
        'onMi-input': (e: Event) => emit('update:modelValue', (e as CustomEvent<{ value: string }>).detail.value),
        'onMi-submit': (e: Event) => {
          emit('update:modelValue', '');
          emit('submit', (e as CustomEvent<MiAiComposerSubmitDetail>).detail);
        },
        'onMi-stop': () => emit('stop'),
        'onMi-attach': () => emit('attach'),
        'onMi-model-change': (e: Event) =>
          emit('update:selectedModel', (e as CustomEvent<{ model: string }>).detail.model),
        'onMi-voice-toggle': (e: Event) =>
          emit('voice-toggle', (e as CustomEvent<{ listening: boolean }>).detail.listening),
        'onMi-attachments-change': (e: Event) => {
          const next = (e as CustomEvent<{ attachments: string[] }>).detail.attachments;
          emit('update:attachments', next);
          emit('attachments-change', next);
        },
      });
  },
});

export const MiAiEditor = /* @__PURE__ */ defineComponent({
  name: 'MiAiEditor',
  props: {
    modelValue: { type: String, default: undefined },
    label: { type: String, default: 'AI Writing Canvas' },
    hint: { type: String, default: 'Select any text to launch Ask AI & formatting' },
    aiLabel: { type: String, default: 'Ask AI' },
    readonly: { type: Boolean, default: false },
  },
  emits: ['update:modelValue', 'change', 'ai-request'],
  setup(props, { emit, attrs, expose }) {
    defineMiAiEditor();
    const elRef = ref<MiAiEditorElement | null>(null);
    expose({
      replaceSelection: (replacement: string) => elRef.value?.replaceSelection(replacement),
    });
    return () =>
      h('mi-ai-editor', {
        ...attrs,
        ref: elRef,
        ...(props.modelValue !== undefined ? { '.value': props.modelValue } : {}),
        label: props.label,
        hint: props.hint,
        '.aiLabel': props.aiLabel,
        '.readonly': props.readonly,
        'onMi-change': (e: Event) => {
          const ce = e as CustomEvent<MiAiEditorChangeDetail>;
          emit('update:modelValue', ce.detail.html);
          emit('change', ce.detail);
        },
        'onMi-ai-request': (e: Event) =>
          emit('ai-request', (e as CustomEvent<MiAiEditorRequestDetail>).detail),
      });
  },
});
