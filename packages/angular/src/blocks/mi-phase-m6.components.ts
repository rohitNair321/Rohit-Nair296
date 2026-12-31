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
  defineMiCopyButton,
  defineMiDiffViewer,
  defineMiEmptyState,
  defineMiKbd,
  defineMiSplitPane,
  defineMiStatCard,
  defineMiTimeline,
  type MiCopyButtonElement,
  type MiCopyButtonSize,
  type MiCopyButtonVariant,
  type MiCopyDetail,
  type MiDiffMode,
  type MiDiffViewerElement,
  type MiEmptyStateElement,
  type MiEmptyStateIcon,
  type MiEmptyStateSize,
  type MiEmptyStateVariant,
  type MiKbdElement,
  type MiKbdSize,
  type MiKbdVariant,
  type MiSplitOrientation,
  type MiSplitPaneElement,
  type MiSplitResizeDetail,
  type MiStatCardElement,
  type MiStatCardVariant,
  type MiStatTrend,
  type MiTimelineAlign,
  type MiTimelineElement,
  type MiTimelineItem,
  type MiTimelineItemClickDetail,
} from '@mimas-ui/elements';

@Component({
  selector: 'mi-kbd',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiKbd implements OnInit, OnChanges {
  constructor() {
    defineMiKbd();
  }

  private readonly host = inject(ElementRef<MiKbdElement>).nativeElement;

  @Input() keys: string[] = [];
  @Input() size: MiKbdSize = 'md';
  @Input() variant: MiKbdVariant = 'default';
  @Input() separator = '';

  ngOnInit(): void { this.sync(); }
  ngOnChanges(): void { this.sync(); }

  private sync(): void {
    this.host.keys = this.keys;
    this.host.size = this.size;
    this.host.variant = this.variant;
    this.host.separator = this.separator;
  }
}

@Component({
  selector: 'mi-copy-button',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
})
export class MiCopyButton implements OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiCopyButton();
  }

  private readonly host = inject(ElementRef<MiCopyButtonElement>).nativeElement;
  private copyHandler?: (e: Event) => void;

  @Input() value = '';
  @Input() label = '';
  @Input() copiedLabel = 'Copied';
  @Input() ariaLabel?: string;
  @Input() variant: MiCopyButtonVariant = 'outline';
  @Input() size: MiCopyButtonSize = 'sm';
  @Input({ transform: numberAttribute }) timeout = 1800;
  @Input({ transform: booleanAttribute }) sound = false;
  @Input({ transform: booleanAttribute }) disabled = false;

  @Output() readonly miCopy = new EventEmitter<CustomEvent<MiCopyDetail>>();

  ngOnInit(): void {
    this.sync();
    this.copyHandler = (e: Event) => this.miCopy.emit(e as CustomEvent<MiCopyDetail>);
    this.host.addEventListener('mi-copy', this.copyHandler);
  }
  ngOnChanges(): void { this.sync(); }
  ngOnDestroy(): void {
    if (this.copyHandler) this.host.removeEventListener('mi-copy', this.copyHandler);
  }

  private sync(): void {
    this.host.value = this.value;
    this.host.label = this.label;
    this.host.copiedLabel = this.copiedLabel;
    if (this.ariaLabel !== undefined) this.host.ariaLabel = this.ariaLabel;
    this.host.variant = this.variant;
    this.host.size = this.size;
    this.host.timeout = this.timeout;
    this.host.sound = this.sound;
    this.host.disabled = this.disabled;
  }
}

@Component({
  selector: 'mi-empty-state',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiEmptyState implements OnInit, OnChanges {
  constructor() {
    defineMiEmptyState();
  }

  private readonly host = inject(ElementRef<MiEmptyStateElement>).nativeElement;

  @Input() title = 'Nothing here yet';
  @Input() description = '';
  @Input() icon: MiEmptyStateIcon = 'inbox';
  @Input() size: MiEmptyStateSize = 'md';
  @Input() variant: MiEmptyStateVariant = 'dashed';

  ngOnInit(): void { this.sync(); }
  ngOnChanges(): void { this.sync(); }

  private sync(): void {
    this.host.title = this.title;
    this.host.description = this.description;
    this.host.icon = this.icon;
    this.host.size = this.size;
    this.host.variant = this.variant;
  }
}

@Component({
  selector: 'mi-stat-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiStatCard implements OnInit, OnChanges {
  constructor() {
    defineMiStatCard();
  }

  private readonly host = inject(ElementRef<MiStatCardElement>).nativeElement;

  @Input() label = '';
  @Input() value = '';
  @Input() delta = '';
  @Input() trend: MiStatTrend = 'neutral';
  @Input() comparison = '';
  @Input() variant: MiStatCardVariant = 'default';
  @Input({ transform: booleanAttribute }) loading = false;

  ngOnInit(): void { this.sync(); }
  ngOnChanges(): void { this.sync(); }

  private sync(): void {
    this.host.label = this.label;
    this.host.value = this.value;
    this.host.delta = this.delta;
    this.host.trend = this.trend;
    this.host.comparison = this.comparison;
    this.host.variant = this.variant;
    this.host.loading = this.loading;
  }
}

@Component({
  selector: 'mi-timeline',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiTimeline implements OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiTimeline();
  }

  private readonly host = inject(ElementRef<MiTimelineElement>).nativeElement;
  private clickHandler?: (e: Event) => void;

  @Input() items: MiTimelineItem[] = [];
  @Input() align: MiTimelineAlign = 'left';
  @Input({ transform: booleanAttribute }) compact = false;
  @Input({ transform: booleanAttribute }) clickable = false;

  @Output() readonly miItemClick = new EventEmitter<CustomEvent<MiTimelineItemClickDetail>>();

  ngOnInit(): void {
    this.sync();
    this.clickHandler = (e: Event) => this.miItemClick.emit(e as CustomEvent<MiTimelineItemClickDetail>);
    this.host.addEventListener('mi-item-click', this.clickHandler);
  }
  ngOnChanges(): void { this.sync(); }
  ngOnDestroy(): void {
    if (this.clickHandler) this.host.removeEventListener('mi-item-click', this.clickHandler);
  }

  private sync(): void {
    this.host.items = this.items;
    this.host.align = this.align;
    this.host.compact = this.compact;
    this.host.clickable = this.clickable;
  }
}

@Component({
  selector: 'mi-split-pane',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiSplitPane implements OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiSplitPane();
  }

  private readonly host = inject(ElementRef<MiSplitPaneElement>).nativeElement;
  private resizeHandler?: (e: Event) => void;

  @Input() orientation: MiSplitOrientation = 'horizontal';
  @Input({ transform: numberAttribute }) position = 50;
  @Input({ transform: numberAttribute }) min = 15;
  @Input({ transform: numberAttribute }) max = 85;
  @Input() height = '420px';
  @Input({ transform: booleanAttribute }) stackOnMobile = true;
  @Input({ transform: booleanAttribute }) disabled = false;
  @Input() label = 'Resize panels';

  @Output() readonly miResize = new EventEmitter<CustomEvent<MiSplitResizeDetail>>();
  @Output() readonly positionChange = new EventEmitter<number>();

  ngOnInit(): void {
    this.sync();
    this.resizeHandler = (e: Event) => {
      const ce = e as CustomEvent<MiSplitResizeDetail>;
      this.position = ce.detail.position;
      this.miResize.emit(ce);
      this.positionChange.emit(this.position);
    };
    this.host.addEventListener('mi-resize', this.resizeHandler);
  }
  ngOnChanges(): void { this.sync(); }
  ngOnDestroy(): void {
    if (this.resizeHandler) this.host.removeEventListener('mi-resize', this.resizeHandler);
  }

  private sync(): void {
    this.host.orientation = this.orientation;
    this.host.position = this.position;
    this.host.min = this.min;
    this.host.max = this.max;
    this.host.height = this.height;
    this.host.stackOnMobile = this.stackOnMobile;
    this.host.disabled = this.disabled;
    this.host.label = this.label;
  }
}

@Component({
  selector: 'mi-diff-viewer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
})
export class MiDiffViewer implements OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiDiffViewer();
  }

  private readonly host = inject(ElementRef<MiDiffViewerElement>).nativeElement;
  private modeHandler?: (e: Event) => void;

  @Input() original = '';
  @Input() modified = '';
  @Input() filename = '';
  @Input() originalLabel = 'Original';
  @Input() modifiedLabel = 'Modified';
  @Input() mode: MiDiffMode = 'split';
  @Input({ transform: booleanAttribute }) showLineNumbers = true;
  @Input({ transform: booleanAttribute }) showStats = true;
  @Input({ transform: booleanAttribute }) copyable = true;
  @Input() maxHeight = '420px';

  @Output() readonly miModeChange = new EventEmitter<CustomEvent<{ mode: MiDiffMode }>>();
  @Output() readonly modeChange = new EventEmitter<MiDiffMode>();

  ngOnInit(): void {
    this.sync();
    this.modeHandler = (e: Event) => {
      const ce = e as CustomEvent<{ mode: MiDiffMode }>;
      this.mode = ce.detail.mode;
      this.miModeChange.emit(ce);
      this.modeChange.emit(this.mode);
    };
    this.host.addEventListener('mi-mode-change', this.modeHandler);
  }
  ngOnChanges(): void { this.sync(); }
  ngOnDestroy(): void {
    if (this.modeHandler) this.host.removeEventListener('mi-mode-change', this.modeHandler);
  }

  private sync(): void {
    this.host.original = this.original;
    this.host.modified = this.modified;
    this.host.filename = this.filename;
    this.host.originalLabel = this.originalLabel;
    this.host.modifiedLabel = this.modifiedLabel;
    this.host.mode = this.mode;
    this.host.showLineNumbers = this.showLineNumbers;
    this.host.showStats = this.showStats;
    this.host.copyable = this.copyable;
    this.host.maxHeight = this.maxHeight;
  }
}
