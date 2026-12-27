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
  defineMiAlert,
  type MiAlertConfirmVariant,
  type MiAlertElement,
  type MiAlertVariant,
} from '@mimas-ui/elements';


@Component({
  selector: 'mi-alert',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiAlert implements OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiAlert();
  }

  private readonly host = inject(ElementRef<MiAlertElement>).nativeElement;
  private confirmHandler?: () => void;
  private cancelHandler?: () => void;

  @Input({ transform: booleanAttribute }) open = false;
  @Input() variant: MiAlertVariant = 'info';
  @Input() confirmVariant: MiAlertConfirmVariant = 'auto';
  @Input() title = '';
  @Input() message = '';
  @Input() confirmText = 'OK';
  @Input() cancelText = 'Cancel';
  @Input({ transform: booleanAttribute }) showCancel = false;
  @Input({ transform: booleanAttribute }) sound = true;
  @Input({ transform: booleanAttribute }) closeOnBackdrop = true;

  @Output() readonly miConfirm = new EventEmitter<void>();
  @Output() readonly miCancel = new EventEmitter<void>();

  ngOnInit(): void {
    this.sync();
    this.confirmHandler = () => {
      this.open = false;
      this.miConfirm.emit();
    };
    this.cancelHandler = () => {
      this.open = false;
      this.miCancel.emit();
    };
    this.host.addEventListener('mi-confirm', this.confirmHandler);
    this.host.addEventListener('mi-cancel', this.cancelHandler);
  }

  ngOnChanges(): void {
    this.sync();
  }

  ngOnDestroy(): void {
    if (this.confirmHandler) this.host.removeEventListener('mi-confirm', this.confirmHandler);
    if (this.cancelHandler) this.host.removeEventListener('mi-cancel', this.cancelHandler);
  }

  private sync(): void {
    this.host.open = this.open;
    this.host.variant = this.variant;
    this.host.confirmVariant = this.confirmVariant;
    this.host.title = this.title;
    this.host.message = this.message;
    this.host.confirmText = this.confirmText;
    this.host.cancelText = this.cancelText;
    this.host.showCancel = this.showCancel;
    this.host.sound = this.sound;
    this.host.closeOnBackdrop = this.closeOnBackdrop;
  }
}
