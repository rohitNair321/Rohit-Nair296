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
  forwardRef,
  inject,
  numberAttribute,
} from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import {
  defineMiKanban,
  defineMiQrCode,
  defineMiSignaturePad,
  type MiKanbanAddClickDetail,
  type MiKanbanCard,
  type MiKanbanCardClickDetail,
  type MiKanbanColumn,
  type MiKanbanElement,
  type MiKanbanMobileView,
  type MiKanbanMoveDetail,
  type MiQrCodeDownloadDetail,
  type MiQrCodeEcLevel,
  type MiQrCodeElement,
  type MiQrCodeVariant,
  type MiSignatureApproveDetail,
  type MiSignatureChangeDetail,
  type MiSignaturePadElement,
  type MiSignatureStroke,
} from '@mimas-ui/elements';

@Component({
  selector: 'mi-qr-code',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiQrCode implements OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiQrCode();
  }

  private readonly host = inject(ElementRef<MiQrCodeElement>).nativeElement;
  private downloadHandler?: (e: Event) => void;
  private errorHandler?: (e: Event) => void;

  @Input() value = '';
  @Input({ transform: numberAttribute }) size = 200;
  @Input() ecLevel: MiQrCodeEcLevel = 'M';
  @Input() variant: MiQrCodeVariant = 'rounded';
  @Input() fgColor = '#0F172A';
  @Input() bgColor = '#FFFFFF';
  @Input({ transform: numberAttribute }) quietZone = 4;
  @Input() logoSrc = '';
  @Input({ transform: numberAttribute }) logoSizeRatio = 0.22;
  @Input() label = 'QR code';
  @Input() caption = '';
  @Input({ transform: booleanAttribute }) downloadable = false;
  @Input() filename = 'mimas-qr';

  @Output() readonly miDownload = new EventEmitter<CustomEvent<MiQrCodeDownloadDetail>>();
  @Output() readonly miError = new EventEmitter<CustomEvent<{ message: string }>>();

  ngOnInit(): void {
    this.sync();
    this.downloadHandler = (e: Event) => this.miDownload.emit(e as CustomEvent<MiQrCodeDownloadDetail>);
    this.errorHandler = (e: Event) => this.miError.emit(e as CustomEvent<{ message: string }>);
    this.host.addEventListener('mi-download', this.downloadHandler);
    this.host.addEventListener('mi-error', this.errorHandler);
  }

  ngOnChanges(): void {
    this.sync();
  }

  ngOnDestroy(): void {
    if (this.downloadHandler) this.host.removeEventListener('mi-download', this.downloadHandler);
    if (this.errorHandler) this.host.removeEventListener('mi-error', this.errorHandler);
  }

  public toSvgString(): string {
    return this.host.toSvgString();
  }

  public toDataUrl(scale = 2): Promise<string> {
    return this.host.toDataUrl(scale);
  }

  public download(format: 'png' | 'svg' = 'png', filename?: string): Promise<void> {
    return this.host.download(format, filename);
  }

  private sync(): void {
    this.host.value = this.value;
    this.host.size = this.size;
    this.host.ecLevel = this.ecLevel;
    this.host.variant = this.variant;
    this.host.fgColor = this.fgColor;
    this.host.bgColor = this.bgColor;
    this.host.quietZone = this.quietZone;
    this.host.logoSrc = this.logoSrc;
    this.host.logoSizeRatio = this.logoSizeRatio;
    this.host.label = this.label;
    this.host.caption = this.caption;
    this.host.downloadable = this.downloadable;
    this.host.filename = this.filename;
  }
}

@Component({
  selector: 'mi-signature-pad',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MiSignaturePad),
      multi: true,
    },
  ],
  template: '',
})
export class MiSignaturePad implements OnInit, OnChanges, OnDestroy, ControlValueAccessor {
  constructor() {
    defineMiSignaturePad();
  }

  private readonly host = inject(ElementRef<MiSignaturePadElement>).nativeElement;
  private changeHandler?: (e: Event) => void;
  private approveHandler?: (e: Event) => void;
  private clearHandler?: (e: Event) => void;
  private onChangeFn: (val: string) => void = () => {};
  private onTouchedFn: () => void = () => {};

  @Input() value = '';
  @Input() label = 'Signature';
  @Input() placeholder = 'Sign above the line';
  @Input({ transform: numberAttribute }) height = 180;
  @Input() penColor = '#0F172A';
  @Input({ transform: numberAttribute }) penWidth = 2.5;
  @Input() penColors: string[] = ['#0F172A', '#1D4ED8', '#6D28D9', '#0F766E'];
  @Input({ transform: booleanAttribute }) showSwatches = true;
  @Input({ transform: booleanAttribute }) showBaseline = true;
  @Input({ transform: booleanAttribute }) allowTypeMode = true;
  @Input({ transform: booleanAttribute }) showActions = true;
  @Input() approveLabel = 'Approve';
  @Input({ transform: booleanAttribute }) disabled = false;
  @Input({ transform: booleanAttribute }) readonly = false;

  @Output() readonly valueChange = new EventEmitter<string>();
  @Output() readonly miChange = new EventEmitter<CustomEvent<MiSignatureChangeDetail>>();
  @Output() readonly miApprove = new EventEmitter<CustomEvent<MiSignatureApproveDetail>>();
  @Output() readonly miClear = new EventEmitter<CustomEvent<Record<string, never>>>();

  ngOnInit(): void {
    this.sync();
    this.changeHandler = (e: Event) => {
      const ce = e as CustomEvent<MiSignatureChangeDetail>;
      this.value = ce.detail.dataUrl;
      this.onChangeFn(this.value);
      this.onTouchedFn();
      this.valueChange.emit(this.value);
      this.miChange.emit(ce);
    };
    this.approveHandler = (e: Event) => {
      const ce = e as CustomEvent<MiSignatureApproveDetail>;
      this.value = ce.detail.dataUrl;
      this.onChangeFn(this.value);
      this.onTouchedFn();
      this.miApprove.emit(ce);
    };
    this.clearHandler = (e: Event) => {
      this.value = '';
      this.miClear.emit(e as CustomEvent<Record<string, never>>);
    };
    this.host.addEventListener('mi-change', this.changeHandler);
    this.host.addEventListener('mi-approve', this.approveHandler);
    this.host.addEventListener('mi-clear', this.clearHandler);
  }

  ngOnChanges(): void {
    this.sync();
  }

  ngOnDestroy(): void {
    if (this.changeHandler) this.host.removeEventListener('mi-change', this.changeHandler);
    if (this.approveHandler) this.host.removeEventListener('mi-approve', this.approveHandler);
    if (this.clearHandler) this.host.removeEventListener('mi-clear', this.clearHandler);
  }

  writeValue(val: string | null): void {
    this.value = val ?? '';
    this.host.value = this.value;
  }

  registerOnChange(fn: (val: string) => void): void {
    this.onChangeFn = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouchedFn = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
    this.host.disabled = isDisabled;
  }

  public undo(): void {
    this.host.undo();
  }

  public clear(): void {
    this.host.clear();
  }

  public isEmpty(): boolean {
    return this.host.isEmpty();
  }

  public toDataUrl(type: 'image/png' | 'image/jpeg' = 'image/png', backgroundColor?: string): string {
    return this.host.toDataUrl(type, backgroundColor);
  }

  public toSvgString(): string {
    return this.host.toSvgString();
  }

  public getStrokes(): MiSignatureStroke[] {
    return this.host.getStrokes();
  }

  private sync(): void {
    this.host.value = this.value;
    this.host.label = this.label;
    this.host.placeholder = this.placeholder;
    this.host.height = this.height;
    this.host.penColor = this.penColor;
    this.host.penWidth = this.penWidth;
    this.host.penColors = this.penColors;
    this.host.showSwatches = this.showSwatches;
    this.host.showBaseline = this.showBaseline;
    this.host.allowTypeMode = this.allowTypeMode;
    this.host.showActions = this.showActions;
    this.host.approveLabel = this.approveLabel;
    this.host.disabled = this.disabled;
    this.host.readonly = this.readonly;
  }
}

@Component({
  selector: 'mi-kanban',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
})
export class MiKanban implements OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiKanban();
  }

  private readonly host = inject(ElementRef<MiKanbanElement>).nativeElement;
  private moveHandler?: (e: Event) => void;
  private cardClickHandler?: (e: Event) => void;
  private addClickHandler?: (e: Event) => void;

  @Input() columns: MiKanbanColumn[] = [];
  @Input() cards: MiKanbanCard[] = [];
  @Input() mobileView: MiKanbanMobileView = 'tabs';
  @Input({ transform: booleanAttribute }) showAddCard = true;
  @Input({ transform: booleanAttribute }) readonly = false;
  @Input() boardLabel = 'Kanban board';

  @Output() readonly cardsChange = new EventEmitter<MiKanbanCard[]>();
  @Output() readonly miCardMove = new EventEmitter<CustomEvent<MiKanbanMoveDetail>>();
  @Output() readonly miCardClick = new EventEmitter<CustomEvent<MiKanbanCardClickDetail>>();
  @Output() readonly miAddClick = new EventEmitter<CustomEvent<MiKanbanAddClickDetail>>();

  ngOnInit(): void {
    this.sync();
    this.moveHandler = (e: Event) => {
      const ce = e as CustomEvent<MiKanbanMoveDetail>;
      this.cards = ce.detail.cards;
      this.cardsChange.emit(ce.detail.cards);
      this.miCardMove.emit(ce);
    };
    this.cardClickHandler = (e: Event) => this.miCardClick.emit(e as CustomEvent<MiKanbanCardClickDetail>);
    this.addClickHandler = (e: Event) => this.miAddClick.emit(e as CustomEvent<MiKanbanAddClickDetail>);
    this.host.addEventListener('mi-card-move', this.moveHandler);
    this.host.addEventListener('mi-card-click', this.cardClickHandler);
    this.host.addEventListener('mi-add-click', this.addClickHandler);
  }

  ngOnChanges(): void {
    this.sync();
  }

  ngOnDestroy(): void {
    if (this.moveHandler) this.host.removeEventListener('mi-card-move', this.moveHandler);
    if (this.cardClickHandler) this.host.removeEventListener('mi-card-click', this.cardClickHandler);
    if (this.addClickHandler) this.host.removeEventListener('mi-add-click', this.addClickHandler);
  }

  public moveCard(cardId: string, toColumnId: string, toIndex?: number): void {
    this.host.moveCard(cardId, toColumnId, toIndex);
  }

  private sync(): void {
    this.host.columns = this.columns;
    this.host.cards = this.cards;
    this.host.mobileView = this.mobileView;
    this.host.showAddCard = this.showAddCard;
    this.host.readonly = this.readonly;
    this.host.boardLabel = this.boardLabel;
  }
}
