import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  booleanAttribute,
  forwardRef,
  inject,
} from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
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

@Component({
  selector: 'mi-task-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
})
export class MiTaskList implements OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiTaskList();
  }

  private readonly host = inject(ElementRef<MiTaskListElement>).nativeElement;
  private clickHandler?: (e: Event) => void;
  private toggleHandler?: (e: Event) => void;

  @Input() heading = 'Agent Tasks';
  @Input() subtitle = '';
  @Input() tasks: MiTaskItem[] = [];
  @Input({ transform: booleanAttribute }) collapsed = false;
  @Input({ transform: booleanAttribute }) clickable = false;

  @Output() readonly miTaskClick = new EventEmitter<CustomEvent<MiTaskClickDetail>>();
  @Output() readonly miToggle = new EventEmitter<CustomEvent<{ collapsed: boolean }>>();

  ngOnInit(): void {
    this.sync();
    this.clickHandler = (e: Event) => this.miTaskClick.emit(e as CustomEvent<MiTaskClickDetail>);
    this.toggleHandler = (e: Event) => {
      const ce = e as CustomEvent<{ collapsed: boolean }>;
      this.collapsed = ce.detail.collapsed;
      this.miToggle.emit(ce);
    };
    this.host.addEventListener('mi-task-click', this.clickHandler);
    this.host.addEventListener('mi-toggle', this.toggleHandler);
  }

  ngOnChanges(): void {
    this.sync();
  }

  ngOnDestroy(): void {
    if (this.clickHandler) this.host.removeEventListener('mi-task-click', this.clickHandler);
    if (this.toggleHandler) this.host.removeEventListener('mi-toggle', this.toggleHandler);
  }

  private sync(): void {
    this.host.heading = this.heading;
    this.host.subtitle = this.subtitle;
    this.host.tasks = this.tasks;
    this.host.collapsed = this.collapsed;
    this.host.clickable = this.clickable;
  }
}

@Component({
  selector: 'mi-question-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
})
export class MiQuestionCard implements OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiQuestionCard();
  }

  private readonly host = inject(ElementRef<MiQuestionCardElement>).nativeElement;
  private changeHandler?: (e: Event) => void;
  private submitHandler?: (e: Event) => void;
  private skipHandler?: (e: Event) => void;

  @Input() question = '';
  @Input() description = '';
  @Input() stepLabel = '';
  @Input() options: MiQuestionOption[] = [];
  @Input() selectedIds: string[] = [];
  @Input({ transform: booleanAttribute }) multiple = false;
  @Input({ transform: booleanAttribute }) allowCustom = true;
  @Input() customLabel = 'Something else...';
  @Input() customPlaceholder = 'Describe your preference...';
  @Input() submitLabel = 'Continue';
  @Input() skipLabel = 'Skip';
  @Input({ transform: booleanAttribute }) showSkip = true;
  @Input() customText = '';

  @Output() readonly miChange = new EventEmitter<CustomEvent<MiQuestionChangeDetail>>();
  @Output() readonly miSubmit = new EventEmitter<CustomEvent<MiQuestionChangeDetail>>();
  @Output() readonly miSkip = new EventEmitter<Event>();

  ngOnInit(): void {
    this.sync();
    this.changeHandler = (e: Event) => {
      const ce = e as CustomEvent<MiQuestionChangeDetail>;
      this.selectedIds = ce.detail.selectedIds;
      this.customText = ce.detail.customText;
      this.miChange.emit(ce);
    };
    this.submitHandler = (e: Event) => this.miSubmit.emit(e as CustomEvent<MiQuestionChangeDetail>);
    this.skipHandler = (e: Event) => this.miSkip.emit(e);
    this.host.addEventListener('mi-change', this.changeHandler);
    this.host.addEventListener('mi-submit', this.submitHandler);
    this.host.addEventListener('mi-skip', this.skipHandler);
  }

  ngOnChanges(): void {
    this.sync();
  }

  ngOnDestroy(): void {
    if (this.changeHandler) this.host.removeEventListener('mi-change', this.changeHandler);
    if (this.submitHandler) this.host.removeEventListener('mi-submit', this.submitHandler);
    if (this.skipHandler) this.host.removeEventListener('mi-skip', this.skipHandler);
  }

  private sync(): void {
    this.host.question = this.question;
    this.host.description = this.description;
    this.host.stepLabel = this.stepLabel;
    this.host.options = this.options;
    this.host.selectedIds = this.selectedIds;
    this.host.multiple = this.multiple;
    this.host.allowCustom = this.allowCustom;
    this.host.customLabel = this.customLabel;
    this.host.customPlaceholder = this.customPlaceholder;
    this.host.submitLabel = this.submitLabel;
    this.host.skipLabel = this.skipLabel;
    this.host.showSkip = this.showSkip;
    this.host.customText = this.customText;
  }
}

@Component({
  selector: 'mi-conversation',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
})
export class MiConversation implements OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiConversation();
  }

  private readonly host = inject(ElementRef<MiConversationElement>).nativeElement;
  private actionHandler?: (e: Event) => void;

  @Input() messages: MiConversationMessage[] = [];
  @Input() maxHeight = '420px';
  @Input() emptyText = 'Start a conversation below.';
  @Input({ transform: booleanAttribute }) showActions = true;
  @Input({ transform: booleanAttribute }) autoScroll = true;

  @Output() readonly miMessageAction = new EventEmitter<CustomEvent<MiConversationActionDetail>>();

  ngOnInit(): void {
    this.sync();
    this.actionHandler = (e: Event) => this.miMessageAction.emit(e as CustomEvent<MiConversationActionDetail>);
    this.host.addEventListener('mi-message-action', this.actionHandler);
  }

  ngOnChanges(): void {
    this.sync();
  }

  ngOnDestroy(): void {
    if (this.actionHandler) this.host.removeEventListener('mi-message-action', this.actionHandler);
  }

  public scrollToBottom(smooth = false): void {
    this.host.scrollToBottom(smooth);
  }

  private sync(): void {
    this.host.messages = this.messages;
    this.host.maxHeight = this.maxHeight;
    this.host.emptyText = this.emptyText;
    this.host.showActions = this.showActions;
    this.host.autoScroll = this.autoScroll;
  }
}

@Component({
  selector: 'mi-ai-composer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MiAiComposer),
      multi: true,
    },
  ],
})
export class MiAiComposer implements ControlValueAccessor, OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiAiComposer();
  }

  private readonly host = inject(ElementRef<MiAiComposerElement>).nativeElement;
  private onChangeFn: (val: string) => void = () => {};
  private onTouchedFn: () => void = () => {};

  private inputHandler?: (e: Event) => void;
  private submitHandler?: (e: Event) => void;
  private stopHandler?: (e: Event) => void;
  private attachHandler?: (e: Event) => void;
  private modelHandler?: (e: Event) => void;
  private voiceHandler?: (e: Event) => void;
  private attachmentsHandler?: (e: Event) => void;

  @Input() value = '';
  @Input() placeholder = 'Ask Mimas AI anything... Type / for skills or @ for context';
  @Input({ transform: booleanAttribute }) disabled = false;
  @Input({ transform: booleanAttribute }) streaming = false;
  @Input() models: MiAiModelOption[] = [];
  @Input() selectedModel = '';
  @Input() slashCommands: MiAiSuggestion[] = [];
  @Input() mentions: MiAiSuggestion[] = [];
  @Input() attachments: string[] = [];
  @Input({ transform: booleanAttribute }) showAttach = true;
  @Input({ transform: booleanAttribute }) showVoice = true;
  @Input({ transform: booleanAttribute }) listening = false;

  @Output() readonly miInput = new EventEmitter<CustomEvent<{ value: string }>>();
  @Output() readonly valueChange = new EventEmitter<string>();
  @Output() readonly miSubmit = new EventEmitter<CustomEvent<MiAiComposerSubmitDetail>>();
  @Output() readonly miStop = new EventEmitter<Event>();
  @Output() readonly miAttach = new EventEmitter<Event>();
  @Output() readonly miModelChange = new EventEmitter<CustomEvent<{ model: string }>>();
  @Output() readonly miVoiceToggle = new EventEmitter<CustomEvent<{ listening: boolean }>>();
  @Output() readonly miAttachmentsChange = new EventEmitter<CustomEvent<{ attachments: string[] }>>();

  ngOnInit(): void {
    this.sync();
    this.inputHandler = (e: Event) => {
      const ce = e as CustomEvent<{ value: string }>;
      this.value = ce.detail.value;
      this.onChangeFn(this.value);
      this.miInput.emit(ce);
      this.valueChange.emit(this.value);
    };
    this.submitHandler = (e: Event) => {
      this.value = '';
      this.onChangeFn('');
      this.onTouchedFn();
      this.valueChange.emit('');
      this.miSubmit.emit(e as CustomEvent<MiAiComposerSubmitDetail>);
    };
    this.stopHandler = (e: Event) => this.miStop.emit(e);
    this.attachHandler = (e: Event) => this.miAttach.emit(e);
    this.modelHandler = (e: Event) => {
      const ce = e as CustomEvent<{ model: string }>;
      this.selectedModel = ce.detail.model;
      this.miModelChange.emit(ce);
    };
    this.voiceHandler = (e: Event) => this.miVoiceToggle.emit(e as CustomEvent<{ listening: boolean }>);
    this.attachmentsHandler = (e: Event) => {
      const ce = e as CustomEvent<{ attachments: string[] }>;
      this.attachments = ce.detail.attachments;
      this.miAttachmentsChange.emit(ce);
    };

    this.host.addEventListener('mi-input', this.inputHandler);
    this.host.addEventListener('mi-submit', this.submitHandler);
    this.host.addEventListener('mi-stop', this.stopHandler);
    this.host.addEventListener('mi-attach', this.attachHandler);
    this.host.addEventListener('mi-model-change', this.modelHandler);
    this.host.addEventListener('mi-voice-toggle', this.voiceHandler);
    this.host.addEventListener('mi-attachments-change', this.attachmentsHandler);
  }

  ngOnChanges(): void {
    this.sync();
  }

  ngOnDestroy(): void {
    if (this.inputHandler) this.host.removeEventListener('mi-input', this.inputHandler);
    if (this.submitHandler) this.host.removeEventListener('mi-submit', this.submitHandler);
    if (this.stopHandler) this.host.removeEventListener('mi-stop', this.stopHandler);
    if (this.attachHandler) this.host.removeEventListener('mi-attach', this.attachHandler);
    if (this.modelHandler) this.host.removeEventListener('mi-model-change', this.modelHandler);
    if (this.voiceHandler) this.host.removeEventListener('mi-voice-toggle', this.voiceHandler);
    if (this.attachmentsHandler) this.host.removeEventListener('mi-attachments-change', this.attachmentsHandler);
  }

  writeValue(val: string | null): void {
    this.value = val ?? '';
    this.host.value = this.value;
  }

  registerOnChange(fn: (val: string) => void): void {
    this.onChangeFn = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouchedFn = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
    this.host.disabled = isDisabled;
  }

  private sync(): void {
    this.host.value = this.value ?? '';
    this.host.placeholder = this.placeholder;
    this.host.disabled = this.disabled;
    this.host.streaming = this.streaming;
    this.host.models = this.models;
    this.host.selectedModel = this.selectedModel;
    this.host.slashCommands = this.slashCommands;
    this.host.mentions = this.mentions;
    this.host.attachments = this.attachments;
    this.host.showAttach = this.showAttach;
    this.host.showVoice = this.showVoice;
    this.host.listening = this.listening;
  }
}

@Component({
  selector: 'mi-ai-editor',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MiAiEditor),
      multi: true,
    },
  ],
})
export class MiAiEditor implements ControlValueAccessor, OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiAiEditor();
  }

  private readonly host = inject(ElementRef<MiAiEditorElement>).nativeElement;
  private onChangeFn: (val: string) => void = () => {};
  private onTouchedFn: () => void = () => {};
  private changeHandler?: (e: Event) => void;
  private aiHandler?: (e: Event) => void;

  @Input() value = '';
  @Input() label = 'AI Writing Canvas';
  @Input() hint = 'Select any text to launch Ask AI & formatting';
  @Input() aiLabel = 'Ask AI';
  @Input({ transform: booleanAttribute }) readonly = false;

  @Output() readonly miChange = new EventEmitter<CustomEvent<MiAiEditorChangeDetail>>();
  @Output() readonly valueChange = new EventEmitter<string>();
  @Output() readonly miAiRequest = new EventEmitter<CustomEvent<MiAiEditorRequestDetail>>();

  ngOnInit(): void {
    this.sync();
    this.changeHandler = (e: Event) => {
      const ce = e as CustomEvent<MiAiEditorChangeDetail>;
      this.value = ce.detail.html;
      this.onChangeFn(this.value);
      this.onTouchedFn();
      this.miChange.emit(ce);
      this.valueChange.emit(this.value);
    };
    this.aiHandler = (e: Event) => this.miAiRequest.emit(e as CustomEvent<MiAiEditorRequestDetail>);
    this.host.addEventListener('mi-change', this.changeHandler);
    this.host.addEventListener('mi-ai-request', this.aiHandler);
  }

  ngOnChanges(): void {
    this.sync();
  }

  ngOnDestroy(): void {
    if (this.changeHandler) this.host.removeEventListener('mi-change', this.changeHandler);
    if (this.aiHandler) this.host.removeEventListener('mi-ai-request', this.aiHandler);
  }

  writeValue(val: string | null): void {
    this.value = val ?? '';
    this.host.value = this.value;
  }

  registerOnChange(fn: (val: string) => void): void {
    this.onChangeFn = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouchedFn = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.readonly = isDisabled;
    this.host.readonly = isDisabled;
  }

  public replaceSelection(replacement: string): void {
    this.host.replaceSelection(replacement);
  }

  private sync(): void {
    this.host.value = this.value ?? '';
    this.host.label = this.label;
    this.host.hint = this.hint;
    this.host.aiLabel = this.aiLabel;
    this.host.readonly = this.readonly;
  }
}
