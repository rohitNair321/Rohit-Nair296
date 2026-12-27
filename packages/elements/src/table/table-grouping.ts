import type { FlattenedTableRow, MiTableBadgeTone, MiTableColumn, MiTableGroupMeta } from './table-types.js';
import { formatCellPlainText } from './table-cells.js';

export interface MiTableGroupBucket {
  groupKey: string;
  label: string;
  tone: MiTableBadgeTone;
  description?: string;
  items: FlattenedTableRow[];
}

function extractGroupKey(raw: unknown, col?: MiTableColumn): string {
  if (raw === undefined || raw === null || raw === '') return 'Ungrouped';
  if (col) {
    const formatted = formatCellPlainText(col, raw).trim();
    return formatted || 'Ungrouped';
  }
  if (typeof raw === 'object') {
    const obj = raw as Record<string, unknown>;
    if (typeof obj.name === 'string' && obj.name.trim()) return obj.name.trim();
    if (typeof obj.label === 'string' && obj.label.trim()) return obj.label.trim();
  }
  return String(raw).trim() || 'Ungrouped';
}

export function buildTableGroups(
  rows: FlattenedTableRow[],
  groupBy: string,
  meta?: Record<string, MiTableGroupMeta>,
  groupColumn?: MiTableColumn
): MiTableGroupBucket[] {
  const buckets = new Map<string, FlattenedTableRow[]>();

  for (const item of rows) {
    const groupKey = extractGroupKey(item.row[groupBy], groupColumn);
    const list = buckets.get(groupKey);
    if (list) list.push(item);
    else buckets.set(groupKey, [item]);
  }

  const result: MiTableGroupBucket[] = [];
  for (const [groupKey, items] of buckets.entries()) {
    const info = meta?.[groupKey] ?? meta?.[groupKey.toLowerCase()];
    const lower = groupKey.toLowerCase();
    const defaultTone: MiTableBadgeTone =
      lower === 'done' || lower === 'won' || lower === 'completed'
        ? 'success'
        : lower === 'in progress' || lower === 'active' || lower === 'negotiation'
          ? 'primary'
          : lower === 'in review' || lower === 'proposal' || lower === 'todo'
            ? 'warning'
            : lower === 'blocked' || lower === 'urgent'
              ? 'danger'
              : 'neutral';

    result.push({
      groupKey,
      label: info?.label ?? groupKey,
      tone: info?.tone ?? defaultTone,
      description: info?.description,
      items,
    });
  }

  return result;
}
