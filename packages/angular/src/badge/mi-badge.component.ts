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
  defineMiBadge,
  type MiBadgeAppearance,
  type MiBadgeElement,
  type MiBadgeSize,
  type MiBadgeVariant,
} from '@mimas-ui/elements';


@Component({
  selector: 'mi-badge',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiBadge implements OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiBadge();
  }

  private readonly host = inject(ElementRef<MiBadgeElement>).nativeElement;
  private dismissHandler?: (e: Event) => void;

  @Input() variant: MiBadgeVariant = 'primary';
  @Input() appearance: MiBadgeAppearance = 'soft';
  @Input() size: MiBadgeSize = 'md';
  @Input({ transform: booleanAttribute }) pill = true;
  @Input({ transform: booleanAttribute }) dot = false;
  @Input({ transform: booleanAttribute }) pulse = false;
  @Input({ transform: booleanAttribute }) dismissible = false;

  @Output() readonly miDismiss = new EventEmitter<Event>();

  ngOnInit(): void {
    this.sync();
    this.dismissHandler = (e: Event) => this.miDismiss.emit(e);
    this.host.addEventListener('mi-dismiss', this.dismissHandler);
  }

  ngOnChanges(): void {
    this.sync();
  }

  ngOnDestroy(): void {
    if (this.dismissHandler) this.host.removeEventListener('mi-dismiss', this.dismissHandler);
  }

  private sync(): void {
    this.host.variant = this.variant;
    this.host.appearance = this.appearance;
    this.host.size = this.size;
    this.host.pill = this.pill;
    this.host.dot = this.dot;
    this.host.pulse = this.pulse;
    this.host.dismissible = this.dismissible;
  }
}
