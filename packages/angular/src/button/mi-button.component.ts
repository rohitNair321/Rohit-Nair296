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
  defineMiButton,
  type MiButtonElement,
  type MiButtonSize,
  type MiButtonType,
  type MiButtonVariant,
} from '@mimas-ui/elements';


/**
 * Standalone Angular wrapper for `<mi-button>`.
 *
 * Uses the host-element proxy pattern (same architecture as @ionic/angular):
 * - No `CUSTOM_ELEMENTS_SCHEMA` needed in consuming Angular components.
 * - Full strict template type-checking for `[variant]`, `[size]`, `[loading]`, `(miClick)`.
 * - Zero extra wrapper DOM nodes and zero duplicated CSS/logic.
 */
@Component({
  selector: 'mi-button',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiButton implements OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiButton();
  }

  private readonly host = inject(ElementRef<MiButtonElement>).nativeElement;
  private clickListener?: (event: Event) => void;

  @Input() variant: MiButtonVariant = 'primary';
  @Input() size: MiButtonSize = 'md';
  @Input() type: MiButtonType = 'button';
  @Input({ transform: booleanAttribute }) disabled = false;
  @Input({ transform: booleanAttribute }) loading = false;
  @Input({ transform: booleanAttribute }) pill = false;
  @Input({ transform: booleanAttribute }) iconOnly = false;
  @Input({ transform: booleanAttribute }) fullWidth = false;
  @Input({ transform: booleanAttribute }) sound = false;
  @Input() ariaLabel?: string;

  @Output() readonly miClick = new EventEmitter<CustomEvent<{ originalEvent: MouseEvent }>>();

  ngOnInit(): void {
    this.syncProps();
    this.clickListener = (event: Event) => {
      this.miClick.emit(event as CustomEvent<{ originalEvent: MouseEvent }>);
    };
    this.host.addEventListener('mi-click', this.clickListener);
  }

  ngOnChanges(): void {
    this.syncProps();
  }

  ngOnDestroy(): void {
    if (this.clickListener) {
      this.host.removeEventListener('mi-click', this.clickListener);
    }
  }

  private syncProps(): void {
    this.host.variant = this.variant;
    this.host.size = this.size;
    this.host.type = this.type;
    this.host.disabled = this.disabled;
    this.host.loading = this.loading;
    this.host.pill = this.pill;
    this.host.iconOnly = this.iconOnly;
    this.host.fullWidth = this.fullWidth;
    this.host.sound = this.sound;
    if (this.ariaLabel !== undefined) this.host.ariaLabel = this.ariaLabel;
  }
}
