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
  defineMiBarBlocksChart,
  defineMiGlowAreaChart,
  defineMiRadarChart,
  defineMiRadialScoreChart,
  type MiBarBlockDatum,
  type MiBarBlocksChart as MiBarBlocksChartEl,
  type MiGlowAreaChart as MiGlowAreaChartEl,
  type MiGlowAreaSeries,
  type MiRadarChart as MiRadarChartEl,
  type MiRadarIndicator,
  type MiRadarSeries,
  type MiRadialScoreChart as MiRadialScoreChartEl,
  type MiRadialVariant,
} from '@mimas-ui/charts';


@Component({
  selector: 'mi-bar-blocks-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiBarBlocksChart implements OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiBarBlocksChart();
  }

  private readonly host = inject(ElementRef<MiBarBlocksChartEl>).nativeElement;
  private clickHandler?: (e: Event) => void;

  @Input() chartTitle = '';
  @Input() subtitle = '';
  @Input() height = '280px';
  @Input() data: MiBarBlockDatum[] = [];
  @Input({ transform: numberAttribute }) blockHeight = 7;
  @Input({ transform: numberAttribute }) blockGap = 3;
  @Input({ transform: numberAttribute }) blockRadius = 3;
  @Input() unit = '';
  @Input() color = '';
  @Input({ transform: booleanAttribute }) showValues = true;
  @Input({ transform: booleanAttribute }) glow = true;
  @Input({ transform: booleanAttribute }) animated = true;

  @Output() readonly miPointClick = new EventEmitter<CustomEvent>();

  ngOnInit(): void {
    this.sync();
    this.clickHandler = (e: Event) => this.miPointClick.emit(e as CustomEvent);
    this.host.addEventListener('mi-point-click', this.clickHandler);
  }

  ngOnChanges(): void {
    this.sync();
  }

  ngOnDestroy(): void {
    if (this.clickHandler) this.host.removeEventListener('mi-point-click', this.clickHandler);
  }

  private sync(): void {
    this.host.chartTitle = this.chartTitle;
    this.host.subtitle = this.subtitle;
    this.host.height = this.height;
    this.host.data = this.data;
    this.host.blockHeight = this.blockHeight;
    this.host.blockGap = this.blockGap;
    this.host.blockRadius = this.blockRadius;
    this.host.unit = this.unit;
    this.host.color = this.color;
    this.host.showValues = this.showValues;
    this.host.glow = this.glow;
    this.host.animated = this.animated;
  }
}

@Component({
  selector: 'mi-glow-area-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiGlowAreaChart implements OnInit, OnChanges {
  constructor() {
    defineMiGlowAreaChart();
  }

  private readonly host = inject(ElementRef<MiGlowAreaChartEl>).nativeElement;

  @Input() chartTitle = '';
  @Input() subtitle = '';
  @Input() height = '280px';
  @Input() labels: string[] = [];
  @Input() series: MiGlowAreaSeries[] = [];
  @Input({ transform: booleanAttribute }) smooth = true;
  @Input({ transform: booleanAttribute }) stacked = false;
  @Input({ transform: booleanAttribute }) showArea = true;
  @Input({ transform: booleanAttribute }) showLegend = true;
  @Input() unit = '';
  @Input({ transform: booleanAttribute }) animated = true;

  ngOnInit(): void {
    this.sync();
  }

  ngOnChanges(): void {
    this.sync();
  }

  private sync(): void {
    this.host.chartTitle = this.chartTitle;
    this.host.subtitle = this.subtitle;
    this.host.height = this.height;
    this.host.labels = this.labels;
    this.host.series = this.series;
    this.host.smooth = this.smooth;
    this.host.stacked = this.stacked;
    this.host.showArea = this.showArea;
    this.host.showLegend = this.showLegend;
    this.host.unit = this.unit;
    this.host.animated = this.animated;
  }
}

@Component({
  selector: 'mi-radial-score-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiRadialScoreChart implements OnInit, OnChanges {
  constructor() {
    defineMiRadialScoreChart();
  }

  private readonly host = inject(ElementRef<MiRadialScoreChartEl>).nativeElement;

  @Input() chartTitle = '';
  @Input() subtitle = '';
  @Input() height = '240px';
  @Input({ transform: numberAttribute }) value = 0;
  @Input({ transform: numberAttribute }) max = 100;
  @Input() label = 'Score';
  @Input() unit = '%';
  @Input() variant: MiRadialVariant = 'primary';
  @Input({ transform: booleanAttribute }) animated = true;

  ngOnInit(): void {
    this.sync();
  }

  ngOnChanges(): void {
    this.sync();
  }

  private sync(): void {
    this.host.chartTitle = this.chartTitle;
    this.host.subtitle = this.subtitle;
    this.host.height = this.height;
    this.host.value = this.value;
    this.host.max = this.max;
    this.host.label = this.label;
    this.host.unit = this.unit;
    this.host.variant = this.variant;
    this.host.animated = this.animated;
  }
}

@Component({
  selector: 'mi-radar-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiRadarChart implements OnInit, OnChanges {
  constructor() {
    defineMiRadarChart();
  }

  private readonly host = inject(ElementRef<MiRadarChartEl>).nativeElement;

  @Input() chartTitle = '';
  @Input() subtitle = '';
  @Input() height = '300px';
  @Input() indicators: MiRadarIndicator[] = [];
  @Input() series: MiRadarSeries[] = [];
  @Input({ transform: booleanAttribute }) showLegend = true;
  @Input({ transform: booleanAttribute }) animated = true;

  ngOnInit(): void {
    this.sync();
  }

  ngOnChanges(): void {
    this.sync();
  }

  private sync(): void {
    this.host.chartTitle = this.chartTitle;
    this.host.subtitle = this.subtitle;
    this.host.height = this.height;
    this.host.indicators = this.indicators;
    this.host.series = this.series;
    this.host.showLegend = this.showLegend;
    this.host.animated = this.animated;
  }
}
