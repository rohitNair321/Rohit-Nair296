import React, { useEffect, useRef } from 'react';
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


export interface MiTableProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange'> {
  columns: MiTableColumn[];
  rows: Record<string, unknown>[];
  rowKey?: string;
  mode?: 'client' | 'server';
  searchable?: boolean;
  searchPlaceholder?: string;
  search?: string;
  sortBy?: string;
  sortDir?: 'asc' | 'desc';
  paginated?: boolean;
  page?: number;
  pageSize?: number;
  total?: number;
  selectable?: boolean;
  selectedKeys?: string[];
  striped?: boolean;
  compact?: boolean;
  loading?: boolean;
  emptyText?: string;
  responsive?: 'stack' | 'scroll';
  stickyHeader?: boolean;
  maxHeight?: string;
  childrenKey?: string;
  defaultExpandAll?: boolean;
  columnToggle?: boolean;
  exportable?: boolean;
  exportFilename?: string;
  groupBy?: string;
  groupMeta?: Record<string, MiTableGroupMeta>;
  showSummary?: boolean;
  summaryValues?: Record<string, string | number>;
  rowActions?: MiTableRowAction[];
  onQueryChange?: (detail: MiTableQueryDetail, event: CustomEvent<MiTableQueryDetail>) => void;
  onSelectionChange?: (detail: MiTableSelectionDetail, event: CustomEvent<MiTableSelectionDetail>) => void;
  onRowClick?: (detail: MiTableRowClickDetail, event: CustomEvent<MiTableRowClickDetail>) => void;
  onExpandChange?: (expandedKeys: string[]) => void;
  onExport?: (detail: { csv: string; rowCount: number }) => void;
  onRowAction?: (detail: MiTableRowActionDetail, event: CustomEvent<MiTableRowActionDetail>) => void;
  children?: React.ReactNode;
}

export const MiTable = /* @__PURE__ */ React.forwardRef<MiTableElement, MiTableProps>(function MiTable(
  {
    columns,
    rows,
    rowKey = 'id',
    mode = 'client',
    searchable = true,
    searchPlaceholder = 'Search records...',
    search = '',
    sortBy = '',
    sortDir = 'asc',
    paginated = true,
    page = 1,
    pageSize = 6,
    total = 0,
    selectable = false,
    selectedKeys,
    striped = false,
    compact = false,
    loading = false,
    emptyText = 'No matching records found.',
    responsive = 'stack',
    stickyHeader = false,
    maxHeight = '',
    childrenKey = '',
    defaultExpandAll = false,
    columnToggle = false,
    exportable = false,
    exportFilename = 'mimas-table-export.csv',
    groupBy = '',
    groupMeta,
    showSummary = false,
    summaryValues,
    rowActions,
    onQueryChange,
    onSelectionChange,
    onRowClick,
    onExpandChange,
    onExport,
    onRowAction,
    className,
    style,
    children,
    ...rest
  },
  forwardedRef
) {
  defineMiTable();
  const ref = useRef<MiTableElement | null>(null);
  const setRef = (node: MiTableElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.columns = columns;
    el.rows = rows;
    el.rowKey = rowKey;
    el.mode = mode;
    el.searchable = searchable;
    el.searchPlaceholder = searchPlaceholder;
    el.search = search;
    el.sortBy = sortBy;
    el.sortDir = sortDir;
    el.paginated = paginated;
    el.page = page;
    el.pageSize = pageSize;
    el.total = total;
    el.selectable = selectable;
    if (selectedKeys !== undefined) el.selectedKeys = selectedKeys;
    el.striped = striped;
    el.compact = compact;
    el.loading = loading;
    el.emptyText = emptyText;
    el.responsive = responsive;
    el.stickyHeader = stickyHeader;
    el.maxHeight = maxHeight;
    el.childrenKey = childrenKey;
    el.defaultExpandAll = defaultExpandAll;
    el.columnToggle = columnToggle;
    el.exportable = exportable;
    el.exportFilename = exportFilename;
    el.groupBy = groupBy;
    el.groupMeta = groupMeta;
    el.showSummary = showSummary;
    el.summaryValues = summaryValues;
    if (rowActions !== undefined) el.rowActions = rowActions;
  }, [
    columns,
    rows,
    rowKey,
    mode,
    searchable,
    searchPlaceholder,
    search,
    sortBy,
    sortDir,
    paginated,
    page,
    pageSize,
    total,
    selectable,
    selectedKeys,
    striped,
    compact,
    loading,
    emptyText,
    responsive,
    stickyHeader,
    maxHeight,
    childrenKey,
    defaultExpandAll,
    columnToggle,
    exportable,
    exportFilename,
    groupBy,
    groupMeta,
    showSummary,
    summaryValues,
    rowActions,
  ]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onQueryChange) return;
    const h = (e: Event) => {
      const ce = e as CustomEvent<MiTableQueryDetail>;
      onQueryChange(ce.detail, ce);
    };
    el.addEventListener('mi-query-change', h);
    return () => el.removeEventListener('mi-query-change', h);
  }, [onQueryChange]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onSelectionChange) return;
    const h = (e: Event) => {
      const ce = e as CustomEvent<MiTableSelectionDetail>;
      onSelectionChange(ce.detail, ce);
    };
    el.addEventListener('mi-selection-change', h);
    return () => el.removeEventListener('mi-selection-change', h);
  }, [onSelectionChange]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onRowClick) return;
    const h = (e: Event) => {
      const ce = e as CustomEvent<MiTableRowClickDetail>;
      onRowClick(ce.detail, ce);
    };
    el.addEventListener('mi-row-click', h);
    return () => el.removeEventListener('mi-row-click', h);
  }, [onRowClick]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onExpandChange) return;
    const h = (e: Event) => onExpandChange((e as CustomEvent<{ expandedKeys: string[] }>).detail.expandedKeys);
    el.addEventListener('mi-expand-change', h);
    return () => el.removeEventListener('mi-expand-change', h);
  }, [onExpandChange]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onExport) return;
    const h = (e: Event) => onExport((e as CustomEvent<{ csv: string; rowCount: number }>).detail);
    el.addEventListener('mi-export', h);
    return () => el.removeEventListener('mi-export', h);
  }, [onExport]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onRowAction) return;
    const h = (e: Event) => {
      const ce = e as CustomEvent<MiTableRowActionDetail>;
      onRowAction(ce.detail, ce);
    };
    el.addEventListener('mi-row-action', h);
    return () => el.removeEventListener('mi-row-action', h);
  }, [onRowAction]);

  return React.createElement(
    'mi-table',
    {
      ...rest,
      ref: setRef,
      class: className,
      style,
    },
    children
  );
});
