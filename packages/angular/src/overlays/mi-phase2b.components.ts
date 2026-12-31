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
  defineMiAvatar,
  defineMiBannerAlert,
  defineMiDrawer,
  defineMiHoverCard,
  defineMiIcon,
  defineMiPagination,
  type MiAvatarElement,
  type MiAvatarShape,
  type MiAvatarSize,
  type MiAvatarStatus,
  type MiBannerAlertAppearance,
  type MiBannerAlertElement,
  type MiBannerAlertVariant,
  type MiDrawerElement,
  type MiDrawerSide,
  type MiDrawerSize,
  type MiHoverCardElement,
  type MiHoverCardPlacement,
  type MiIconElement,
  type MiIconName,
  type MiPaginationChangeDetail,
  type MiPaginationElement,
  type MiPaginationInfoFormat,
  type MiPaginationInfoPosition,
  type MiPaginationItemStatus,
  type MiPaginationShape,
  type MiPaginationSize,
} from '@mimas-ui/elements';


@Component({
  selector: 'mi-drawer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiDrawer implements OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiDrawer();
  }

  private readonly host = inject(ElementRef<MiDrawerElement>).nativeElement;
  private closeHandler?: (e: Event) => void;

  @Input({ transform: booleanAttribute }) open = false;
  @Input() side: MiDrawerSide = 'right';
  @Input() size: MiDrawerSize = 'md';
  @Input() title = '';
  @Input() description = '';
  @Input({ transform: booleanAttribute }) closable = true;
  @Input({ transform: booleanAttribute }) closeOnBackdrop = true;
  @Input({ transform: booleanAttribute }) closeOnEscape = true;

  @Output() readonly miClose = new EventEmitter<CustomEvent<{ reason: string }>>();

  ngOnInit(): void {
    this.sync();
    this.closeHandler = (e: Event) => this.miClose.emit(e as CustomEvent<{ reason: string }>);
    this.host.addEventListener('mi-close', this.closeHandler);
  }
  ngOnChanges(): void { this.sync(); }
  ngOnDestroy(): void {
    if (this.closeHandler) this.host.removeEventListener('mi-close', this.closeHandler);
  }

  private sync(): void {
    this.host.open = this.open;
    this.host.side = this.side;
    this.host.size = this.size;
    this.host.title = this.title;
    this.host.description = this.description;
    this.host.closable = this.closable;
    this.host.closeOnBackdrop = this.closeOnBackdrop;
    this.host.closeOnEscape = this.closeOnEscape;
  }
}

@Component({
  selector: 'mi-hover-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiHoverCard implements OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiHoverCard();
  }

  private readonly host = inject(ElementRef<MiHoverCardElement>).nativeElement;
  private openChangeHandler?: (e: Event) => void;

  @Input() placement: MiHoverCardPlacement = 'bottom';
  @Input({ transform: numberAttribute }) openDelay = 160;
  @Input({ transform: numberAttribute }) closeDelay = 200;
  @Input() width = '290px';
  @Input({ transform: booleanAttribute }) openOnFocus = true;
  @Input({ transform: booleanAttribute }) disableOnTouch = true;

  @Output() readonly miOpenChange = new EventEmitter<CustomEvent<{ open: boolean }>>();

  ngOnInit(): void {
    this.sync();
    this.openChangeHandler = (e: Event) => {
      this.miOpenChange.emit(e as CustomEvent<{ open: boolean }>);
    };
    this.host.addEventListener('mi-open-change', this.openChangeHandler);
  }

  ngOnChanges(): void { this.sync(); }

  ngOnDestroy(): void {
    if (this.openChangeHandler) {
      this.host.removeEventListener('mi-open-change', this.openChangeHandler);
    }
  }

  private sync(): void {
    this.host.placement = this.placement;
    this.host.openDelay = this.openDelay;
    this.host.closeDelay = this.closeDelay;
    this.host.width = this.width;
    this.host.openOnFocus = this.openOnFocus;
    this.host.disableOnTouch = this.disableOnTouch;
  }
}

@Component({
  selector: 'mi-banner-alert',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiBannerAlert implements OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiBannerAlert();
  }

  private readonly host = inject(ElementRef<MiBannerAlertElement>).nativeElement;
  private dismissHandler?: (e: Event) => void;

  @Input() variant: MiBannerAlertVariant = 'info';
  @Input() appearance: MiBannerAlertAppearance = 'soft';
  @Input() title = '';
  @Input() message = '';
  @Input({ transform: booleanAttribute }) dismissible = false;

  @Output() readonly miDismiss = new EventEmitter<CustomEvent>();

  ngOnInit(): void {
    this.sync();
    this.dismissHandler = (e: Event) => this.miDismiss.emit(e as CustomEvent);
    this.host.addEventListener('mi-dismiss', this.dismissHandler);
  }
  ngOnChanges(): void { this.sync(); }
  ngOnDestroy(): void {
    if (this.dismissHandler) this.host.removeEventListener('mi-dismiss', this.dismissHandler);
  }

  private sync(): void {
    this.host.variant = this.variant;
    this.host.appearance = this.appearance;
    this.host.title = this.title;
    this.host.message = this.message;
    this.host.dismissible = this.dismissible;
  }
}

@Component({
  selector: 'mi-pagination',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiPagination implements OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiPagination();
  }

  private readonly host = inject(ElementRef<MiPaginationElement>).nativeElement;
  private changeHandler?: (e: Event) => void;

  @Input({ transform: numberAttribute }) page = 1;
  @Input({ transform: numberAttribute }) total = 0;
  @Input({ transform: numberAttribute }) pageSize = 10;
  @Input({ transform: numberAttribute }) siblings = 1;
  @Input({ transform: booleanAttribute }) showEdges = true;
  @Input({ transform: booleanAttribute }) showArrows = true;
  @Input({ transform: booleanAttribute }) showInfo = true;
  @Input() infoFormat: MiPaginationInfoFormat = 'range';
  @Input() infoPosition: MiPaginationInfoPosition = 'start';
  @Input({ transform: booleanAttribute }) showPageSize = false;
  @Input() pageSizeOptions: number[] = [10, 20, 50, 100];
  @Input({ transform: booleanAttribute }) compact = false;
  @Input({ transform: booleanAttribute }) scrollable = false;
  @Input() size: MiPaginationSize = 'md';
  @Input() shape: MiPaginationShape = 'rounded';
  @Input() itemStatuses: Record<number, MiPaginationItemStatus> = {};

  @Output() readonly miPageChange = new EventEmitter<CustomEvent<MiPaginationChangeDetail>>();
  @Output() readonly pageChange = new EventEmitter<number>();

  ngOnInit(): void {
    this.sync();
    this.changeHandler = (e: Event) => {
      const ce = e as CustomEvent<MiPaginationChangeDetail>;
      this.page = ce.detail.page;
      this.miPageChange.emit(ce);
      this.pageChange.emit(this.page);
    };
    this.host.addEventListener('mi-page-change', this.changeHandler);
  }
  ngOnChanges(): void { this.sync(); }
  ngOnDestroy(): void {
    if (this.changeHandler) this.host.removeEventListener('mi-page-change', this.changeHandler);
  }

  private sync(): void {
    this.host.page = this.page;
    this.host.total = this.total;
    this.host.pageSize = this.pageSize;
    this.host.siblings = this.siblings;
    this.host.showEdges = this.showEdges;
    this.host.showArrows = this.showArrows;
    this.host.showInfo = this.showInfo;
    this.host.infoFormat = this.infoFormat;
    this.host.infoPosition = this.infoPosition;
    this.host.showPageSize = this.showPageSize;
    this.host.pageSizeOptions = this.pageSizeOptions;
    this.host.compact = this.compact;
    this.host.scrollable = this.scrollable;
    this.host.size = this.size;
    this.host.shape = this.shape;
    this.host.itemStatuses = this.itemStatuses;
  }
}

@Component({
  selector: 'mi-icon',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiIcon implements OnInit, OnChanges {
  constructor() {
    defineMiIcon();
  }

  private readonly host = inject(ElementRef<MiIconElement>).nativeElement;

  @Input() name: MiIconName = 'sparkles';
  @Input({ transform: numberAttribute }) size = 18;
  @Input({ transform: numberAttribute }) strokeWidth = 1.85;
  @Input() label = '';

  ngOnInit(): void { this.sync(); }
  ngOnChanges(): void { this.sync(); }

  private sync(): void {
    this.host.name = this.name;
    this.host.size = this.size;
    this.host.strokeWidth = this.strokeWidth;
    this.host.label = this.label;
  }
}

@Component({
  selector: 'mi-avatar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiAvatar implements OnInit, OnChanges {
  constructor() {
    defineMiAvatar();
  }

  private readonly host = inject(ElementRef<MiAvatarElement>).nativeElement;

  @Input() src = '';
  @Input() name = '';
  @Input() alt = '';
  @Input() size: MiAvatarSize = 'md';
  @Input() shape: MiAvatarShape = 'circle';
  @Input() status: MiAvatarStatus = 'none';

  ngOnInit(): void { this.sync(); }
  ngOnChanges(): void { this.sync(); }

  private sync(): void {
    this.host.src = this.src;
    this.host.name = this.name;
    this.host.alt = this.alt;
    this.host.size = this.size;
    this.host.shape = this.shape;
    this.host.status = this.status;
  }
}
