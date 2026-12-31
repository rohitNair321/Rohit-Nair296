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
  numberAttribute,
} from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import {
  defineMiButtonGroup,
  defineMiFileUpload,
  defineMiOtpInput,
  defineMiPasswordInput,
  defineMiSlider,
  defineMiTagInput,
  type MiButtonGroupElement,
  type MiButtonGroupOrientation,
  type MiFileUploadElement,
  type MiOtpInputElement,
  type MiPasswordInputElement,
  type MiPasswordStrength,
  type MiSliderElement,
  type MiTagInputElement,
  type MiUploadedFileItem,
} from '@mimas-ui/elements';


@Component({
  selector: 'mi-otp-input',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => MiOtpInput), multi: true }],
})
export class MiOtpInput implements OnInit, OnChanges, OnDestroy, ControlValueAccessor {
  constructor() {
    defineMiOtpInput();
  }

  private readonly host = inject(ElementRef<MiOtpInputElement>).nativeElement;
  private inputHandler?: (e: Event) => void;
  private completeHandler?: (e: Event) => void;
  private onChange: (val: string) => void = () => {};
  private onTouched: () => void = () => {};

  @Input({ transform: numberAttribute }) length = 6;
  @Input() value = '';
  @Input() label = '';
  @Input() hint = '';
  @Input() error = '';
  @Input({ transform: booleanAttribute }) masked = false;
  @Input({ transform: booleanAttribute }) disabled = false;
  @Input({ transform: booleanAttribute }) alphanumeric = false;

  @Output() readonly miInput = new EventEmitter<CustomEvent<{ value: string }>>();
  @Output() readonly valueChange = new EventEmitter<string>();
  @Output() readonly miComplete = new EventEmitter<CustomEvent<{ value: string }>>();

  ngOnInit(): void {
    this.sync();
    this.inputHandler = (e: Event) => {
      const ce = e as CustomEvent<{ value: string }>;
      this.value = ce.detail.value;
      this.onChange(this.value);
      this.onTouched();
      this.miInput.emit(ce);
      this.valueChange.emit(this.value);
    };
    this.completeHandler = (e: Event) => this.miComplete.emit(e as CustomEvent<{ value: string }>);
    this.host.addEventListener('mi-input', this.inputHandler);
    this.host.addEventListener('mi-complete', this.completeHandler);
  }
  ngOnChanges(): void { this.sync(); }
  ngOnDestroy(): void {
    if (this.inputHandler) this.host.removeEventListener('mi-input', this.inputHandler);
    if (this.completeHandler) this.host.removeEventListener('mi-complete', this.completeHandler);
  }

  writeValue(val: string | null): void { this.value = val ?? ''; this.host.value = this.value; }
  registerOnChange(fn: (val: string) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.disabled = isDisabled; this.host.disabled = isDisabled; }

  private sync(): void {
    this.host.length = this.length;
    this.host.value = this.value;
    this.host.label = this.label;
    this.host.hint = this.hint;
    this.host.error = this.error;
    this.host.masked = this.masked;
    this.host.disabled = this.disabled;
    this.host.alphanumeric = this.alphanumeric;
  }
}

@Component({
  selector: 'mi-password-input',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => MiPasswordInput), multi: true }],
})
export class MiPasswordInput implements OnInit, OnChanges, OnDestroy, ControlValueAccessor {
  constructor() {
    defineMiPasswordInput();
  }

  private readonly host = inject(ElementRef<MiPasswordInputElement>).nativeElement;
  private inputHandler?: (e: Event) => void;
  private onChange: (val: string) => void = () => {};
  private onTouched: () => void = () => {};

  @Input() value = '';
  @Input() label = 'Password';
  @Input() placeholder = 'Enter strong password';
  @Input() error = '';
  @Input({ transform: numberAttribute }) minLength = 8;
  @Input({ transform: booleanAttribute }) showMeter = true;
  @Input({ transform: booleanAttribute }) showRules = true;
  @Input({ transform: booleanAttribute }) generatable = false;
  @Input({ transform: booleanAttribute }) disabled = false;

  @Output() readonly miInput = new EventEmitter<CustomEvent<{ value: string; strength: MiPasswordStrength }>>();
  @Output() readonly valueChange = new EventEmitter<string>();

  ngOnInit(): void {
    this.sync();
    this.inputHandler = (e: Event) => {
      const ce = e as CustomEvent<{ value: string; strength: MiPasswordStrength }>;
      this.value = ce.detail.value;
      this.onChange(this.value);
      this.onTouched();
      this.miInput.emit(ce);
      this.valueChange.emit(this.value);
    };
    this.host.addEventListener('mi-input', this.inputHandler);
  }
  ngOnChanges(): void { this.sync(); }
  ngOnDestroy(): void {
    if (this.inputHandler) this.host.removeEventListener('mi-input', this.inputHandler);
  }

  writeValue(val: string | null): void { this.value = val ?? ''; this.host.value = this.value; }
  registerOnChange(fn: (val: string) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.disabled = isDisabled; this.host.disabled = isDisabled; }

  private sync(): void {
    this.host.value = this.value;
    this.host.label = this.label;
    this.host.placeholder = this.placeholder;
    this.host.error = this.error;
    this.host.minLength = this.minLength;
    this.host.showMeter = this.showMeter;
    this.host.showRules = this.showRules;
    this.host.generatable = this.generatable;
    this.host.disabled = this.disabled;
  }
}

@Component({
  selector: 'mi-slider',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => MiSlider), multi: true }],
})
export class MiSlider implements OnInit, OnChanges, OnDestroy, ControlValueAccessor {
  constructor() {
    defineMiSlider();
  }

  private readonly host = inject(ElementRef<MiSliderElement>).nativeElement;
  private inputHandler?: (e: Event) => void;
  private onChange: (val: number) => void = () => {};
  private onTouched: () => void = () => {};

  @Input({ transform: numberAttribute }) value = 50;
  @Input({ transform: numberAttribute }) min = 0;
  @Input({ transform: numberAttribute }) max = 100;
  @Input({ transform: numberAttribute }) step = 1;
  @Input() label = '';
  @Input() unit = '';
  @Input({ transform: booleanAttribute }) showValue = true;
  @Input({ transform: booleanAttribute }) showBounds = true;
  @Input({ transform: booleanAttribute }) disabled = false;

  @Output() readonly miChange = new EventEmitter<CustomEvent<{ value: number }>>();
  @Output() readonly valueChange = new EventEmitter<number>();

  ngOnInit(): void {
    this.sync();
    this.inputHandler = (e: Event) => {
      const ce = e as CustomEvent<{ value: number }>;
      this.value = ce.detail.value;
      this.onChange(this.value);
      this.onTouched();
      this.miChange.emit(ce);
      this.valueChange.emit(this.value);
    };
    this.host.addEventListener('mi-input', this.inputHandler);
  }
  ngOnChanges(): void { this.sync(); }
  ngOnDestroy(): void {
    if (this.inputHandler) this.host.removeEventListener('mi-input', this.inputHandler);
  }

  writeValue(val: number | null): void { this.value = val ?? this.min; this.host.value = this.value; }
  registerOnChange(fn: (val: number) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.disabled = isDisabled; this.host.disabled = isDisabled; }

  private sync(): void {
    this.host.value = this.value;
    this.host.min = this.min;
    this.host.max = this.max;
    this.host.step = this.step;
    this.host.label = this.label;
    this.host.unit = this.unit;
    this.host.showValue = this.showValue;
    this.host.showBounds = this.showBounds;
    this.host.disabled = this.disabled;
  }
}

@Component({
  selector: 'mi-file-upload',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiFileUpload implements OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiFileUpload();
  }

  private readonly host = inject(ElementRef<MiFileUploadElement>).nativeElement;
  private filesHandler?: (e: Event) => void;

  @Input() label = '';
  @Input() accept = '';
  @Input({ transform: booleanAttribute }) multiple = false;
  @Input({ transform: numberAttribute }) maxSizeMb = 10;
  @Input() hint = 'Drag & drop files here, or click to browse';
  @Input({ transform: booleanAttribute }) disabled = false;

  @Output() readonly miFilesChange = new EventEmitter<CustomEvent<{ files: File[]; items: MiUploadedFileItem[] }>>();

  ngOnInit(): void {
    this.sync();
    this.filesHandler = (e: Event) =>
      this.miFilesChange.emit(e as CustomEvent<{ files: File[]; items: MiUploadedFileItem[] }>);
    this.host.addEventListener('mi-files-change', this.filesHandler);
  }
  ngOnChanges(): void { this.sync(); }
  ngOnDestroy(): void {
    if (this.filesHandler) this.host.removeEventListener('mi-files-change', this.filesHandler);
  }

  private sync(): void {
    this.host.label = this.label;
    this.host.accept = this.accept;
    this.host.multiple = this.multiple;
    this.host.maxSizeMb = this.maxSizeMb;
    this.host.hint = this.hint;
    this.host.disabled = this.disabled;
  }
}

@Component({
  selector: 'mi-tag-input',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => MiTagInput), multi: true }],
})
export class MiTagInput implements OnInit, OnChanges, OnDestroy, ControlValueAccessor {
  constructor() {
    defineMiTagInput();
  }

  private readonly host = inject(ElementRef<MiTagInputElement>).nativeElement;
  private changeHandler?: (e: Event) => void;
  private onChange: (val: string[]) => void = () => {};
  private onTouched: () => void = () => {};

  @Input() value: string[] = [];
  @Input() suggestions: string[] = [];
  @Input() label = '';
  @Input() placeholder = 'Type and press Enter...';
  @Input() hint = '';
  @Input({ transform: numberAttribute }) maxTags = 20;
  @Input({ transform: booleanAttribute }) disabled = false;

  @Output() readonly miChange = new EventEmitter<CustomEvent<{ value: string[] }>>();
  @Output() readonly valueChange = new EventEmitter<string[]>();

  ngOnInit(): void {
    this.sync();
    this.changeHandler = (e: Event) => {
      const ce = e as CustomEvent<{ value: string[] }>;
      this.value = ce.detail.value;
      this.onChange(this.value);
      this.onTouched();
      this.miChange.emit(ce);
      this.valueChange.emit(this.value);
    };
    this.host.addEventListener('mi-change', this.changeHandler);
  }
  ngOnChanges(): void { this.sync(); }
  ngOnDestroy(): void {
    if (this.changeHandler) this.host.removeEventListener('mi-change', this.changeHandler);
  }

  writeValue(val: string[] | null): void { this.value = val ?? []; this.host.value = this.value; }
  registerOnChange(fn: (val: string[]) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.disabled = isDisabled; this.host.disabled = isDisabled; }

  private sync(): void {
    this.host.value = this.value;
    this.host.suggestions = this.suggestions;
    this.host.label = this.label;
    this.host.placeholder = this.placeholder;
    this.host.hint = this.hint;
    this.host.maxTags = this.maxTags;
    this.host.disabled = this.disabled;
  }
}

@Component({
  selector: 'mi-button-group',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiButtonGroup implements OnInit, OnChanges {
  constructor() {
    defineMiButtonGroup();
  }

  private readonly host = inject(ElementRef<MiButtonGroupElement>).nativeElement;

  @Input() orientation: MiButtonGroupOrientation = 'horizontal';
  @Input({ transform: booleanAttribute }) attached = true;
  @Input() label = 'Button group';

  ngOnInit(): void { this.sync(); }
  ngOnChanges(): void { this.sync(); }

  private sync(): void {
    this.host.orientation = this.orientation;
    this.host.attached = this.attached;
    this.host.label = this.label;
  }
}
