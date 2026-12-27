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
  defineMiSkeleton,
  type MiSkeletonElement,
  type MiSkeletonPreset,
  type MiSkeletonShape,
} from '@mimas-ui/elements';


@Component({
  selector: 'mi-skeleton',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiSkeleton implements OnInit, OnChanges {
  constructor() {
    defineMiSkeleton();
  }

  private readonly host = inject(ElementRef<MiSkeletonElement>).nativeElement;

  @Input() preset: MiSkeletonPreset = 'custom';
  @Input() shape: MiSkeletonShape = 'text';
  @Input() width = '100%';
  @Input() height = '';
  @Input({ transform: numberAttribute }) lines = 1;
  @Input({ transform: numberAttribute }) rows = 3;
  @Input({ transform: booleanAttribute }) animated = true;

  ngOnInit(): void {
    this.sync();
  }

  ngOnChanges(): void {
    this.sync();
  }

  private sync(): void {
    this.host.preset = this.preset;
    this.host.shape = this.shape;
    this.host.width = this.width;
    this.host.height = this.height;
    this.host.lines = this.lines;
    this.host.rows = this.rows;
    this.host.animated = this.animated;
  }
}
