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
  numberAttribute,
} from '@angular/core';
import {
  defineMiContextMenu,
  defineMiDropdownMenu,
  defineMiPopover,
  type MiContextMenuElement,
  type MiDropdownMenuElement,
  type MiFloatingPlacement,
  type MiMenuItem,
  type MiMenuSelectDetail,
  type MiPopoverElement,
  type MiPopoverPlacement,
} from '@mimas-ui/elements';

@Component({
  selector: 'mi-popover',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiPopover implements OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiPopover();
  }

  private readonly host = inject(ElementRef<MiPopoverElement>).nativeElement;
  private openChangeHandler?: (e: Event) => void;
  private openHandler?: (e: Event) => void;
  private closeHandler?: (e: Event) => void;

  @Input({ transform: booleanAttribute }) open = false;
  @Input() placement: MiPopoverPlacement = 'bottom-start';
  @Input({ transform: numberAttribute }) offset = 8;
  @Input() width = '';
  @Input() title = '';
  @Input({ transform: booleanAttribute }) closable = false;
  @Input({ transform: booleanAttribute }) closeOnOutsideClick = true;
  @Input({ transform: booleanAttribute }) closeOnEscape = true;
  @Input({ transform: booleanAttribute }) disabled = false;

  @Output() readonly miOpenChange = new EventEmitter<CustomEvent<{ open: boolean }>>();
  @Output() readonly miOpen = new EventEmitter<CustomEvent<void>>();
  @Output() readonly miClose = new EventEmitter<CustomEvent<void>>();

  ngOnInit(): void {
    this.sync();
    this.openChangeHandler = (e: Event) => {
      const ce = e as CustomEvent<{ open: boolean }>;
      this.open = ce.detail.open;
      this.miOpenChange.emit(ce);
    };
    this.openHandler = (e: Event) => this.miOpen.emit(e as CustomEvent<void>);
    this.closeHandler = (e: Event) => this.miClose.emit(e as CustomEvent<void>);
    this.host.addEventListener('mi-open-change', this.openChangeHandler);
    this.host.addEventListener('mi-open', this.openHandler);
    this.host.addEventListener('mi-close', this.closeHandler);
  }

  ngOnChanges(): void {
    this.sync();
  }

  ngOnDestroy(): void {
    if (this.openChangeHandler) this.host.removeEventListener('mi-open-change', this.openChangeHandler);
    if (this.openHandler) this.host.removeEventListener('mi-open', this.openHandler);
    if (this.closeHandler) this.host.removeEventListener('mi-close', this.closeHandler);
  }

  private sync(): void {
    this.host.open = this.open;
    this.host.placement = this.placement;
    this.host.offset = this.offset;
    this.host.width = this.width;
    this.host.title = this.title;
    this.host.closable = this.closable;
    this.host.closeOnOutsideClick = this.closeOnOutsideClick;
    this.host.closeOnEscape = this.closeOnEscape;
    this.host.disabled = this.disabled;
  }
}

@Component({
  selector: 'mi-dropdown-menu',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiDropdownMenu implements OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiDropdownMenu();
  }

  private readonly host = inject(ElementRef<MiDropdownMenuElement>).nativeElement;
  private selectHandler?: (e: Event) => void;
  private openChangeHandler?: (e: Event) => void;

  @Input() items: MiMenuItem[] = [];
  @Input({ transform: booleanAttribute }) open = false;
  @Input() placement: MiFloatingPlacement = 'bottom-start';
  @Input({ transform: numberAttribute }) offset = 6;
  @Input({ transform: booleanAttribute }) disabled = false;
  @Input({ transform: booleanAttribute }) closeOnSelect = true;
  @Input() label = 'Actions menu';

  @Output() readonly miSelect = new EventEmitter<CustomEvent<MiMenuSelectDetail>>();
  @Output() readonly miOpenChange = new EventEmitter<CustomEvent<{ open: boolean }>>();

  ngOnInit(): void {
    this.sync();
    this.selectHandler = (e: Event) => this.miSelect.emit(e as CustomEvent<MiMenuSelectDetail>);
    this.openChangeHandler = (e: Event) => {
      const ce = e as CustomEvent<{ open: boolean }>;
      this.open = ce.detail.open;
      this.miOpenChange.emit(ce);
    };
    this.host.addEventListener('mi-select', this.selectHandler);
    this.host.addEventListener('mi-open-change', this.openChangeHandler);
  }

  ngOnChanges(): void {
    this.sync();
  }

  ngOnDestroy(): void {
    if (this.selectHandler) this.host.removeEventListener('mi-select', this.selectHandler);
    if (this.openChangeHandler) this.host.removeEventListener('mi-open-change', this.openChangeHandler);
  }

  private sync(): void {
    this.host.items = this.items;
    this.host.open = this.open;
    this.host.placement = this.placement;
    this.host.offset = this.offset;
    this.host.disabled = this.disabled;
    this.host.closeOnSelect = this.closeOnSelect;
    this.host.label = this.label;
  }
}

@Component({
  selector: 'mi-context-menu',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiContextMenu implements OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiContextMenu();
  }

  private readonly host = inject(ElementRef<MiContextMenuElement>).nativeElement;
  private selectHandler?: (e: Event) => void;
  private openChangeHandler?: (e: Event) => void;

  @Input() items: MiMenuItem[] = [];
  @Input({ transform: booleanAttribute }) open = false;
  @Input({ transform: booleanAttribute }) disabled = false;
  @Input() label = 'Context menu';

  @Output() readonly miSelect = new EventEmitter<CustomEvent<MiMenuSelectDetail>>();
  @Output() readonly miOpenChange = new EventEmitter<CustomEvent<{ open: boolean }>>();

  ngOnInit(): void {
    this.sync();
    this.selectHandler = (e: Event) => this.miSelect.emit(e as CustomEvent<MiMenuSelectDetail>);
    this.openChangeHandler = (e: Event) => {
      const ce = e as CustomEvent<{ open: boolean }>;
      this.open = ce.detail.open;
      this.miOpenChange.emit(ce);
    };
    this.host.addEventListener('mi-select', this.selectHandler);
    this.host.addEventListener('mi-open-change', this.openChangeHandler);
  }

  ngOnChanges(): void {
    this.sync();
  }

  ngOnDestroy(): void {
    if (this.selectHandler) this.host.removeEventListener('mi-select', this.selectHandler);
    if (this.openChangeHandler) this.host.removeEventListener('mi-open-change', this.openChangeHandler);
  }

  private sync(): void {
    this.host.items = this.items;
    this.host.open = this.open;
    this.host.disabled = this.disabled;
    this.host.label = this.label;
  }
}
