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
  defineMiCalendar,
  defineMiDatePicker,
  type MiCalendarChangeDetail,
  type MiCalendarElement,
  type MiCalendarMode,
  type MiCalendarRangeChangeDetail,
  type MiDatePickerChangeDetail,
  type MiDatePickerElement,
  type MiDatePreset,
  type MiFloatingPlacement,
} from '@mimas-ui/elements';

@Component({
  selector: 'mi-calendar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MiCalendar),
      multi: true,
    },
  ],
})
export class MiCalendar implements ControlValueAccessor, OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiCalendar();
  }

  private readonly host = inject(ElementRef<MiCalendarElement>).nativeElement;
  private onChangeFn: (val: string) => void = () => {};
  private onTouchedFn: () => void = () => {};
  private changeHandler?: (e: Event) => void;
  private rangeHandler?: (e: Event) => void;

  @Input() mode: MiCalendarMode = 'single';
  @Input() value = '';
  @Input() rangeStart = '';
  @Input() rangeEnd = '';
  @Input({ transform: numberAttribute }) months: 1 | 2 = 1;
  @Input() min = '';
  @Input() max = '';
  @Input() disabledDates: string[] = [];
  @Input({ transform: numberAttribute }) weekStartsOn: 0 | 1 = 0;
  @Input() locale = 'en-US';
  @Input({ transform: booleanAttribute }) borderless = false;

  @Output() readonly miChange = new EventEmitter<CustomEvent<MiCalendarChangeDetail>>();
  @Output() readonly valueChange = new EventEmitter<string>();
  @Output() readonly miRangeChange = new EventEmitter<CustomEvent<MiCalendarRangeChangeDetail>>();
  @Output() readonly rangeStartChange = new EventEmitter<string>();
  @Output() readonly rangeEndChange = new EventEmitter<string>();

  ngOnInit(): void {
    this.sync();
    this.changeHandler = (e: Event) => {
      const ce = e as CustomEvent<MiCalendarChangeDetail>;
      this.value = ce.detail.value;
      this.onChangeFn(this.value);
      this.onTouchedFn();
      this.miChange.emit(ce);
      this.valueChange.emit(this.value);
    };
    this.rangeHandler = (e: Event) => {
      const ce = e as CustomEvent<MiCalendarRangeChangeDetail>;
      this.rangeStart = ce.detail.start;
      this.rangeEnd = ce.detail.end;
      this.onTouchedFn();
      this.miRangeChange.emit(ce);
      this.rangeStartChange.emit(this.rangeStart);
      this.rangeEndChange.emit(this.rangeEnd);
    };
    this.host.addEventListener('mi-change', this.changeHandler);
    this.host.addEventListener('mi-range-change', this.rangeHandler);
  }

  ngOnChanges(): void {
    this.sync();
  }

  ngOnDestroy(): void {
    if (this.changeHandler) this.host.removeEventListener('mi-change', this.changeHandler);
    if (this.rangeHandler) this.host.removeEventListener('mi-range-change', this.rangeHandler);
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

  private sync(): void {
    this.host.mode = this.mode;
    this.host.value = this.value ?? '';
    this.host.rangeStart = this.rangeStart ?? '';
    this.host.rangeEnd = this.rangeEnd ?? '';
    this.host.months = this.months === 2 ? 2 : 1;
    this.host.min = this.min;
    this.host.max = this.max;
    this.host.disabledDates = this.disabledDates;
    this.host.weekStartsOn = this.weekStartsOn === 1 ? 1 : 0;
    this.host.locale = this.locale;
    this.host.borderless = this.borderless;
  }
}

@Component({
  selector: 'mi-date-picker',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MiDatePicker),
      multi: true,
    },
  ],
})
export class MiDatePicker implements ControlValueAccessor, OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiDatePicker();
  }

  private readonly host = inject(ElementRef<MiDatePickerElement>).nativeElement;
  private onChangeFn: (val: string) => void = () => {};
  private onTouchedFn: () => void = () => {};

  private changeHandler?: (e: Event) => void;
  private openChangeHandler?: (e: Event) => void;
  private clearHandler?: (e: Event) => void;

  @Input() mode: MiCalendarMode = 'single';
  @Input() value = '';
  @Input() rangeStart = '';
  @Input() rangeEnd = '';
  @Input({ transform: numberAttribute }) months: 1 | 2 = 1;
  @Input() label = '';
  @Input() placeholder = 'Select date';
  @Input() hint = '';
  @Input() error = '';
  @Input() min = '';
  @Input() max = '';
  @Input() disabledDates: string[] = [];
  @Input() presets: MiDatePreset[] = [];
  @Input({ transform: booleanAttribute }) showPresets = false;
  @Input({ transform: booleanAttribute }) clearable = false;
  @Input({ transform: booleanAttribute }) disabled = false;
  @Input({ transform: booleanAttribute }) required = false;
  @Input({ transform: booleanAttribute }) open = false;
  @Input() placement: MiFloatingPlacement = 'bottom-start';
  @Input({ transform: booleanAttribute }) closeOnSelect = true;
  @Input({ transform: numberAttribute }) weekStartsOn: 0 | 1 = 0;
  @Input() locale = 'en-US';

  @Output() readonly miChange = new EventEmitter<CustomEvent<MiDatePickerChangeDetail>>();
  @Output() readonly valueChange = new EventEmitter<string>();
  @Output() readonly rangeStartChange = new EventEmitter<string>();
  @Output() readonly rangeEndChange = new EventEmitter<string>();
  @Output() readonly miOpenChange = new EventEmitter<CustomEvent<{ open: boolean }>>();
  @Output() readonly miClear = new EventEmitter<Event>();

  ngOnInit(): void {
    this.sync();
    this.changeHandler = (e: Event) => {
      const ce = e as CustomEvent<MiDatePickerChangeDetail>;
      this.value = ce.detail.value;
      this.rangeStart = ce.detail.rangeStart;
      this.rangeEnd = ce.detail.rangeEnd;
      this.onChangeFn(this.value);
      this.onTouchedFn();
      this.miChange.emit(ce);
      this.valueChange.emit(this.value);
      if (this.mode === 'range') {
        this.rangeStartChange.emit(this.rangeStart);
        this.rangeEndChange.emit(this.rangeEnd);
      }
    };
    this.openChangeHandler = (e: Event) => {
      const ce = e as CustomEvent<{ open: boolean }>;
      this.open = ce.detail.open;
      if (!ce.detail.open) this.onTouchedFn();
      this.miOpenChange.emit(ce);
    };
    this.clearHandler = (e: Event) => this.miClear.emit(e);

    this.host.addEventListener('mi-change', this.changeHandler);
    this.host.addEventListener('mi-open-change', this.openChangeHandler);
    this.host.addEventListener('mi-clear', this.clearHandler);
  }

  ngOnChanges(): void {
    this.sync();
  }

  ngOnDestroy(): void {
    if (this.changeHandler) this.host.removeEventListener('mi-change', this.changeHandler);
    if (this.openChangeHandler) this.host.removeEventListener('mi-open-change', this.openChangeHandler);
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

  private sync(): void {
    this.host.mode = this.mode;
    this.host.value = this.value ?? '';
    this.host.rangeStart = this.rangeStart ?? '';
    this.host.rangeEnd = this.rangeEnd ?? '';
    this.host.months = this.months === 2 ? 2 : 1;
    this.host.label = this.label;
    this.host.placeholder = this.placeholder;
    this.host.hint = this.hint;
    this.host.error = this.error;
    this.host.min = this.min;
    this.host.max = this.max;
    this.host.disabledDates = this.disabledDates;
    this.host.presets = this.presets;
    this.host.showPresets = this.showPresets;
    this.host.clearable = this.clearable;
    this.host.disabled = this.disabled;
    this.host.required = this.required;
    this.host.open = this.open;
    this.host.placement = this.placement;
    this.host.closeOnSelect = this.closeOnSelect;
    this.host.weekStartsOn = this.weekStartsOn === 1 ? 1 : 0;
    this.host.locale = this.locale;
  }
}
