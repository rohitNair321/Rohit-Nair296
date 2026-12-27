import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Input,
  OnChanges,
  OnInit,
  inject,
} from '@angular/core';
import {
  defineMiCard,
  type MiCardElement,
  type MiCardPadding,
  type MiCardVariant,
} from '@mimas-ui/elements';


@Component({
  selector: 'mi-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiCard implements OnInit, OnChanges {
  constructor() {
    defineMiCard();
  }

  private readonly host = inject(ElementRef<MiCardElement>).nativeElement;

  @Input() variant: MiCardVariant = 'default';
  @Input() padding: MiCardPadding = 'md';

  ngOnInit(): void {
    this.sync();
  }

  ngOnChanges(): void {
    this.sync();
  }

  private sync(): void {
    this.host.variant = this.variant;
    this.host.padding = this.padding;
  }
}
