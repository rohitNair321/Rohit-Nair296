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
  defineMiIndicator,
  defineMiSidebar,
  defineMiTimer,
  type MiIndicatorElement,
  type MiIndicatorPosition,
  type MiIndicatorSize,
  type MiIndicatorVariant,
  type MiSidebarElement,
  type MiSidebarSection,
  type MiSidebarSelectDetail,
  type MiTimerElement,
  type MiTimerMode,
  type MiTimerSize,
  type MiTimerStateChangeDetail,
  type MiTimerTickDetail,
  type MiTimerTone,
  type MiTimerVariant,
} from '@mimas-ui/elements';

@Component({
  selector: 'mi-timer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
})
export class MiTimer implements OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiTimer();
  }

  private readonly host = inject(ElementRef<MiTimerElement>).nativeElement;
  private tickHandler?: (e: Event) => void;
  private completeHandler?: (e: Event) => void;
  private stateHandler?: (e: Event) => void;

  @Input() mode: MiTimerMode = 'countdown';
  @Input() variant: MiTimerVariant = 'pill';
  @Input() size: MiTimerSize = 'md';
  @Input() tone: MiTimerTone = 'primary';
  @Input({ transform: numberAttribute }) duration = 3600;
  @Input({ transform: booleanAttribute }) autoStart = false;
  @Input() label = '';
  @Input({ transform: booleanAttribute }) showLabel = true;
  @Input({ transform: booleanAttribute }) showRing = true;
  @Input({ transform: booleanAttribute }) showControls = true;
  @Input({ transform: booleanAttribute }) showReset = false;
  @Input({ transform: booleanAttribute }) showHours = false;
  @Input({ transform: numberAttribute }) warningThreshold = 300;
  @Input({ transform: numberAttribute }) dangerThreshold = 60;
  @Input({ transform: booleanAttribute }) sound = false;
  @Input({ transform: booleanAttribute }) disabled = false;

  @Output() readonly miTick = new EventEmitter<CustomEvent<MiTimerTickDetail>>();
  @Output() readonly miComplete = new EventEmitter<CustomEvent<{ duration: number; elapsed: number }>>();
  @Output() readonly miStateChange = new EventEmitter<CustomEvent<MiTimerStateChangeDetail>>();

  ngOnInit(): void {
    this.sync();
    this.tickHandler = (e: Event) => this.miTick.emit(e as CustomEvent<MiTimerTickDetail>);
    this.completeHandler = (e: Event) =>
      this.miComplete.emit(e as CustomEvent<{ duration: number; elapsed: number }>);
    this.stateHandler = (e: Event) => this.miStateChange.emit(e as CustomEvent<MiTimerStateChangeDetail>);
    this.host.addEventListener('mi-tick', this.tickHandler);
    this.host.addEventListener('mi-complete', this.completeHandler);
    this.host.addEventListener('mi-state-change', this.stateHandler);
  }

  ngOnChanges(): void {
    this.sync();
  }

  ngOnDestroy(): void {
    if (this.tickHandler) this.host.removeEventListener('mi-tick', this.tickHandler);
    if (this.completeHandler) this.host.removeEventListener('mi-complete', this.completeHandler);
    if (this.stateHandler) this.host.removeEventListener('mi-state-change', this.stateHandler);
  }

  public start(): void {
    this.host.start();
  }

  public pause(): void {
    this.host.pause();
  }

  public toggle(): void {
    this.host.toggle();
  }

  public reset(newDuration?: number): void {
    this.host.reset(newDuration);
  }

  private sync(): void {
    this.host.mode = this.mode;
    this.host.variant = this.variant;
    this.host.size = this.size;
    this.host.tone = this.tone;
    this.host.duration = this.duration;
    this.host.autoStart = this.autoStart;
    this.host.label = this.label;
    this.host.showLabel = this.showLabel;
    this.host.showRing = this.showRing;
    this.host.showControls = this.showControls;
    this.host.showReset = this.showReset;
    this.host.showHours = this.showHours;
    this.host.warningThreshold = this.warningThreshold;
    this.host.dangerThreshold = this.dangerThreshold;
    this.host.sound = this.sound;
    this.host.disabled = this.disabled;
  }
}

@Component({
  selector: 'mi-indicator',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiIndicator implements OnInit, OnChanges {
  constructor() {
    defineMiIndicator();
  }

  private readonly host = inject(ElementRef<MiIndicatorElement>).nativeElement;

  @Input() count?: number;
  @Input({ transform: numberAttribute }) max = 99;
  @Input() label = '';
  @Input({ transform: booleanAttribute }) dot = false;
  @Input({ transform: booleanAttribute }) showZero = false;
  @Input({ transform: booleanAttribute }) disabled = false;
  @Input() variant: MiIndicatorVariant = 'danger';
  @Input() position: MiIndicatorPosition = 'top-right';
  @Input() size: MiIndicatorSize = 'md';
  @Input({ transform: numberAttribute }) offset = 2;
  @Input({ transform: booleanAttribute }) pulse = false;
  @Input({ transform: booleanAttribute }) bordered = true;
  @Input() statusLabel = '';

  ngOnInit(): void {
    this.sync();
  }

  ngOnChanges(): void {
    this.sync();
  }

  private sync(): void {
    this.host.count = this.count;
    this.host.max = this.max;
    this.host.label = this.label;
    this.host.dot = this.dot;
    this.host.showZero = this.showZero;
    this.host.disabled = this.disabled;
    this.host.variant = this.variant;
    this.host.position = this.position;
    this.host.size = this.size;
    this.host.offset = this.offset;
    this.host.pulse = this.pulse;
    this.host.bordered = this.bordered;
    this.host.statusLabel = this.statusLabel;
  }
}

@Component({
  selector: 'mi-sidebar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiSidebar implements OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiSidebar();
  }

  private readonly host = inject(ElementRef<MiSidebarElement>).nativeElement;
  private selectHandler?: (e: Event) => void;
  private collapseHandler?: (e: Event) => void;
  private mobileHandler?: (e: Event) => void;

  @Input() sections: MiSidebarSection[] = [];
  @Input() activeId = '';
  @Input({ transform: booleanAttribute }) collapsed = false;
  @Input({ transform: booleanAttribute }) mobileOpen = false;
  @Input({ transform: booleanAttribute }) drawerOnly = false;
  @Input() brandName = '';
  @Input() brandSubtitle = '';
  @Input() width = '256px';
  @Input() collapsedWidth = '72px';
  @Input() height = '100%';
  @Input({ transform: booleanAttribute }) collapsible = true;
  @Input({ transform: booleanAttribute }) bordered = true;
  @Input() label = 'Sidebar navigation';

  @Output() readonly miSelect = new EventEmitter<CustomEvent<MiSidebarSelectDetail>>();
  @Output() readonly activeIdChange = new EventEmitter<string>();
  @Output() readonly miCollapseChange = new EventEmitter<CustomEvent<{ collapsed: boolean }>>();
  @Output() readonly collapsedChange = new EventEmitter<boolean>();
  @Output() readonly miMobileOpenChange = new EventEmitter<CustomEvent<{ open: boolean }>>();
  @Output() readonly mobileOpenChange = new EventEmitter<boolean>();

  ngOnInit(): void {
    this.sync();
    this.selectHandler = (e: Event) => {
      const ce = e as CustomEvent<MiSidebarSelectDetail>;
      this.activeId = ce.detail.id;
      this.miSelect.emit(ce);
      this.activeIdChange.emit(this.activeId);
    };
    this.collapseHandler = (e: Event) => {
      const ce = e as CustomEvent<{ collapsed: boolean }>;
      this.collapsed = ce.detail.collapsed;
      this.miCollapseChange.emit(ce);
      this.collapsedChange.emit(this.collapsed);
    };
    this.mobileHandler = (e: Event) => {
      const ce = e as CustomEvent<{ open: boolean }>;
      this.mobileOpen = ce.detail.open;
      this.miMobileOpenChange.emit(ce);
      this.mobileOpenChange.emit(this.mobileOpen);
    };
    this.host.addEventListener('mi-select', this.selectHandler);
    this.host.addEventListener('mi-collapse-change', this.collapseHandler);
    this.host.addEventListener('mi-mobile-open-change', this.mobileHandler);
  }

  ngOnChanges(): void {
    this.sync();
  }

  ngOnDestroy(): void {
    if (this.selectHandler) this.host.removeEventListener('mi-select', this.selectHandler);
    if (this.collapseHandler) this.host.removeEventListener('mi-collapse-change', this.collapseHandler);
    if (this.mobileHandler) this.host.removeEventListener('mi-mobile-open-change', this.mobileHandler);
  }

  public toggleCollapsed(): void {
    this.host.toggleCollapsed();
  }

  public closeMobile(): void {
    this.host.closeMobile();
  }

  private sync(): void {
    this.host.sections = this.sections;
    this.host.activeId = this.activeId;
    this.host.collapsed = this.collapsed;
    this.host.mobileOpen = this.mobileOpen;
    this.host.drawerOnly = this.drawerOnly;
    this.host.brandName = this.brandName;
    this.host.brandSubtitle = this.brandSubtitle;
    this.host.width = this.width;
    this.host.collapsedWidth = this.collapsedWidth;
    this.host.height = this.height;
    this.host.collapsible = this.collapsible;
    this.host.bordered = this.bordered;
    this.host.label = this.label;
  }
}
