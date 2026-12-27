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
  defineMiActivityRingsChart,
  defineMiBarChart,
  defineMiCandlestickChart,
  defineMiLineChart,
  defineMiPieChart,
  defineMiSparklineChart,
  type MiActivityRingItem,
  type MiActivityRingsChart as MiActivityRingsChartEl,
  type MiBarChart as MiBarChartEl,
  type MiBarSeries,
  type MiCandlestickChart as MiCandlestickChartEl,
  type MiCandlestickDatum,
  type MiLineChart as MiLineChartEl,
  type MiLineSeries,
  type MiPieChart as MiPieChartEl,
  type MiPieDatum,
  type MiPieVariant,
  type MiSparklineChart as MiSparklineChartEl,
  type MiSparklineVariant,
} from '@mimas-ui/charts';


@Component({
  selector: 'mi-pie-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiPieChart implements OnInit, OnChanges {
  constructor() {
    defineMiPieChart();
  }

  private readonly host = inject(ElementRef<MiPieChartEl>).nativeElement;

  @Input() chartTitle = '';
  @Input() subtitle = '';
  @Input() height = '280px';
  @Input() data: MiPieDatum[] = [];
  @Input() variant: MiPieVariant = 'donut';
  @Input() unit = '';
  @Input() centerValue = '';
  @Input() centerLabel = '';
  @Input({ transform: booleanAttribute }) showLegend = true;
  @Input({ transform: booleanAttribute }) animated = true;

  ngOnInit(): void { this.sync(); }
  ngOnChanges(): void { this.sync(); }

  private sync(): void {
    this.host.chartTitle = this.chartTitle;
    this.host.subtitle = this.subtitle;
    this.host.height = this.height;
    this.host.data = this.data;
    this.host.variant = this.variant;
    this.host.unit = this.unit;
    this.host.centerValue = this.centerValue;
    this.host.centerLabel = this.centerLabel;
    this.host.showLegend = this.showLegend;
    this.host.animated = this.animated;
  }
}

@Component({
  selector: 'mi-candlestick-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiCandlestickChart implements OnInit, OnChanges {
  constructor() {
    defineMiCandlestickChart();
  }

  private readonly host = inject(ElementRef<MiCandlestickChartEl>).nativeElement;

  @Input() chartTitle = '';
  @Input() subtitle = '';
  @Input() height = '310px';
  @Input() data: MiCandlestickDatum[] = [];
  @Input({ transform: booleanAttribute }) showMa = true;
  @Input({ transform: booleanAttribute }) zoomable = true;
  @Input() currency = '$';
  @Input({ transform: booleanAttribute }) animated = true;

  ngOnInit(): void { this.sync(); }
  ngOnChanges(): void { this.sync(); }

  private sync(): void {
    this.host.chartTitle = this.chartTitle;
    this.host.subtitle = this.subtitle;
    this.host.height = this.height;
    this.host.data = this.data;
    this.host.showMa = this.showMa;
    this.host.zoomable = this.zoomable;
    this.host.currency = this.currency;
    this.host.animated = this.animated;
  }
}

@Component({
  selector: 'mi-line-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiLineChart implements OnInit, OnChanges {
  constructor() {
    defineMiLineChart();
  }

  private readonly host = inject(ElementRef<MiLineChartEl>).nativeElement;

  @Input() chartTitle = '';
  @Input() subtitle = '';
  @Input() height = '280px';
  @Input() labels: string[] = [];
  @Input() series: MiLineSeries[] = [];
  @Input({ transform: booleanAttribute }) smooth = false;
  @Input({ transform: booleanAttribute }) showPoints = true;
  @Input({ transform: booleanAttribute }) showLegend = true;
  @Input({ transform: numberAttribute }) benchmark?: number;
  @Input() benchmarkLabel = 'Target';
  @Input() unit = '';
  @Input({ transform: booleanAttribute }) animated = true;

  ngOnInit(): void { this.sync(); }
  ngOnChanges(): void { this.sync(); }

  private sync(): void {
    this.host.chartTitle = this.chartTitle;
    this.host.subtitle = this.subtitle;
    this.host.height = this.height;
    this.host.labels = this.labels;
    this.host.series = this.series;
    this.host.smooth = this.smooth;
    this.host.showPoints = this.showPoints;
    this.host.showLegend = this.showLegend;
    this.host.benchmark = this.benchmark;
    this.host.benchmarkLabel = this.benchmarkLabel;
    this.host.unit = this.unit;
    this.host.animated = this.animated;
  }
}

@Component({
  selector: 'mi-bar-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiBarChart implements OnInit, OnChanges {
  constructor() {
    defineMiBarChart();
  }

  private readonly host = inject(ElementRef<MiBarChartEl>).nativeElement;

  @Input() chartTitle = '';
  @Input() subtitle = '';
  @Input() height = '280px';
  @Input() labels: string[] = [];
  @Input() series: MiBarSeries[] = [];
  @Input({ transform: booleanAttribute }) stacked = false;
  @Input({ transform: booleanAttribute }) horizontal = false;
  @Input({ transform: booleanAttribute }) showLegend = true;
  @Input() unit = '';
  @Input({ transform: booleanAttribute }) animated = true;

  ngOnInit(): void { this.sync(); }
  ngOnChanges(): void { this.sync(); }

  private sync(): void {
    this.host.chartTitle = this.chartTitle;
    this.host.subtitle = this.subtitle;
    this.host.height = this.height;
    this.host.labels = this.labels;
    this.host.series = this.series;
    this.host.stacked = this.stacked;
    this.host.horizontal = this.horizontal;
    this.host.showLegend = this.showLegend;
    this.host.unit = this.unit;
    this.host.animated = this.animated;
  }
}

@Component({
  selector: 'mi-activity-rings-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiActivityRingsChart implements OnInit, OnChanges {
  constructor() {
    defineMiActivityRingsChart();
  }

  private readonly host = inject(ElementRef<MiActivityRingsChartEl>).nativeElement;

  @Input() chartTitle = '';
  @Input() subtitle = '';
  @Input() height = '270px';
  @Input() rings: MiActivityRingItem[] = [];
  @Input({ transform: booleanAttribute }) showLegend = true;
  @Input({ transform: booleanAttribute }) animated = true;

  ngOnInit(): void { this.sync(); }
  ngOnChanges(): void { this.sync(); }

  private sync(): void {
    this.host.chartTitle = this.chartTitle;
    this.host.subtitle = this.subtitle;
    this.host.height = this.height;
    this.host.rings = this.rings;
    this.host.showLegend = this.showLegend;
    this.host.animated = this.animated;
  }
}

@Component({
  selector: 'mi-sparkline-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiSparklineChart implements OnInit, OnChanges {
  constructor() {
    defineMiSparklineChart();
  }

  private readonly host = inject(ElementRef<MiSparklineChartEl>).nativeElement;

  @Input() data: number[] = [];
  @Input() variant: MiSparklineVariant = 'area';
  @Input() color = '';
  @Input() height = '38px';
  @Input({ transform: booleanAttribute }) smooth = true;
  @Input({ transform: booleanAttribute }) autoTrendColor = false;
  @Input({ transform: booleanAttribute }) animated = true;

  ngOnInit(): void { this.sync(); }
  ngOnChanges(): void { this.sync(); }

  private sync(): void {
    this.host.data = this.data;
    this.host.variant = this.variant;
    this.host.color = this.color;
    this.host.height = this.height;
    this.host.smooth = this.smooth;
    this.host.autoTrendColor = this.autoTrendColor;
    this.host.animated = this.animated;
  }
}
