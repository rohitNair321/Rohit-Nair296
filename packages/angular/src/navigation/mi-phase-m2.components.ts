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
  defineMiBreadcrumb,
  defineMiCommandPalette,
  defineMiNavMenu,
  defineMiProgress,
  defineMiStepper,
  type MiBreadcrumbClickDetail,
  type MiBreadcrumbElement,
  type MiBreadcrumbItem,
  type MiCommandItem,
  type MiCommandPaletteElement,
  type MiCommandSelectDetail,
  type MiNavMenuElement,
  type MiNavSection,
  type MiNavSelectDetail,
  type MiProgressElement,
  type MiProgressSize,
  type MiProgressTone,
  type MiProgressVariant,
  type MiStepClickDetail,
  type MiStepItem,
  type MiStepperElement,
  type MiStepperOrientation,
} from '@mimas-ui/elements';

@Component({
  selector: 'mi-breadcrumb',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
})
export class MiBreadcrumb implements OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiBreadcrumb();
  }

  private readonly host = inject(ElementRef<MiBreadcrumbElement>).nativeElement;
  private navHandler?: (e: Event) => void;

  @Input() items: MiBreadcrumbItem[] = [];
  @Input() separator = '/';
  @Input({ transform: numberAttribute }) maxItems = 0;
  @Input() label = 'Breadcrumb';

  @Output() readonly miNavigate = new EventEmitter<CustomEvent<MiBreadcrumbClickDetail>>();

  ngOnInit(): void {
    this.sync();
    this.navHandler = (e: Event) => this.miNavigate.emit(e as CustomEvent<MiBreadcrumbClickDetail>);
    this.host.addEventListener('mi-navigate', this.navHandler);
  }

  ngOnChanges(): void {
    this.sync();
  }

  ngOnDestroy(): void {
    if (this.navHandler) this.host.removeEventListener('mi-navigate', this.navHandler);
  }

  private sync(): void {
    this.host.items = this.items;
    this.host.separator = this.separator;
    this.host.maxItems = this.maxItems;
    this.host.label = this.label;
  }
}

@Component({
  selector: 'mi-stepper',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
})
export class MiStepper implements OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiStepper();
  }

  private readonly host = inject(ElementRef<MiStepperElement>).nativeElement;
  private clickHandler?: (e: Event) => void;

  @Input() steps: MiStepItem[] = [];
  @Input({ transform: numberAttribute }) active = 0;
  @Input() orientation: MiStepperOrientation = 'horizontal';
  @Input({ transform: booleanAttribute }) clickable = false;

  @Output() readonly miStepClick = new EventEmitter<CustomEvent<MiStepClickDetail>>();

  ngOnInit(): void {
    this.sync();
    this.clickHandler = (e: Event) => {
      const ce = e as CustomEvent<MiStepClickDetail>;
      this.active = ce.detail.index;
      this.miStepClick.emit(ce);
    };
    this.host.addEventListener('mi-step-click', this.clickHandler);
  }

  ngOnChanges(): void {
    this.sync();
  }

  ngOnDestroy(): void {
    if (this.clickHandler) this.host.removeEventListener('mi-step-click', this.clickHandler);
  }

  private sync(): void {
    this.host.steps = this.steps;
    this.host.active = this.active;
    this.host.orientation = this.orientation;
    this.host.clickable = this.clickable;
  }
}

@Component({
  selector: 'mi-progress',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
})
export class MiProgress implements OnInit, OnChanges {
  constructor() {
    defineMiProgress();
  }

  private readonly host = inject(ElementRef<MiProgressElement>).nativeElement;

  @Input({ transform: numberAttribute }) value = 0;
  @Input({ transform: numberAttribute }) max = 100;
  @Input({ transform: numberAttribute }) buffer = 0;
  @Input() variant: MiProgressVariant = 'linear';
  @Input() tone: MiProgressTone = 'primary';
  @Input() size: MiProgressSize = 'md';
  @Input() label = '';
  @Input({ transform: booleanAttribute }) showValue = false;
  @Input({ transform: booleanAttribute }) indeterminate = false;
  @Input({ transform: booleanAttribute }) striped = false;
  @Input({ transform: booleanAttribute }) flush = false;
  @Input({ transform: numberAttribute }) ringSize = 0;

  ngOnInit(): void {
    this.sync();
  }

  ngOnChanges(): void {
    this.sync();
  }

  private sync(): void {
    this.host.value = this.value;
    this.host.max = this.max;
    this.host.buffer = this.buffer;
    this.host.variant = this.variant;
    this.host.tone = this.tone;
    this.host.size = this.size;
    this.host.label = this.label;
    this.host.showValue = this.showValue;
    this.host.indeterminate = this.indeterminate;
    this.host.striped = this.striped;
    this.host.flush = this.flush;
    this.host.ringSize = this.ringSize;
  }
}

@Component({
  selector: 'mi-command-palette',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
})
export class MiCommandPalette implements OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiCommandPalette();
  }

  private readonly host = inject(ElementRef<MiCommandPaletteElement>).nativeElement;
  private selectHandler?: (e: Event) => void;
  private openChangeHandler?: (e: Event) => void;

  @Input({ transform: booleanAttribute }) open = false;
  @Input() items: MiCommandItem[] = [];
  @Input() placeholder = 'Type a command or search...';
  @Input() rootLabel = 'Home';
  @Input() emptyText = 'No matching commands found.';
  @Input() shortcut = 'k';

  @Output() readonly miSelect = new EventEmitter<CustomEvent<MiCommandSelectDetail>>();
  @Output() readonly miOpenChange = new EventEmitter<CustomEvent<{ open: boolean }>>();

  ngOnInit(): void {
    this.sync();
    this.selectHandler = (e: Event) => this.miSelect.emit(e as CustomEvent<MiCommandSelectDetail>);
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
    this.host.open = this.open;
    this.host.items = this.items;
    this.host.placeholder = this.placeholder;
    this.host.rootLabel = this.rootLabel;
    this.host.emptyText = this.emptyText;
    this.host.shortcut = this.shortcut;
  }
}

@Component({
  selector: 'mi-nav-menu',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiNavMenu implements OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiNavMenu();
  }

  private readonly host = inject(ElementRef<MiNavMenuElement>).nativeElement;
  private navHandler?: (e: Event) => void;

  @Input() sections: MiNavSection[] = [];
  @Input() label = 'Main navigation';

  @Output() readonly miNavigate = new EventEmitter<CustomEvent<MiNavSelectDetail>>();

  ngOnInit(): void {
    this.sync();
    this.navHandler = (e: Event) => this.miNavigate.emit(e as CustomEvent<MiNavSelectDetail>);
    this.host.addEventListener('mi-navigate', this.navHandler);
  }

  ngOnChanges(): void {
    this.sync();
  }

  ngOnDestroy(): void {
    if (this.navHandler) this.host.removeEventListener('mi-navigate', this.navHandler);
  }

  private sync(): void {
    this.host.sections = this.sections;
    this.host.label = this.label;
  }
}
