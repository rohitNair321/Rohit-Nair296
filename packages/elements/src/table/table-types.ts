export type MiTableBadgeTone = 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';

export type MiTableAggregateOp = 'none' | 'sum' | 'avg' | 'min' | 'max' | 'count';

export type MiTablePriority = 'urgent' | 'high' | 'medium' | 'low';

export interface MiTableAvatarCell {
  name: string;
  subtitle?: string;
  src?: string;
}

export interface MiTableGroupMeta {
  label?: string;
  tone?: MiTableBadgeTone;
  description?: string;
}

export interface MiTableRowAction {
  id: string;
  label: string;
  danger?: boolean;
  disabled?: boolean;
  shortcut?: string;
}

export interface MiTableRowActionDetail<T = Record<string, unknown>> {
  actionId: string;
  action: MiTableRowAction;
  row: T;
  rowKey: string;
  index: number;
}

export type MiTableColumnType =
  | 'text'
  | 'number'
  | 'code'
  | 'badge'
  | 'progress'
  | 'sparkline'
  | 'avatar'
  | 'avatars'
  | 'currency'
  | 'segmented'
  | 'priority';

export interface MiTableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  align?: 'left' | 'center' | 'right';
  width?: string;
  minWidth?: string;
  pin?: 'left' | 'right';
  hidden?: boolean;
  type?: MiTableColumnType;
  badgeMap?: Record<string, MiTableBadgeTone>;
  suffix?: string;
  sparklineAutoColor?: boolean;
  /** Currency ISO code for `type: 'currency'` (default `'USD'`). */
  currency?: string;
  /** Locale for `type: 'currency'` / numeric formatting (default `'en-US'`). */
  locale?: string;
  /** Max visible avatars in `type: 'avatars'` stack (default `3`). */
  maxAvatars?: number;
  /** Footer aggregation operator (`'sum' | 'avg' | 'min' | 'max' | 'count' | 'none'`). */
  aggregate?: MiTableAggregateOp;
  /** Optional cycle list when user clicks footer aggregation cell. */
  aggregateOps?: MiTableAggregateOp[];
}

export interface MiTableQueryDetail {
  page: number;
  pageSize: number;
  search: string;
  sortBy: string;
  sortDir: 'asc' | 'desc';
}

export interface MiTableSelectionDetail<T = Record<string, unknown>> {
  selectedKeys: string[];
  selectedRows: T[];
}

export interface MiTableRowClickDetail<T = Record<string, unknown>> {
  row: T;
  index: number;
}

export interface FlattenedTableRow {
  row: Record<string, unknown>;
  key: string;
  depth: number;
  hasChildren: boolean;
  childCount: number;
  isExpanded: boolean;
}
