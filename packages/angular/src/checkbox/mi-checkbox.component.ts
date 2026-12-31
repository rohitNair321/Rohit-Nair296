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
  defineMiCheckbox,
  type MiCheckboxElement,
  type MiCheckboxSize,
} from '@mimas-ui/elements';


@Component({
  selector: 'mi-checkbox',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MiCheckbox),
      multi: true,
    },
  ],
})
export class MiCheckbox implements ControlValueAccessor, OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiCheckbox();
  }

  private readonly host = inject(ElementRef<MiCheckboxElement>).nativeElement;
  private onChangeFn: (val: boolean) => void = () => {};
  private onTouchedFn: () => void = () => {};

  private changeHandler?: (e: Event) => void;
  private blurHandler?: () => void;

  @Input({ transform: booleanAttribute }) checked = false;
  @Input({ transform: booleanAttribute }) indeterminate = false;
  @Input() label = '';
  @Input() description = '';
  @Input() size: MiCheckboxSize = 'md';
  @Input({ transform: booleanAttribute }) disabled = false;
  @Input({ transform: booleanAttribute }) sound = false;

  @Output() readonly miChange = new EventEmitter<CustomEvent<{ checked: boolean }>>();
  @Output() readonly checkedChange = new EventEmitter<boolean>();

  ngOnInit(): void {
    this.syncProps();
    this.changeHandler = (e: Event) => {
      const ce = e as CustomEvent<{ checked: boolean }>;
      this.checked = ce.detail.checked;
      this.onChangeFn(this.checked);
      this.miChange.emit(ce);
      this.checkedChange.emit(this.checked);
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

  writeValue(val: boolean | null): void {
    this.checked = Boolean(val);
    this.host.checked = this.checked;
  }

  registerOnChange(fn: (val: boolean) => void): void {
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
    this.host.checked = this.checked;
    this.host.indeterminate = this.indeterminate;
    this.host.label = this.label;
    this.host.description = this.description;
    this.host.size = this.size;
    this.host.disabled = this.disabled;
    this.host.sound = this.sound;
  }
}
