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
  defineMiSpinner,
  type MiSpinnerElement,
  type MiSpinnerSize,
  type MiSpinnerType,
  type MiSpinnerVariant,
} from '@mimas-ui/elements';


@Component({
  selector: 'mi-spinner',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiSpinner implements OnInit, OnChanges {
  constructor() {
    defineMiSpinner();
  }

  private readonly host = inject(ElementRef<MiSpinnerElement>).nativeElement;

  @Input() type: MiSpinnerType = 'ring';
  @Input() size: MiSpinnerSize = 'md';
  @Input() variant: MiSpinnerVariant = 'primary';
  @Input() label = '';

  ngOnInit(): void {
    this.sync();
  }

  ngOnChanges(): void {
    this.sync();
  }

  private sync(): void {
    this.host.type = this.type;
    this.host.size = this.size;
    this.host.variant = this.variant;
    this.host.label = this.label;
  }
}
