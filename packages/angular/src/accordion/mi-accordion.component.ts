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
  inject,
} from '@angular/core';
import {
  defineMiAccordion,
  type MiAccordionElement,
  type MiAccordionItem,
  type MiAccordionVariant,
} from '@mimas-ui/elements';


@Component({
  selector: 'mi-accordion',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiAccordion implements OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiAccordion();
  }

  private readonly host = inject(ElementRef<MiAccordionElement>).nativeElement;
  private changeHandler?: (e: Event) => void;

  @Input() items: MiAccordionItem[] = [];
  @Input() value: string[] = [];
  @Input() variant: MiAccordionVariant = 'bordered';
  @Input({ transform: booleanAttribute }) multiple = false;
  @Input({ transform: booleanAttribute }) sound = false;

  @Output() readonly miChange = new EventEmitter<
    CustomEvent<{ openIds: string[]; toggledId: string; isOpen: boolean }>
  >();
  @Output() readonly valueChange = new EventEmitter<string[]>();

  ngOnInit(): void {
    this.sync();
    this.changeHandler = (e: Event) => {
      const ce = e as CustomEvent<{ openIds: string[]; toggledId: string; isOpen: boolean }>;
      this.value = ce.detail.openIds;
      this.miChange.emit(ce);
      this.valueChange.emit(this.value);
    };
    this.host.addEventListener('mi-change', this.changeHandler);
  }

  ngOnChanges(): void {
    this.sync();
  }

  ngOnDestroy(): void {
    if (this.changeHandler) this.host.removeEventListener('mi-change', this.changeHandler);
  }

  private sync(): void {
    this.host.items = this.items;
    this.host.value = this.value;
    this.host.variant = this.variant;
    this.host.multiple = this.multiple;
    this.host.sound = this.sound;
  }
}
