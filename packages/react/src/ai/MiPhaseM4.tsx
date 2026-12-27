import React, { useEffect, useRef } from 'react';
import {
  defineMiAiComposer,
  defineMiAiEditor,
  defineMiConversation,
  defineMiQuestionCard,
  defineMiTaskList,
  type MiAiComposerElement,
  type MiAiComposerSubmitDetail,
  type MiAiEditorChangeDetail,
  type MiAiEditorElement,
  type MiAiEditorRequestDetail,
  type MiAiModelOption,
  type MiAiSuggestion,
  type MiConversationActionDetail,
  type MiConversationElement,
  type MiConversationMessage,
  type MiQuestionCardElement,
  type MiQuestionChangeDetail,
  type MiQuestionOption,
  type MiTaskClickDetail,
  type MiTaskItem,
  type MiTaskListElement,
} from '@mimas-ui/elements';

export interface MiTaskListProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onToggle'> {
  heading?: string;
  subtitle?: string;
  tasks: MiTaskItem[];
  collapsed?: boolean;
  clickable?: boolean;
  onTaskClick?: (detail: MiTaskClickDetail, event: CustomEvent<MiTaskClickDetail>) => void;
  onToggle?: (collapsed: boolean) => void;
}

export const MiTaskList = /* @__PURE__ */ React.forwardRef<MiTaskListElement, MiTaskListProps>(function MiTaskList(
  { heading = 'Agent Tasks', subtitle = '', tasks, collapsed, clickable = false, onTaskClick, onToggle, className, style, ...rest },
  forwardedRef
) {
  defineMiTaskList();
  const ref = useRef<MiTaskListElement | null>(null);
  const setRef = (node: MiTaskListElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.heading = heading;
    el.subtitle = subtitle;
    el.tasks = tasks;
    if (collapsed !== undefined) el.collapsed = collapsed;
    el.clickable = clickable;
  }, [heading, subtitle, tasks, collapsed, clickable]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onTaskClick) return;
    const h = (e: Event) => {
      const ce = e as CustomEvent<MiTaskClickDetail>;
      onTaskClick(ce.detail, ce);
    };
    el.addEventListener('mi-task-click', h);
    return () => el.removeEventListener('mi-task-click', h);
  }, [onTaskClick]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onToggle) return;
    const h = (e: Event) => onToggle((e as CustomEvent<{ collapsed: boolean }>).detail.collapsed);
    el.addEventListener('mi-toggle', h);
    return () => el.removeEventListener('mi-toggle', h);
  }, [onToggle]);

  return React.createElement('mi-task-list', { ...rest, ref: setRef, class: className, style });
});

export interface MiQuestionCardProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange' | 'onSubmit'> {
  question: string;
  description?: string;
  stepLabel?: string;
  options: MiQuestionOption[];
  selectedIds?: string[];
  multiple?: boolean;
  allowCustom?: boolean;
  customLabel?: string;
  customPlaceholder?: string;
  submitLabel?: string;
  skipLabel?: string;
  showSkip?: boolean;
  customText?: string;
  onChange?: (detail: MiQuestionChangeDetail, event: CustomEvent<MiQuestionChangeDetail>) => void;
  onSubmit?: (detail: MiQuestionChangeDetail, event: CustomEvent<MiQuestionChangeDetail>) => void;
  onSkip?: (event: Event) => void;
}

export const MiQuestionCard = /* @__PURE__ */ React.forwardRef<MiQuestionCardElement, MiQuestionCardProps>(
  function MiQuestionCard(
    {
      question,
      description = '',
      stepLabel = '',
      options,
      selectedIds,
      multiple = false,
      allowCustom = true,
      customLabel = 'Something else...',
      customPlaceholder = 'Describe your preference...',
      submitLabel = 'Continue',
      skipLabel = 'Skip',
      showSkip = true,
      customText,
      onChange,
      onSubmit,
      onSkip,
      className,
      style,
      ...rest
    },
    forwardedRef
  ) {
    defineMiQuestionCard();
    const ref = useRef<MiQuestionCardElement | null>(null);
    const setRef = (node: MiQuestionCardElement | null) => {
      ref.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    };

    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      el.question = question;
      el.description = description;
      el.stepLabel = stepLabel;
      el.options = options;
      if (selectedIds !== undefined) el.selectedIds = selectedIds;
      el.multiple = multiple;
      el.allowCustom = allowCustom;
      el.customLabel = customLabel;
      el.customPlaceholder = customPlaceholder;
      el.submitLabel = submitLabel;
      el.skipLabel = skipLabel;
      el.showSkip = showSkip;
      if (customText !== undefined) el.customText = customText;
    }, [
      question,
      description,
      stepLabel,
      options,
      selectedIds,
      multiple,
      allowCustom,
      customLabel,
      customPlaceholder,
      submitLabel,
      skipLabel,
      showSkip,
      customText,
    ]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !onChange) return;
      const h = (e: Event) => {
        const ce = e as CustomEvent<MiQuestionChangeDetail>;
        onChange(ce.detail, ce);
      };
      el.addEventListener('mi-change', h);
      return () => el.removeEventListener('mi-change', h);
    }, [onChange]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !onSubmit) return;
      const h = (e: Event) => {
        const ce = e as CustomEvent<MiQuestionChangeDetail>;
        onSubmit(ce.detail, ce);
      };
      el.addEventListener('mi-submit', h);
      return () => el.removeEventListener('mi-submit', h);
    }, [onSubmit]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !onSkip) return;
      el.addEventListener('mi-skip', onSkip);
      return () => el.removeEventListener('mi-skip', onSkip);
    }, [onSkip]);

    return React.createElement('mi-question-card', { ...rest, ref: setRef, class: className, style });
  }
);

export interface MiConversationProps extends React.HTMLAttributes<HTMLElement> {
  messages: MiConversationMessage[];
  maxHeight?: string;
  emptyText?: string;
  showActions?: boolean;
  autoScroll?: boolean;
  onMessageAction?: (detail: MiConversationActionDetail, event: CustomEvent<MiConversationActionDetail>) => void;
}

export const MiConversation = /* @__PURE__ */ React.forwardRef<MiConversationElement, MiConversationProps>(
  function MiConversation(
    { messages, maxHeight = '420px', emptyText = 'Start a conversation below.', showActions = true, autoScroll = true, onMessageAction, className, style, ...rest },
    forwardedRef
  ) {
    defineMiConversation();
    const ref = useRef<MiConversationElement | null>(null);
    const setRef = (node: MiConversationElement | null) => {
      ref.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    };

    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      el.messages = messages;
      el.maxHeight = maxHeight;
      el.emptyText = emptyText;
      el.showActions = showActions;
      el.autoScroll = autoScroll;
    }, [messages, maxHeight, emptyText, showActions, autoScroll]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !onMessageAction) return;
      const h = (e: Event) => {
        const ce = e as CustomEvent<MiConversationActionDetail>;
        onMessageAction(ce.detail, ce);
      };
      el.addEventListener('mi-message-action', h);
      return () => el.removeEventListener('mi-message-action', h);
    }, [onMessageAction]);

    return React.createElement('mi-conversation', { ...rest, ref: setRef, class: className, style });
  }
);

export interface MiAiComposerProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onSubmit' | 'onInput'> {
  value?: string;
  placeholder?: string;
  disabled?: boolean;
  streaming?: boolean;
  models?: MiAiModelOption[];
  selectedModel?: string;
  slashCommands?: MiAiSuggestion[];
  mentions?: MiAiSuggestion[];
  attachments?: string[];
  showAttach?: boolean;
  showVoice?: boolean;
  listening?: boolean;
  onInput?: (value: string) => void;
  onSubmit?: (detail: MiAiComposerSubmitDetail, event: CustomEvent<MiAiComposerSubmitDetail>) => void;
  onStop?: () => void;
  onAttach?: () => void;
  onModelChange?: (model: string) => void;
  onVoiceToggle?: (listening: boolean) => void;
  onAttachmentsChange?: (attachments: string[]) => void;
}

export const MiAiComposer = /* @__PURE__ */ React.forwardRef<MiAiComposerElement, MiAiComposerProps>(
  function MiAiComposer(
    {
      value,
      placeholder = 'Ask Mimas AI anything... Type / for skills or @ for context',
      disabled = false,
      streaming = false,
      models,
      selectedModel,
      slashCommands,
      mentions,
      attachments,
      showAttach = true,
      showVoice = true,
      listening = false,
      onInput,
      onSubmit,
      onStop,
      onAttach,
      onModelChange,
      onVoiceToggle,
      onAttachmentsChange,
      className,
      style,
      ...rest
    },
    forwardedRef
  ) {
    defineMiAiComposer();
    const ref = useRef<MiAiComposerElement | null>(null);
    const setRef = (node: MiAiComposerElement | null) => {
      ref.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    };

    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      if (value !== undefined) el.value = value;
      el.placeholder = placeholder;
      el.disabled = disabled;
      el.streaming = streaming;
      if (models !== undefined) el.models = models;
      if (selectedModel !== undefined) el.selectedModel = selectedModel;
      if (slashCommands !== undefined) el.slashCommands = slashCommands;
      if (mentions !== undefined) el.mentions = mentions;
      if (attachments !== undefined) el.attachments = attachments;
      el.showAttach = showAttach;
      el.showVoice = showVoice;
      el.listening = listening;
    }, [value, placeholder, disabled, streaming, models, selectedModel, slashCommands, mentions, attachments, showAttach, showVoice, listening]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !onInput) return;
      const h = (e: Event) => onInput((e as CustomEvent<{ value: string }>).detail.value);
      el.addEventListener('mi-input', h);
      return () => el.removeEventListener('mi-input', h);
    }, [onInput]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !onSubmit) return;
      const h = (e: Event) => {
        const ce = e as CustomEvent<MiAiComposerSubmitDetail>;
        onSubmit(ce.detail, ce);
      };
      el.addEventListener('mi-submit', h);
      return () => el.removeEventListener('mi-submit', h);
    }, [onSubmit]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !onStop) return;
      el.addEventListener('mi-stop', onStop);
      return () => el.removeEventListener('mi-stop', onStop);
    }, [onStop]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !onAttach) return;
      el.addEventListener('mi-attach', onAttach);
      return () => el.removeEventListener('mi-attach', onAttach);
    }, [onAttach]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !onModelChange) return;
      const h = (e: Event) => onModelChange((e as CustomEvent<{ model: string }>).detail.model);
      el.addEventListener('mi-model-change', h);
      return () => el.removeEventListener('mi-model-change', h);
    }, [onModelChange]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !onVoiceToggle) return;
      const h = (e: Event) => onVoiceToggle((e as CustomEvent<{ listening: boolean }>).detail.listening);
      el.addEventListener('mi-voice-toggle', h);
      return () => el.removeEventListener('mi-voice-toggle', h);
    }, [onVoiceToggle]);

    useEffect(() => {
      const el = ref.current;
      if (!el || !onAttachmentsChange) return;
      const h = (e: Event) => onAttachmentsChange((e as CustomEvent<{ attachments: string[] }>).detail.attachments);
      el.addEventListener('mi-attachments-change', h);
      return () => el.removeEventListener('mi-attachments-change', h);
    }, [onAttachmentsChange]);

    return React.createElement('mi-ai-composer', { ...rest, ref: setRef, class: className, style });
  }
);

export interface MiAiEditorProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange'> {
  value?: string;
  label?: string;
  hint?: string;
  aiLabel?: string;
  readonly?: boolean;
  onChange?: (detail: MiAiEditorChangeDetail, event: CustomEvent<MiAiEditorChangeDetail>) => void;
  onAiRequest?: (detail: MiAiEditorRequestDetail, event: CustomEvent<MiAiEditorRequestDetail>) => void;
}

export const MiAiEditor = /* @__PURE__ */ React.forwardRef<MiAiEditorElement, MiAiEditorProps>(function MiAiEditor(
  {
    value,
    label = 'AI Writing Canvas',
    hint = 'Select any text to launch Ask AI & formatting',
    aiLabel = 'Ask AI',
    readonly = false,
    onChange,
    onAiRequest,
    className,
    style,
    ...rest
  },
  forwardedRef
) {
  defineMiAiEditor();
  const ref = useRef<MiAiEditorElement | null>(null);
  const setRef = (node: MiAiEditorElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (value !== undefined) el.value = value;
    el.label = label;
    el.hint = hint;
    el.aiLabel = aiLabel;
    el.readonly = readonly;
  }, [value, label, hint, aiLabel, readonly]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onChange) return;
    const h = (e: Event) => {
      const ce = e as CustomEvent<MiAiEditorChangeDetail>;
      onChange(ce.detail, ce);
    };
    el.addEventListener('mi-change', h);
    return () => el.removeEventListener('mi-change', h);
  }, [onChange]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onAiRequest) return;
    const h = (e: Event) => {
      const ce = e as CustomEvent<MiAiEditorRequestDetail>;
      onAiRequest(ce.detail, ce);
    };
    el.addEventListener('mi-ai-request', h);
    return () => el.removeEventListener('mi-ai-request', h);
  }, [onAiRequest]);

  return React.createElement('mi-ai-editor', { ...rest, ref: setRef, class: className, style });
});
