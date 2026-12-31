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
  defineMiTextarea,
  type MiTextareaElement,
  type MiTextareaResize,
} from '@mimas-ui/elements';


@Component({
  selector: 'mi-textarea',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MiTextarea),
      multi: true,
    },
  ],
})
export class MiTextarea implements ControlValueAccessor, OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiTextarea();
  }

  private readonly host = inject(ElementRef<MiTextareaElement>).nativeElement;
  private onChangeFn: (val: string) => void = () => {};
  private onTouchedFn: () => void = () => {};

  private inputHandler?: (e: Event) => void;
  private changeHandler?: (e: Event) => void;
  private blurHandler?: () => void;

  @Input() value = '';
  @Input() label = '';
  @Input() placeholder = '';
  @Input() hint = '';
  @Input() error = '';
  @Input() name = '';
  @Input({ transform: numberAttribute }) rows = 3;
  @Input() maxLength?: number;
  @Input({ transform: booleanAttribute }) autoResize = false;
  @Input() resize: MiTextareaResize = 'vertical';
  @Input({ transform: booleanAttribute }) disabled = false;
  @Input({ transform: booleanAttribute }) readonly = false;
  @Input({ transform: booleanAttribute }) required = false;

  @Output() readonly miInput = new EventEmitter<CustomEvent<{ value: string }>>();
  @Output() readonly miChange = new EventEmitter<CustomEvent<{ value: string }>>();
  @Output() readonly valueChange = new EventEmitter<string>();
  @Output() readonly miBlur = new EventEmitter<Event>();

  ngOnInit(): void {
    this.syncProps();
    this.inputHandler = (e: Event) => {
      const ce = e as CustomEvent<{ value: string }>;
      this.value = ce.detail.value;
      this.onChangeFn(this.value);
      this.miInput.emit(ce);
      this.valueChange.emit(this.value);
    };
    this.changeHandler = (e: Event) => {
      const ce = e as CustomEvent<{ value: string }>;
      const changed = ce.detail.value !== this.value;
      this.value = ce.detail.value;
      this.onChangeFn(this.value);
      this.miChange.emit(ce);
      if (changed) this.valueChange.emit(this.value);
    };
    this.blurHandler = () => {
      this.onTouchedFn();
      this.miBlur.emit(new Event('mi-blur'));
    };

    this.host.addEventListener('mi-input', this.inputHandler);
    this.host.addEventListener('mi-change', this.changeHandler);
    this.host.addEventListener('mi-blur', this.blurHandler);
  }

  ngOnChanges(): void {
    this.syncProps();
  }

  ngOnDestroy(): void {
    if (this.inputHandler) this.host.removeEventListener('mi-input', this.inputHandler);
    if (this.changeHandler) this.host.removeEventListener('mi-change', this.changeHandler);
    if (this.blurHandler) this.host.removeEventListener('mi-blur', this.blurHandler);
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

  private syncProps(): void {
    this.host.value = this.value ?? '';
    this.host.label = this.label;
    this.host.placeholder = this.placeholder;
    this.host.hint = this.hint;
    this.host.error = this.error;
    this.host.name = this.name;
    this.host.rows = this.rows;
    this.host.maxLength = this.maxLength;
    this.host.autoResize = this.autoResize;
    this.host.resize = this.resize;
    this.host.disabled = this.disabled;
    this.host.readonly = this.readonly;
    this.host.required = this.required;
  }
}
