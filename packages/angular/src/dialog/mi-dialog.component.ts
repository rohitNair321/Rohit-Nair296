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
  defineMiDialog,
  type MiDialogElement,
  type MiDialogPlacement,
  type MiDialogSize,
} from '@mimas-ui/elements';


@Component({
  selector: 'mi-dialog',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiDialog implements OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiDialog();
  }

  private readonly host = inject(ElementRef<MiDialogElement>).nativeElement;
  private closeHandler?: (e: Event) => void;

  @Input({ transform: booleanAttribute }) open = false;
  @Input() title = '';
  @Input() description = '';
  @Input() size: MiDialogSize = 'md';
  @Input() placement: MiDialogPlacement = 'center';
  @Input({ transform: booleanAttribute }) closable = true;
  @Input({ transform: booleanAttribute }) closeOnBackdrop = true;
  @Input({ transform: booleanAttribute }) closeOnEscape = true;

  @Output() readonly miClose = new EventEmitter<CustomEvent<{ reason: string }>>();

  ngOnInit(): void {
    this.sync();
    this.closeHandler = (e: Event) => {
      const ce = e as CustomEvent<{ reason: string }>;
      this.open = false;
      this.miClose.emit(ce);
    };
    this.host.addEventListener('mi-close', this.closeHandler);
  }

  ngOnChanges(): void {
    this.sync();
  }

  ngOnDestroy(): void {
    if (this.closeHandler) this.host.removeEventListener('mi-close', this.closeHandler);
  }

  private sync(): void {
    this.host.open = this.open;
    this.host.title = this.title;
    this.host.description = this.description;
    this.host.size = this.size;
    this.host.placement = this.placement;
    this.host.closable = this.closable;
    this.host.closeOnBackdrop = this.closeOnBackdrop;
    this.host.closeOnEscape = this.closeOnEscape;
  }
}
