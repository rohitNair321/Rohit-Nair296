import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Input,
  OnChanges,
  OnInit,
  booleanAttribute,
  inject,
  numberAttribute,
} from '@angular/core';
import {
  defineMiTooltip,
  type MiTooltipElement,
  type MiTooltipPlacement,
} from '@mimas-ui/elements';


@Component({
  selector: 'mi-tooltip',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiTooltip implements OnInit, OnChanges {
  constructor() {
    defineMiTooltip();
  }

  private readonly host = inject(ElementRef<MiTooltipElement>).nativeElement;

  @Input() content = '';
  @Input() placement: MiTooltipPlacement = 'top';
  @Input({ transform: numberAttribute }) delay = 120;
  @Input({ transform: booleanAttribute }) disabled = false;
  @Input({ transform: booleanAttribute }) disableOnTouch = true;

  ngOnInit(): void {
    this.sync();
  }

  ngOnChanges(): void {
    this.sync();
  }

  private sync(): void {
    this.host.content = this.content;
    this.host.placement = this.placement;
    this.host.delay = this.delay;
    this.host.disabled = this.disabled;
    this.host.disableOnTouch = this.disableOnTouch;
  }
}
