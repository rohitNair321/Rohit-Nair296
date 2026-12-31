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
  defineMiRadioGroup,
  type MiRadioGroupElement,
  type MiRadioOption,
  type MiRadioOrientation,
  type MiRadioVariant,
} from '@mimas-ui/elements';


@Component({
  selector: 'mi-radio-group',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MiRadioGroup),
      multi: true,
    },
  ],
})
export class MiRadioGroup implements ControlValueAccessor, OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiRadioGroup();
  }

  private readonly host = inject(ElementRef<MiRadioGroupElement>).nativeElement;
  private onChangeFn: (val: string) => void = () => {};
  private onTouchedFn: () => void = () => {};

  private changeHandler?: (e: Event) => void;
  private blurHandler?: () => void;

  @Input() options: MiRadioOption[] = [];
  @Input() value = '';
  @Input() label = '';
  @Input() hint = '';
  @Input() error = '';
  @Input() orientation: MiRadioOrientation = 'vertical';
  @Input() variant: MiRadioVariant = 'default';
  @Input({ transform: booleanAttribute }) disabled = false;
  @Input({ transform: booleanAttribute }) sound = false;

  @Output() readonly miChange = new EventEmitter<
    CustomEvent<{ value: string; option: MiRadioOption }>
  >();
  @Output() readonly valueChange = new EventEmitter<string>();

  ngOnInit(): void {
    this.syncProps();
    this.changeHandler = (e: Event) => {
      const ce = e as CustomEvent<{ value: string; option: MiRadioOption }>;
      this.value = ce.detail.value;
      this.onChangeFn(this.value);
      this.miChange.emit(ce);
      this.valueChange.emit(this.value);
    };
    this.blurHandler = () => this.onTouchedFn();
    this.host.addEventListener('mi-change', this.changeHandler);
    this.host.addEventListener('mi-blur', this.blurHandler);
  }

  ngOnChanges(): void {
    this.syncProps();
  }

  ngOnDestroy(): void {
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
    this.host.options = this.options;
    this.host.value = this.value ?? '';
    this.host.label = this.label;
    this.host.hint = this.hint;
    this.host.error = this.error;
    this.host.orientation = this.orientation;
    this.host.variant = this.variant;
    this.host.disabled = this.disabled;
    this.host.sound = this.sound;
  }
}
