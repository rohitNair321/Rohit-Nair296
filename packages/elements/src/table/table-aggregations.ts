import type { FlattenedTableRow, MiTableAggregateOp, MiTableColumn } from './table-types.js';

const DEFAULT_NUMERIC_CYCLE: MiTableAggregateOp[] = ['sum', 'avg', 'count'];
const DEFAULT_TEXT_CYCLE: MiTableAggregateOp[] = ['count'];

export function getAggregateCycle(col: MiTableColumn): MiTableAggregateOp[] {
  if (Array.isArray(col.aggregateOps) && col.aggregateOps.length > 0) {
    return col.aggregateOps;
  }
  if (col.type === 'number' || col.type === 'currency' || col.type === 'progress' || col.type === 'segmented') {
    return DEFAULT_NUMERIC_CYCLE;
  }
  return DEFAULT_TEXT_CYCLE;
}

export function formatAggregateValue(col: MiTableColumn, op: MiTableAggregateOp, val: number): string {
  if (op === 'count') return `${val}`;
  if (col.type === 'currency') {
    try {
      return new Intl.NumberFormat(col.locale ?? 'en-US', {
        style: 'currency',
        currency: col.currency ?? 'USD',
        maximumFractionDigits: Number.isInteger(val) ? 0 : 2,
      }).format(val);
    } catch {
      return `${col.currency ?? 'USD'} ${Math.round(val)}`;
    }
  }
  const rounded = Number.isInteger(val) ? String(val) : val.toFixed(1);
  if (col.type === 'progress' || col.type === 'segmented') return `${Math.round(val)}%`;
  return `${rounded}${col.suffix ?? ''}`;
}

export function isValidNumericInput(raw: unknown): boolean {
  if (raw === null || raw === undefined || typeof raw === 'boolean') return false;
  if (typeof raw === 'string' && raw.trim() === '') return false;
  return Number.isFinite(Number(raw));
}

export function computeColumnAggregate(
  rows: FlattenedTableRow[],
  col: MiTableColumn,
  op: MiTableAggregateOp,
  serverOverride?: string | number
): { label: string; value: string } | null {
  const opLabel =
    op === 'sum'
      ? 'Sum'
      : op === 'avg'
        ? 'Avg'
        : op === 'min'
          ? 'Min'
          : op === 'max'
            ? 'Max'
            : op === 'count'
              ? 'Count'
              : '';

  if (serverOverride !== undefined) {
    return {
      label: opLabel,
      value:
        typeof serverOverride === 'number'
          ? formatAggregateValue(col, op === 'none' ? 'sum' : op, serverOverride)
          : String(serverOverride),
    };
  }

  if (op === 'none') return null;

  if (op === 'count') {
    return { label: 'Count', value: String(rows.length) };
  }

  const nums = rows
    .map((r) => r.row[col.key])
    .filter((raw) => isValidNumericInput(raw))
    .map((raw) => Number(raw));

  if (nums.length === 0) return { label: opLabel, value: '—' };

  let result = 0;
  if (op === 'sum') result = nums.reduce((acc, n) => acc + n, 0);
  else if (op === 'avg') result = nums.reduce((acc, n) => acc + n, 0) / nums.length;
  else if (op === 'min') result = Math.min(...nums);
  else if (op === 'max') result = Math.max(...nums);

  return {
    label: opLabel,
    value: formatAggregateValue(col, op, result),
  };
}
