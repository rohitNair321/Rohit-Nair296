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
  defineMiInput,
  type MiInputElement,
  type MiInputSize,
  type MiInputType,
} from '@mimas-ui/elements';


@Component({
  selector: 'mi-input',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MiInput),
      multi: true,
    },
  ],
})
export class MiInput implements ControlValueAccessor, OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiInput();
  }

  private readonly host = inject(ElementRef<MiInputElement>).nativeElement;
  private onChangeFn: (val: string) => void = () => {};
  private onTouchedFn: () => void = () => {};

  private inputHandler?: (e: Event) => void;
  private changeHandler?: (e: Event) => void;
  private blurHandler?: () => void;
  private clearHandler?: (e: Event) => void;

  @Input() value = '';
  @Input() type: MiInputType = 'text';
  @Input() label = '';
  @Input() placeholder = '';
  @Input() hint = '';
  @Input() error = '';
  @Input() size: MiInputSize = 'md';
  @Input() name = '';
  @Input() autocomplete = 'off';
  @Input({ transform: booleanAttribute }) disabled = false;
  @Input({ transform: booleanAttribute }) readonly = false;
  @Input({ transform: booleanAttribute }) required = false;
  @Input({ transform: booleanAttribute }) clearable = false;

  @Output() readonly miInput = new EventEmitter<CustomEvent<{ value: string }>>();
  @Output() readonly miChange = new EventEmitter<CustomEvent<{ value: string }>>();
  @Output() readonly valueChange = new EventEmitter<string>();
  @Output() readonly miClear = new EventEmitter<Event>();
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
    this.clearHandler = (e: Event) => this.miClear.emit(e);

    this.host.addEventListener('mi-input', this.inputHandler);
    this.host.addEventListener('mi-change', this.changeHandler);
    this.host.addEventListener('mi-blur', this.blurHandler);
    this.host.addEventListener('mi-clear', this.clearHandler);
  }

  ngOnChanges(): void {
    this.syncProps();
  }

  ngOnDestroy(): void {
    if (this.inputHandler) this.host.removeEventListener('mi-input', this.inputHandler);
    if (this.changeHandler) this.host.removeEventListener('mi-change', this.changeHandler);
    if (this.blurHandler) this.host.removeEventListener('mi-blur', this.blurHandler);
    if (this.clearHandler) this.host.removeEventListener('mi-clear', this.clearHandler);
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
    this.host.type = this.type;
    this.host.label = this.label;
    this.host.placeholder = this.placeholder;
    this.host.hint = this.hint;
    this.host.error = this.error;
    this.host.size = this.size;
    this.host.name = this.name;
    this.host.autocomplete = this.autocomplete;
    this.host.disabled = this.disabled;
    this.host.readonly = this.readonly;
    this.host.required = this.required;
    this.host.clearable = this.clearable;
  }
}
