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
  defineMiSelect,
  type MiSelectElement,
  type MiSelectOption,
  type MiSelectSize,
  type MiSelectValuesChangeDetail,
} from '@mimas-ui/elements';


@Component({
  selector: 'mi-select',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MiSelect),
      multi: true,
    },
  ],
})
export class MiSelect implements ControlValueAccessor, OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiSelect();
  }

  private readonly host = inject(ElementRef<MiSelectElement>).nativeElement;
  private onChangeFn: (val: string | string[]) => void = () => {};
  private onTouchedFn: () => void = () => {};

  private changeHandler?: (e: Event) => void;
  private valuesChangeHandler?: (e: Event) => void;
  private blurHandler?: () => void;

  @Input() options: MiSelectOption[] = [];
  @Input() value = '';
  @Input({ transform: booleanAttribute }) multiple = false;
  @Input() values: string[] = [];
  @Input({ transform: numberAttribute }) maxTagCount = 3;
  @Input({ transform: booleanAttribute }) selectAll = false;
  @Input() label = '';
  @Input() placeholder = 'Select an option...';
  @Input() hint = '';
  @Input() error = '';
  @Input() size: MiSelectSize = 'md';
  @Input() emptyText = 'No matching options';
  @Input({ transform: booleanAttribute }) searchable = false;
  @Input({ transform: booleanAttribute }) clearable = false;
  @Input({ transform: booleanAttribute }) disabled = false;
  @Input({ transform: booleanAttribute }) sound = false;

  @Output() readonly valueChange = new EventEmitter<string>();
  @Output() readonly valuesChange = new EventEmitter<string[]>();
  @Output() readonly miChange = new EventEmitter<
    CustomEvent<{ value: string; values?: string[]; option?: MiSelectOption; options?: MiSelectOption[] }>
  >();
  @Output() readonly miValuesChange = new EventEmitter<CustomEvent<MiSelectValuesChangeDetail>>();

  ngOnInit(): void {
    this.syncProps();
    this.changeHandler = (e: Event) => {
      const ce = e as CustomEvent<{ value: string; values?: string[]; option?: MiSelectOption; options?: MiSelectOption[] }>;
      if (!this.multiple) {
        this.value = ce.detail.value;
        this.onChangeFn(this.value);
        this.valueChange.emit(this.value);
      }
      this.miChange.emit(ce);
    };
    this.valuesChangeHandler = (e: Event) => {
      const ce = e as CustomEvent<MiSelectValuesChangeDetail>;
      this.values = ce.detail.values;
      if (this.multiple) {
        this.onChangeFn(this.values);
        this.valuesChange.emit(this.values);
      }
      this.miValuesChange.emit(ce);
    };
    this.blurHandler = () => this.onTouchedFn();
    this.host.addEventListener('mi-change', this.changeHandler);
    this.host.addEventListener('mi-values-change', this.valuesChangeHandler);
    this.host.addEventListener('mi-blur', this.blurHandler);
  }

  ngOnChanges(): void {
    this.syncProps();
  }

  ngOnDestroy(): void {
    if (this.changeHandler) this.host.removeEventListener('mi-change', this.changeHandler);
    if (this.valuesChangeHandler) this.host.removeEventListener('mi-values-change', this.valuesChangeHandler);
    if (this.blurHandler) this.host.removeEventListener('mi-blur', this.blurHandler);
  }

  writeValue(val: string | string[] | null): void {
    if (this.multiple || Array.isArray(val)) {
      this.values = Array.isArray(val) ? val : val ? [val] : [];
      this.host.values = this.values;
    } else {
      this.value = val ?? '';
      this.host.value = this.value;
    }
  }

  registerOnChange(fn: (val: string | string[]) => void): void {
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
    this.host.multiple = this.multiple;
    this.host.values = this.values ?? [];
    this.host.maxTagCount = this.maxTagCount;
    this.host.selectAll = this.selectAll;
    this.host.label = this.label;
    this.host.placeholder = this.placeholder;
    this.host.hint = this.hint;
    this.host.error = this.error;
    this.host.size = this.size;
    this.host.emptyText = this.emptyText;
    this.host.searchable = this.searchable;
    this.host.clearable = this.clearable;
    this.host.disabled = this.disabled;
    this.host.sound = this.sound;
  }
}
