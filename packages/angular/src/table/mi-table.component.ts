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
  defineMiTable,
  type MiTableColumn,
  type MiTableElement,
  type MiTableGroupMeta,
  type MiTableQueryDetail,
  type MiTableRowAction,
  type MiTableRowActionDetail,
  type MiTableRowClickDetail,
  type MiTableSelectionDetail,
} from '@mimas-ui/elements';


@Component({
  selector: 'mi-table',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
})
export class MiTable implements OnInit, OnChanges, OnDestroy {
  constructor() {
    defineMiTable();
  }

  private readonly host = inject(ElementRef<MiTableElement>).nativeElement;
  private queryHandler?: (e: Event) => void;
  private sortHandler?: (e: Event) => void;
  private pageHandler?: (e: Event) => void;
  private selectHandler?: (e: Event) => void;
  private rowClickHandler?: (e: Event) => void;
  private expandHandler?: (e: Event) => void;
  private exportHandler?: (e: Event) => void;
  private rowActionHandler?: (e: Event) => void;

  @Input() columns: MiTableColumn[] = [];
  @Input() rows: Record<string, unknown>[] = [];
  @Input() rowKey = 'id';
  @Input() mode: 'client' | 'server' = 'client';
  @Input({ transform: booleanAttribute }) searchable = true;
  @Input() searchPlaceholder = 'Search records...';
  @Input() search = '';
  @Input() sortBy = '';
  @Input() sortDir: 'asc' | 'desc' = 'asc';
  @Input({ transform: booleanAttribute }) paginated = true;
  @Input({ transform: numberAttribute }) page = 1;
  @Input({ transform: numberAttribute }) pageSize = 6;
  @Input({ transform: numberAttribute }) total = 0;
  @Input({ transform: booleanAttribute }) selectable = false;
  @Input() selectedKeys: string[] = [];
  @Input({ transform: booleanAttribute }) striped = false;
  @Input({ transform: booleanAttribute }) compact = false;
  @Input({ transform: booleanAttribute }) loading = false;
  @Input() emptyText = 'No matching records found.';
  @Input() responsive: 'stack' | 'scroll' = 'stack';
  @Input({ transform: booleanAttribute }) stickyHeader = false;
  @Input() maxHeight = '';
  @Input() childrenKey = '';
  @Input({ transform: booleanAttribute }) defaultExpandAll = false;
  @Input({ transform: booleanAttribute }) columnToggle = false;
  @Input({ transform: booleanAttribute }) exportable = false;
  @Input() exportFilename = 'mimas-table-export.csv';
  @Input() groupBy = '';
  @Input() groupMeta?: Record<string, MiTableGroupMeta>;
  @Input({ transform: booleanAttribute }) showSummary = false;
  @Input() summaryValues?: Record<string, string | number>;
  @Input() rowActions: MiTableRowAction[] = [];

  @Output() readonly miQueryChange = new EventEmitter<CustomEvent<MiTableQueryDetail>>();
  @Output() readonly miSortChange = new EventEmitter<CustomEvent<{ sortBy: string; sortDir: 'asc' | 'desc' }>>();
  @Output() readonly miPageChange = new EventEmitter<CustomEvent<{ page: number; pageSize: number }>>();
  @Output() readonly miSelectionChange = new EventEmitter<CustomEvent<MiTableSelectionDetail>>();
  @Output() readonly miRowClick = new EventEmitter<CustomEvent<MiTableRowClickDetail>>();
  @Output() readonly miExpandChange = new EventEmitter<CustomEvent<{ expandedKeys: string[] }>>();
  @Output() readonly miExport = new EventEmitter<CustomEvent<{ csv: string; rowCount: number }>>();
  @Output() readonly miRowAction = new EventEmitter<CustomEvent<MiTableRowActionDetail>>();

  ngOnInit(): void {
    this.sync();
    this.queryHandler = (e: Event) => this.miQueryChange.emit(e as CustomEvent<MiTableQueryDetail>);
    this.sortHandler = (e: Event) =>
      this.miSortChange.emit(e as CustomEvent<{ sortBy: string; sortDir: 'asc' | 'desc' }>);
    this.pageHandler = (e: Event) =>
      this.miPageChange.emit(e as CustomEvent<{ page: number; pageSize: number }>);
    this.selectHandler = (e: Event) =>
      this.miSelectionChange.emit(e as CustomEvent<MiTableSelectionDetail>);
    this.rowClickHandler = (e: Event) =>
      this.miRowClick.emit(e as CustomEvent<MiTableRowClickDetail>);
    this.expandHandler = (e: Event) =>
      this.miExpandChange.emit(e as CustomEvent<{ expandedKeys: string[] }>);
    this.exportHandler = (e: Event) =>
      this.miExport.emit(e as CustomEvent<{ csv: string; rowCount: number }>);
    this.rowActionHandler = (e: Event) =>
      this.miRowAction.emit(e as CustomEvent<MiTableRowActionDetail>);

    this.host.addEventListener('mi-query-change', this.queryHandler);
    this.host.addEventListener('mi-sort-change', this.sortHandler);
    this.host.addEventListener('mi-page-change', this.pageHandler);
    this.host.addEventListener('mi-selection-change', this.selectHandler);
    this.host.addEventListener('mi-row-click', this.rowClickHandler);
    this.host.addEventListener('mi-expand-change', this.expandHandler);
    this.host.addEventListener('mi-export', this.exportHandler);
    this.host.addEventListener('mi-row-action', this.rowActionHandler);
  }

  ngOnChanges(): void {
    this.sync();
  }

  ngOnDestroy(): void {
    if (this.queryHandler) this.host.removeEventListener('mi-query-change', this.queryHandler);
    if (this.sortHandler) this.host.removeEventListener('mi-sort-change', this.sortHandler);
    if (this.pageHandler) this.host.removeEventListener('mi-page-change', this.pageHandler);
    if (this.selectHandler) this.host.removeEventListener('mi-selection-change', this.selectHandler);
    if (this.rowClickHandler) this.host.removeEventListener('mi-row-click', this.rowClickHandler);
    if (this.expandHandler) this.host.removeEventListener('mi-expand-change', this.expandHandler);
    if (this.exportHandler) this.host.removeEventListener('mi-export', this.exportHandler);
    if (this.rowActionHandler) this.host.removeEventListener('mi-row-action', this.rowActionHandler);
  }

  private sync(): void {
    this.host.columns = this.columns;
    this.host.rows = this.rows;
    this.host.rowKey = this.rowKey;
    this.host.mode = this.mode;
    this.host.searchable = this.searchable;
    this.host.searchPlaceholder = this.searchPlaceholder;
    this.host.search = this.search;
    this.host.sortBy = this.sortBy;
    this.host.sortDir = this.sortDir;
    this.host.paginated = this.paginated;
    this.host.page = this.page;
    this.host.pageSize = this.pageSize;
    this.host.total = this.total;
    this.host.selectable = this.selectable;
    this.host.selectedKeys = this.selectedKeys;
    this.host.striped = this.striped;
    this.host.compact = this.compact;
    this.host.loading = this.loading;
    this.host.emptyText = this.emptyText;
    this.host.responsive = this.responsive;
    this.host.stickyHeader = this.stickyHeader;
    this.host.maxHeight = this.maxHeight;
    this.host.childrenKey = this.childrenKey;
    this.host.defaultExpandAll = this.defaultExpandAll;
    this.host.columnToggle = this.columnToggle;
    this.host.exportable = this.exportable;
    this.host.exportFilename = this.exportFilename;
    this.host.groupBy = this.groupBy;
    this.host.groupMeta = this.groupMeta;
    this.host.showSummary = this.showSummary;
    this.host.summaryValues = this.summaryValues;
    this.host.rowActions = this.rowActions;
  }
}
