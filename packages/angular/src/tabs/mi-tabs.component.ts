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
  defineMiTabs,
  type MiTabItem,
  type MiTabsElement,
  type MiTabsVariant,
} from '@mimas-ui/elements';


@Component({
  selector: 'mi-tabs',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiTabs implements OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiTabs();
  }

  private readonly host = inject(ElementRef<MiTabsElement>).nativeElement;
  private changeHandler?: (e: Event) => void;

  @Input() tabs: MiTabItem[] = [];
  @Input() value = '';
  @Input() variant: MiTabsVariant = 'pill';
  @Input({ transform: booleanAttribute }) sound = false;
  @Input({ transform: booleanAttribute }) barOnly = false;

  @Output() readonly valueChange = new EventEmitter<string>();
  @Output() readonly miChange = new EventEmitter<CustomEvent<{ value: string; tab: MiTabItem }>>();

  ngOnInit(): void {
    this.sync();
    this.changeHandler = (e: Event) => {
      const ce = e as CustomEvent<{ value: string; tab: MiTabItem }>;
      this.value = ce.detail.value;
      this.valueChange.emit(this.value);
      this.miChange.emit(ce);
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
    this.host.tabs = this.tabs;
    this.host.value = this.value;
    this.host.variant = this.variant;
    this.host.sound = this.sound;
    this.host.barOnly = this.barOnly;
  }
}
