import { LitElement, css, html, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { autoUpdateFloating } from '../internal/floating.js';
import { pushOverlay } from '../internal/overlay-stack.js';
import { defaultTrueBooleanConverter } from '../internal/converters.js';
import { computeColumnAggregate, getAggregateCycle } from './table-aggregations.js';
import { formatCellPlainText, renderTableCell } from './table-cells.js';
import { buildTableGroups } from './table-grouping.js';
import type {
  FlattenedTableRow,
  MiTableAggregateOp,
  MiTableColumn,
  MiTableGroupMeta,
  MiTableQueryDetail,
  MiTableRowAction,
  MiTableRowActionDetail,
  MiTableRowClickDetail,
  MiTableSelectionDetail,
} from './table-types.js';

export * from './table-types.js';

const PRIORITY_RANK: Record<string, number> = { urgent: 4, high: 3, medium: 2, low: 1 };

/**
 * `<mi-table>` — Zero-override Enterprise Data Grid v2 supporting:
 * - Instant client-side OR API-driven `mode="server"` search/sort/pagination
 * - Frozen sticky header (`stickyHeader` + `maxHeight`) & pinned Left/Right columns (`col.pin`)
 * - CRM & Issue cells: `avatar`, `avatars` stack, `currency`, `segmented` (5-bar meter), `priority`, `sparkline`, `badge`, `progress`, `code`
 * - Collapsible Grouped Table sections (`groupBy` + `groupMeta`)
 * - Clickable Footer Aggregations (`showSummary`, `col.aggregate: 'sum' | 'avg' | 'min' | 'max' | 'count'`, `summaryValues` server override)
 * - Viewport-aware fixed floating Row Actions menu (`rowActions` + `mi-row-action`)
 * - Expandable Hierarchy / Tree rows (`childrenKey`), Dynamic Column Toggle & Object-safe RFC-4180 CSV Export
 * - CSS Container Query mobile card collapse (`responsive="stack"`)
 */
export class MiTableElement extends LitElement {
  static override styles = css`
    :host {
      display: block;
      width: 100%;
      min-width: 0;
      max-width: 100%;
      box-sizing: border-box;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0f172a);
    }

    .mi-table-shell {
      position: relative;
      container-type: inline-size;
      width: 100%;
      min-width: 0;
      max-width: 100%;
      box-sizing: border-box;
      border: 1px solid var(--mi-border, #e2e8f0);
      border-radius: var(--mi-radius-lg, 14px);
      background: var(--mi-surface, #ffffff);
      overflow: hidden;
      box-shadow: var(--mi-shadow-sm, 0 1px 2px rgba(15, 23, 42, 0.05));
    }

    .mi-toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
      padding: 12px 16px;
      border-bottom: 1px solid var(--mi-border, #e2e8f0);
      background: color-mix(in srgb, var(--mi-surface, #ffffff) 88%, var(--mi-primary, #7c3aed) 4%);
    }

    .mi-search-wrap {
      position: relative;
      flex: 1 1 220px;
      max-width: 340px;
    }

    .mi-search-icon {
      position: absolute;
      left: 11px;
      top: 50%;
      transform: translateY(-50%);
      color: var(--mi-text-muted, #475569);
      pointer-events: none;
      display: inline-flex;
    }

    .mi-search-input {
      width: 100%;
      box-sizing: border-box;
      height: 36px;
      padding: 0 32px 0 34px;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid var(--mi-border, #e2e8f0);
      background: var(--mi-background, #ffffff);
      color: var(--mi-text, #0f172a);
      font-family: inherit;
      font-size: 0.85rem;
      outline: none;
      transition: border-color 150ms ease, box-shadow 150ms ease;
    }

    .mi-search-input:focus {
      border-color: var(--mi-primary, #7c3aed);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--mi-primary, #7c3aed) 18%, transparent);
    }

    .mi-search-clear {
      position: absolute;
      right: 8px;
      top: 50%;
      transform: translateY(-50%);
      border: none;
      background: transparent;
      color: var(--mi-text-muted, #475569);
      cursor: pointer;
      font-size: 0.9rem;
      line-height: 1;
      padding: 4px;
      border-radius: 4px;
    }

    .mi-toolbar-right {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
      font-size: 0.8rem;
      color: var(--mi-text-muted, #475569);
    }

    .mi-tool-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      height: 32px;
      padding: 0 11px;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid var(--mi-border, #e2e8f0);
      background: var(--mi-background, #ffffff);
      color: var(--mi-text, #0f172a);
      font-family: inherit;
      font-size: 0.78rem;
      font-weight: 600;
      cursor: pointer;
      transition: border-color 140ms ease, color 140ms ease;
    }

    .mi-tool-btn:hover {
      border-color: var(--mi-primary, #7c3aed);
      color: var(--mi-primary-text, var(--mi-primary, #6d28d9));
    }

    .mi-col-picker-wrap { position: relative; }

    .mi-col-popover {
      position: absolute;
      right: 0;
      top: calc(100% + 6px);
      z-index: var(--mi-z-dropdown, 1100);
      min-width: 190px;
      max-width: calc(100vw - 24px);
      padding: 8px;
      border-radius: var(--mi-radius-md, 10px);
      border: 1px solid var(--mi-border, #e2e8f0);
      background: var(--mi-background, #ffffff);
      box-shadow: var(--mi-shadow-lg, 0 12px 32px rgba(15, 23, 42, 0.2));
      display: grid;
      gap: 4px;
    }

    .mi-col-opt {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 8px;
      border-radius: 6px;
      font-size: 0.8rem;
      color: var(--mi-text, #0f172a);
      cursor: pointer;
    }

    .mi-col-opt:hover { background: var(--mi-surface-alt, #f1f5f9); }

    .mi-selected-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: 999px;
      font-weight: 600;
      font-size: 0.75rem;
      background: color-mix(in srgb, var(--mi-primary, #7c3aed) 14%, transparent);
      color: var(--mi-primary-text, var(--mi-primary, #7c3aed));
    }

    .mi-table-scroll {
      position: relative;
      width: 100%;
      overflow-x: auto;
      overscroll-behavior-x: contain;
      -webkit-overflow-scrolling: touch;
      overflow-y: auto;
    }

    table {
      width: 100%;
      border-collapse: separate;
      border-spacing: 0;
      font-size: 0.875rem;
      text-align: left;
    }

    thead th {
      background: var(--mi-surface-alt, #f1f5f9);
      border-bottom: 1px solid var(--mi-border, #e2e8f0);
    }

    .mi-sticky-header thead th {
      position: sticky;
      top: 0;
      z-index: 4;
      box-shadow: 0 1px 0 var(--mi-border, #e2e8f0);
    }

    th {
      padding: 11px 14px;
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--mi-text-muted, #475569);
      white-space: nowrap;
      user-select: none;
    }

    :host([compact]) th { padding: 8px 12px; }

    th.sortable { cursor: pointer; transition: color 150ms ease; }
    th.sortable:hover { color: var(--mi-text, #0f172a); }

    th.mi-pin-left,
    td.mi-pin-left {
      position: sticky;
      left: 0;
      z-index: 3;
      background: var(--mi-surface, #ffffff);
      box-shadow: 6px 0 10px -6px rgba(15, 23, 42, 0.22);
    }

    th.mi-pin-right,
    td.mi-pin-right {
      position: sticky;
      right: 0;
      z-index: 3;
      background: var(--mi-surface, #ffffff);
      box-shadow: -6px 0 10px -6px rgba(15, 23, 42, 0.22);
    }

    thead th.mi-pin-left,
    thead th.mi-pin-right {
      z-index: 6;
      background: var(--mi-surface-alt, #f1f5f9);
    }

    .mi-th-btn {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      border: none;
      background: transparent;
      padding: 0;
      font: inherit;
      color: inherit;
      text-transform: inherit;
      letter-spacing: inherit;
      cursor: pointer;
    }

    .mi-sort-icon {
      display: inline-flex;
      flex-direction: column;
      font-size: 9px;
      line-height: 7px;
      opacity: 0.45;
    }

    .mi-sort-icon.active {
      opacity: 1;
      color: var(--mi-primary-text, var(--mi-primary, #7c3aed));
    }

    tbody tr td {
      border-bottom: 1px solid color-mix(in srgb, var(--mi-border, #e2e8f0) 75%, transparent);
    }

    tbody tr:last-child td { border-bottom: none; }

    :host([striped]) tbody tr:not(.mi-group-row):nth-child(even) td {
      background: color-mix(in srgb, var(--mi-surface-alt, #f1f5f9) 42%, var(--mi-surface, #ffffff));
    }

    tbody tr.clickable { cursor: pointer; }

    tbody tr:not(.mi-group-row):hover td {
      background: color-mix(in srgb, var(--mi-primary, #7c3aed) 7%, var(--mi-surface, #ffffff));
    }

    tbody tr.selected td {
      background: color-mix(in srgb, var(--mi-primary, #7c3aed) 12%, var(--mi-surface, #ffffff));
    }

    td {
      padding: 12px 14px;
      color: var(--mi-text, #0f172a);
      vertical-align: middle;
      transition: background-color 140ms ease;
    }

    :host([compact]) td { padding: 8px 12px; }

    .align-center { text-align: center; }
    .align-right { text-align: right; }

    .mi-check-cell { width: 40px; text-align: center; }
    .mi-actions-cell { width: 48px; text-align: right; }

    .mi-sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    @media (pointer: coarse) {
      .mi-row-act-btn {
        width: 44px;
        height: 44px;
      }
    }

    input[type='checkbox'] {
      width: 16px;
      height: 16px;
      accent-color: var(--mi-primary, #7c3aed);
      cursor: pointer;
      vertical-align: middle;
    }

    /* Group Header Row (Grouped Table Mode) */
    .mi-group-row td {
      padding: 0;
      background: var(--mi-surface-alt, #f1f5f9);
      border-bottom: 1px solid var(--mi-border, #e2e8f0);
    }

    .mi-group-btn {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 9px 14px;
      border: none;
      background: transparent;
      color: var(--mi-text, #0f172a);
      font-family: inherit;
      font-size: 0.82rem;
      font-weight: 700;
      text-align: left;
      cursor: pointer;
    }

    .mi-group-btn:focus-visible,
    .mi-row-act-btn:focus-visible,
    .mi-agg-btn:focus-visible,
    .mi-action-item:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #a78bfa);
      outline-offset: -2px;
    }

    .mi-group-chev {
      display: inline-flex;
      transition: transform 140ms ease;
      color: var(--mi-text-muted, #475569);
    }

    .mi-group-chev.is-open { transform: rotate(90deg); }

    .mi-group-dot {
      width: 8px;
      height: 8px;
      border-radius: 999px;
      flex-shrink: 0;
    }

    .mi-group-dot--primary { background: var(--mi-primary, #7c3aed); }
    .mi-group-dot--success { background: var(--mi-success, #16a34a); }
    .mi-group-dot--warning { background: var(--mi-warning, #d97706); }
    .mi-group-dot--danger { background: var(--mi-danger, #dc2626); }
    .mi-group-dot--info { background: var(--mi-info, #0284c7); }
    .mi-group-dot--neutral { background: var(--mi-text-muted, #64748b); }

    .mi-group-count {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.72rem;
      font-weight: 600;
      padding: 1px 7px;
      border-radius: 999px;
      background: var(--mi-background, #ffffff);
      border: 1px solid var(--mi-border, #e2e8f0);
      color: var(--mi-text-muted, #475569);
    }

    .mi-group-desc {
      font-weight: 400;
      font-size: 0.76rem;
      color: var(--mi-text-muted, #475569);
    }

    /* Footer Summary / Aggregations Row */
    tfoot td {
      padding: 9px 14px;
      background: var(--mi-surface-alt, #f1f5f9);
      border-top: 1px solid var(--mi-border, #e2e8f0);
      font-size: 0.8rem;
      color: var(--mi-text, #0f172a);
    }

    .mi-agg-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 3px 8px;
      border-radius: 6px;
      border: 1px solid transparent;
      background: transparent;
      color: inherit;
      font-family: inherit;
      font-size: 0.78rem;
      cursor: pointer;
      transition: background-color 120ms ease, border-color 120ms ease;
    }

    .mi-agg-btn:hover {
      background: var(--mi-background, #ffffff);
      border-color: var(--mi-border, #e2e8f0);
    }

    .mi-agg-op {
      font-size: 0.68rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--mi-text-muted, #475569);
    }

    .mi-agg-val {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-weight: 700;
      font-variant-numeric: tabular-nums;
    }

    /* Row Actions Floating Menu */
    .mi-row-act-btn {
      width: 30px;
      height: 30px;
      border-radius: 7px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--mi-text-muted, #475569);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      padding: 0;
    }

    .mi-row-act-btn:hover {
      background: var(--mi-surface-alt, #f1f5f9);
      border-color: var(--mi-border, #e2e8f0);
      color: var(--mi-text, #0f172a);
    }

    .mi-action-menu {
      position: fixed;
      top: 0;
      left: 0;
      z-index: var(--mi-z-popover, 1300);
      min-width: 170px;
      padding: 6px;
      border-radius: var(--mi-radius-md, 10px);
      border: 1px solid var(--mi-border, #e2e8f0);
      background: var(--mi-background, #ffffff);
      box-shadow: var(--mi-shadow-lg, 0 16px 38px rgba(15, 23, 42, 0.2));
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .mi-action-item {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 8px 10px;
      border: none;
      border-radius: 7px;
      background: transparent;
      color: var(--mi-text, #0f172a);
      font-family: inherit;
      font-size: 0.82rem;
      font-weight: 500;
      text-align: left;
      cursor: pointer;
    }

    .mi-action-item:hover:not(:disabled) {
      background: var(--mi-surface-alt, #f1f5f9);
    }

    .mi-action-item--danger {
      color: var(--mi-danger-text, #b91c1c);
    }

    .mi-action-item:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    .mi-action-kbd {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.7rem;
      color: var(--mi-text-muted, #475569);
    }

    /* Rich CRM & Issue Cell Styles */
    .mi-avatar-cell {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }

    .mi-mini-avatar {
      width: 28px;
      height: 28px;
      border-radius: 999px;
      background: var(--mi-primary-soft, #ede9fe);
      color: var(--mi-primary-text, #6d28d9);
      font-size: 0.7rem;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      flex-shrink: 0;
    }

    .mi-mini-avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .mi-avatar-meta {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }

    .mi-avatar-name {
      font-weight: 600;
      font-size: 0.85rem;
      color: var(--mi-text, #0f172a);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .mi-avatar-sub {
      font-size: 0.74rem;
      color: var(--mi-text-muted, #475569);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .mi-avatar-stack {
      display: inline-flex;
      align-items: center;
    }

    .mi-mini-avatar--stacked {
      width: 26px;
      height: 26px;
      margin-left: -7px;
      border: 2px solid var(--mi-surface, #ffffff);
      box-sizing: border-box;
    }

    .mi-mini-avatar--stacked:first-child { margin-left: 0; }

    .mi-mini-avatar--more {
      width: 26px;
      height: 26px;
      margin-left: -7px;
      border: 2px solid var(--mi-surface, #ffffff);
      background: var(--mi-surface-alt, #e2e8f0);
      color: var(--mi-text-secondary, #334155);
      font-size: 0.66rem;
    }

    .mi-currency-cell {
      font-weight: 600;
    }

    .mi-seg-wrap {
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }

    .mi-seg-bars {
      display: inline-flex;
      align-items: center;
      gap: 3px;
    }

    .mi-seg-bar {
      width: 8px;
      height: 14px;
      border-radius: 3px;
      background: var(--mi-border, #e2e8f0);
    }

    .mi-seg-bar--high { background: var(--mi-success, #16a34a); }
    .mi-seg-bar--mid { background: var(--mi-warning, #d97706); }
    .mi-seg-bar--low { background: var(--mi-danger, #dc2626); }

    .mi-priority {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 0.8rem;
      font-weight: 600;
      white-space: nowrap;
    }

    .mi-priority--urgent { color: var(--mi-danger-text, #b91c1c); }
    .mi-priority--high { color: var(--mi-warning-text, #b45309); }
    .mi-priority--medium { color: var(--mi-primary-text, #6d28d9); }
    .mi-priority--low { color: var(--mi-text-muted, #475569); }

    .mi-prio-bars {
      display: inline-flex;
      align-items: flex-end;
      gap: 2px;
      height: 13px;
    }

    .mi-prio-bar {
      width: 3px;
      border-radius: 1px;
      background: var(--mi-border, #cbd5e1);
    }

    .mi-prio-bar--1 { height: 4px; }
    .mi-prio-bar--2 { height: 7px; }
    .mi-prio-bar--3 { height: 10px; }
    .mi-prio-bar--4 { height: 13px; }
    .mi-prio-bar.is-on { background: currentColor; }

    /* Tree / Hierarchy Cell */
    .mi-tree-cell {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    .mi-tree-toggle {
      width: 22px;
      height: 22px;
      border: 1px solid var(--mi-border, #e2e8f0);
      border-radius: 6px;
      background: var(--mi-background, #ffffff);
      color: var(--mi-text-secondary, #334155);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      padding: 0;
      flex-shrink: 0;
      transition: transform 150ms ease, border-color 150ms ease;
    }

    .mi-tree-toggle:hover {
      border-color: var(--mi-primary, #7c3aed);
      color: var(--mi-primary-text, var(--mi-primary, #6d28d9));
    }

    .mi-tree-toggle.is-open svg { transform: rotate(90deg); }
    .mi-tree-spacer { display: inline-block; width: 22px; flex-shrink: 0; }

    .mi-tree-count {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.68rem;
      padding: 1px 6px;
      border-radius: 999px;
      background: var(--mi-surface-alt, #f1f5f9);
      color: var(--mi-text-muted, #475569);
    }

    /* Inline SVG Sparkline */
    .mi-spark-wrap { display: inline-flex; align-items: center; gap: 8px; }
    .mi-spark-svg { display: block; overflow: visible; }
    .mi-spark-delta {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.72rem;
      font-weight: 600;
      white-space: nowrap;
    }
    .mi-spark-delta--up { color: var(--mi-success-text, #15803d); }
    .mi-spark-delta--down { color: var(--mi-danger-text, #b91c1c); }

    .mi-code-cell {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.78rem;
      padding: 2px 7px;
      border-radius: 6px;
      background: color-mix(in srgb, var(--mi-primary, #7c3aed) 10%, transparent);
      color: var(--mi-primary-text, var(--mi-primary, #7c3aed));
      white-space: nowrap;
    }

    .mi-num-cell {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-variant-numeric: tabular-nums;
      font-size: 0.82rem;
    }

    .mi-pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 2px 9px;
      border-radius: 999px;
      font-size: 0.74rem;
      font-weight: 600;
      text-transform: capitalize;
      white-space: nowrap;
    }

    .mi-pill--primary { background: var(--mi-primary-soft, #ede9fe); color: var(--mi-primary-text, var(--mi-primary, #6d28d9)); }
    .mi-pill--success { background: var(--mi-success-bg, #dcfce7); color: var(--mi-success-text, #15803d); }
    .mi-pill--warning { background: var(--mi-warning-bg, #fef3c7); color: var(--mi-warning-text, #b45309); }
    .mi-pill--danger { background: var(--mi-danger-bg, #fee2e2); color: var(--mi-danger-text, #b91c1c); }
    .mi-pill--info { background: var(--mi-info-bg, #e0f2fe); color: var(--mi-info-text, #075985); }
    .mi-pill--neutral { background: color-mix(in srgb, var(--mi-text-muted, #475569) 14%, transparent); color: var(--mi-text-secondary, #334155); }

    .mi-progress-wrap { display: inline-flex; align-items: center; gap: 8px; min-width: 110px; }
    .mi-progress-track {
      flex: 1;
      height: 6px;
      border-radius: 999px;
      background: color-mix(in srgb, var(--mi-border, #e2e8f0) 85%, transparent);
      overflow: hidden;
    }
    .mi-progress-bar {
      height: 100%;
      border-radius: 999px;
      background: linear-gradient(90deg, var(--mi-primary, #7c3aed), var(--mi-accent, #0ea5e9));
    }

    .mi-skeleton-line {
      height: 12px;
      border-radius: 6px;
      background: linear-gradient(
        90deg,
        color-mix(in srgb, var(--mi-border, #e2e8f0) 60%, transparent) 25%,
        color-mix(in srgb, var(--mi-border, #e2e8f0) 95%, transparent) 50%,
        color-mix(in srgb, var(--mi-border, #e2e8f0) 60%, transparent) 75%
      );
      background-size: 200% 100%;
      animation: mi-shimmer 1.4s infinite linear;
    }

    @keyframes mi-shimmer {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }

    .mi-empty {
      text-align: center;
      padding: 36px 16px;
      color: var(--mi-text-muted, #475569);
      font-size: 0.9rem;
    }

    .mi-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
      padding: 11px 16px;
      border-top: 1px solid var(--mi-border, #e2e8f0);
      font-size: 0.8rem;
      color: var(--mi-text-muted, #475569);
    }

    .mi-pager { display: inline-flex; align-items: center; gap: 6px; }

    .mi-page-btn {
      min-width: 30px;
      height: 30px;
      padding: 0 9px;
      border-radius: var(--mi-radius-sm, 6px);
      border: 1px solid var(--mi-border, #e2e8f0);
      background: var(--mi-background, #ffffff);
      color: var(--mi-text, #0f172a);
      font-family: inherit;
      font-size: 0.78rem;
      font-weight: 500;
      cursor: pointer;
    }

    .mi-page-btn:hover:not(:disabled) {
      border-color: var(--mi-primary, #7c3aed);
      color: var(--mi-primary-text, var(--mi-primary, #7c3aed));
    }

    .mi-page-btn.active {
      background: var(--mi-primary, #7c3aed);
      border-color: var(--mi-primary, #7c3aed);
      color: var(--mi-primary-fg, #ffffff);
    }

    .mi-page-btn:disabled { opacity: 0.45; cursor: not-allowed; }

    @container (max-width: 560px) {
      :host([responsive='stack']) thead { display: none; }
      :host([responsive='stack']) table,
      :host([responsive='stack']) tbody,
      :host([responsive='stack']) tfoot,
      :host([responsive='stack']) tr,
      :host([responsive='stack']) td {
        display: block;
        width: 100%;
        box-sizing: border-box;
      }
      :host([responsive='stack']) tbody tr:not(.mi-group-row) {
        padding: 10px 14px;
        border-bottom: 1px solid var(--mi-border, #e2e8f0);
      }
      :host([responsive='stack']) tr:not(.mi-group-row) td {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 5px 0;
        text-align: right;
        border-bottom: none;
        position: static;
        box-shadow: none;
      }
      :host([responsive='stack']) tr:not(.mi-group-row) td::before {
        content: attr(data-label);
        font-size: 0.72rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--mi-text-muted, #475569);
        text-align: left;
      }
      :host([responsive='stack']) tr.mi-group-row td::before { display: none; }
      :host([responsive='stack']) tfoot tr {
        padding: 10px 14px;
        background: var(--mi-surface-alt, #f1f5f9);
        border-top: 1px solid var(--mi-border, #e2e8f0);
      }
      :host([responsive='stack']) tfoot td {
        border-top: none;
        padding: 4px 0;
      }
      :host([responsive='stack']) tfoot td.mi-agg-empty,
      :host([responsive='stack']) tfoot td.mi-check-cell,
      :host([responsive='stack']) tfoot td.mi-actions-cell {
        display: none;
      }
      :host([responsive='stack']) td.mi-check-cell,
      :host([responsive='stack']) td.mi-actions-cell { width: 100%; }
    }

    @media (pointer: coarse) {
      .mi-search-input {
        min-height: 44px;
        font-size: 16px;
      }

      .mi-tool-btn {
        min-height: 44px;
      }

      .mi-page-btn {
        min-width: 44px;
        min-height: 44px;
      }
    }
  `;

  @property({ attribute: false }) columns: MiTableColumn[] = [];
  @property({ attribute: false }) rows: Record<string, unknown>[] = [];
  @property({ type: String }) rowKey = 'id';
  @property({ type: String }) mode: 'client' | 'server' = 'client';
  @property({ converter: defaultTrueBooleanConverter }) searchable = true;
  @property({ type: String }) searchPlaceholder = 'Search records...';
  @property({ type: String }) search = '';
  @property({ type: String }) sortBy = '';
  @property({ type: String }) sortDir: 'asc' | 'desc' = 'asc';
  @property({ converter: defaultTrueBooleanConverter }) paginated = true;
  @property({ type: Number }) page = 1;
  @property({ type: Number }) pageSize = 6;
  @property({ type: Number }) total = 0;
  @property({ type: Boolean }) selectable = false;
  @property({ attribute: false }) selectedKeys: string[] = [];
  @property({ type: Boolean, reflect: true }) striped = false;
  @property({ type: Boolean, reflect: true }) compact = false;
  @property({ type: Boolean }) loading = false;
  @property({ type: String }) emptyText = 'No matching records found.';
  @property({ type: String, reflect: true }) responsive: 'stack' | 'scroll' = 'stack';

  /* Phase 2E Enterprise Grid Props */
  @property({ type: Boolean, attribute: 'sticky-header' }) stickyHeader = false;
  @property({ type: String, attribute: 'max-height' }) maxHeight = '';
  @property({ type: String, attribute: 'children-key' }) childrenKey = '';
  @property({ type: Boolean, attribute: 'default-expand-all' }) defaultExpandAll = false;
  @property({ type: Boolean, attribute: 'column-toggle' }) columnToggle = false;
  @property({ type: Boolean }) exportable = false;
  @property({ type: String, attribute: 'export-filename' }) exportFilename = 'mimas-table-export.csv';

  /* Phase M3 CRM & Grouped Table Props */
  @property({ type: String, attribute: 'group-by' }) groupBy = '';
  @property({ attribute: false }) groupMeta?: Record<string, MiTableGroupMeta>;
  @property({ type: Boolean, attribute: 'show-summary' }) showSummary = false;
  @property({ attribute: false }) summaryValues?: Record<string, string | number>;
  @property({ attribute: false }) rowActions: MiTableRowAction[] = [];

  @state() private internalSearch = '';
  @state() private hiddenColumnKeys: string[] = [];
  @state() private columnMenuOpen = false;
  @state() private expandedKeys: string[] = [];
  @state() private collapsedGroups: string[] = [];
  @state() private activeAggOps: Record<string, MiTableAggregateOp> = {};
  @state() private openActionRow: { key: string; row: Record<string, unknown>; index: number } | null = null;

  private expandedInitialized = false;
  private searchTimer: number | null = null;
  private cleanupActionFloating?: () => void;
  private releaseActionOverlay?: () => void;
  private actionTriggerBtn: HTMLElement | null = null;

  private readonly onOutsidePointerDown = (event: PointerEvent): void => {
    if (!this.openActionRow) return;
    if (!event.composedPath().includes(this)) {
      this.closeRowMenu();
    } else {
      const menu = this.shadowRoot?.querySelector<HTMLElement>('.mi-action-menu');
      const path = event.composedPath();
      const clickedTrigger = this.actionTriggerBtn ? path.includes(this.actionTriggerBtn) : false;
      const clickedMenu = menu ? path.includes(menu) : false;
      if (!clickedMenu && !clickedTrigger) {
        this.closeRowMenu();
      }
    }
  };

  override connectedCallback(): void {
    super.connectedCallback();
    if (typeof document !== 'undefined') {
      document.addEventListener('pointerdown', this.onOutsidePointerDown, true);
    }
  }

  override willUpdate(changed: Map<PropertyKey, unknown>): void {
    if ((changed.has('rows') || changed.has('groupBy')) && this.openActionRow) {
      this.closeRowMenu();
    }
    if (changed.has('search') && this.search !== this.internalSearch) {
      this.internalSearch = this.search;
    }
    if (changed.has('columns')) {
      const initialHidden = (this.columns ?? []).filter((c) => c.hidden).map((c) => c.key);
      if (initialHidden.length > 0 && this.hiddenColumnKeys.length === 0) {
        this.hiddenColumnKeys = initialHidden;
      }
    }
    if ((changed.has('rows') || changed.has('defaultExpandAll')) && this.defaultExpandAll && this.childrenKey && !this.expandedInitialized) {
      this.expandedInitialized = true;
      const keys: string[] = [];
      const walk = (list: Record<string, unknown>[], prefix: string) => {
        list.forEach((r, idx) => {
          const k = this.getRowId(r, idx, prefix);
          const kids = r[this.childrenKey];
          if (Array.isArray(kids) && kids.length > 0) {
            keys.push(k);
            walk(kids as Record<string, unknown>[], `${k}-`);
          }
        });
      };
      walk(this.rows ?? [], '');
      this.expandedKeys = keys;
    }
  }

  override disconnectedCallback(): void {
    if (typeof document !== 'undefined') {
      document.removeEventListener('pointerdown', this.onOutsidePointerDown, true);
    }
    this.cleanupActionFloating?.();
    this.cleanupActionFloating = undefined;
    this.releaseActionOverlay?.();
    this.releaseActionOverlay = undefined;
    if (this.searchTimer !== null) {
      window.clearTimeout(this.searchTimer);
      this.searchTimer = null;
    }
    super.disconnectedCallback();
  }

  private get visibleColumns(): MiTableColumn[] {
    const hidden = new Set(this.hiddenColumnKeys);
    const list = (this.columns ?? []).filter((c) => !hidden.has(c.key));
    return list.length > 0 ? list : (this.columns ?? []).slice(0, 1);
  }

  private get hasRowActions(): boolean {
    return Array.isArray(this.rowActions) && this.rowActions.length > 0;
  }

  private get hasSummaryRow(): boolean {
    if (this.showSummary) return true;
    return this.visibleColumns.some((c) => c.aggregate && c.aggregate !== 'none');
  }

  private getRowId(row: Record<string, unknown>, index: number, prefix = ''): string {
    const val = row[this.rowKey];
    return val !== undefined && val !== null ? String(val) : `${prefix}${index}`;
  }

  private matchesSearch(row: Record<string, unknown>, q: string): boolean {
    if (!q) return true;
    return this.columns.some((col) => formatCellPlainText(col, row[col.key]).toLowerCase().includes(q));
  }

  private flattenTree(list: Record<string, unknown>[], q: string, depth = 0, prefix = ''): FlattenedTableRow[] {
    const out: FlattenedTableRow[] = [];
    const expandedSet = new Set(this.expandedKeys);

    list.forEach((row, idx) => {
      const key = this.getRowId(row, idx, prefix);
      const rawChildren = this.childrenKey ? row[this.childrenKey] : undefined;
      const children = Array.isArray(rawChildren) ? (rawChildren as Record<string, unknown>[]) : [];
      const childFlattened = children.length > 0 ? this.flattenTree(children, q, depth + 1, `${key}-`) : [];
      const selfMatches = this.matchesSearch(row, q);

      if (q && !selfMatches && childFlattened.length === 0) return;

      const isExpanded = Boolean(q && childFlattened.length > 0) || expandedSet.has(key);
      out.push({ row, key, depth, hasChildren: children.length > 0, childCount: children.length, isExpanded });
      if (children.length > 0 && isExpanded) out.push(...childFlattened);
    });

    return out;
  }

  private get processedRows(): { visible: FlattenedTableRow[]; allMatched: FlattenedTableRow[]; totalCount: number; totalPages: number } {
    const raw = this.rows ?? [];

    if (this.mode === 'server') {
      const flat = this.flattenTree(raw, '');
      const totalCount = this.total || flat.length;
      const totalPages = Math.max(1, Math.ceil(totalCount / Math.max(1, this.pageSize)));
      return { visible: flat, allMatched: flat, totalCount, totalPages };
    }

    let source = [...raw];
    if (this.sortBy) {
      const key = this.sortBy;
      const col = this.columns.find((c) => c.key === key);
      const dir = this.sortDir === 'desc' ? -1 : 1;
      source.sort((a, b) => {
        const av = a[key];
        const bv = b[key];
        if (col?.type === 'priority') {
          const ar = PRIORITY_RANK[String(av ?? '').toLowerCase()] ?? 0;
          const br = PRIORITY_RANK[String(bv ?? '').toLowerCase()] ?? 0;
          return (ar - br) * dir;
        }
        if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * dir;
        const as = col ? formatCellPlainText(col, av) : String(av ?? '');
        const bs = col ? formatCellPlainText(col, bv) : String(bv ?? '');
        return as.localeCompare(bs) * dir;
      });
    }

    const q = this.internalSearch.trim().toLowerCase();
    const allMatched = this.flattenTree(source, q);

    const totalCount = allMatched.length;
    const totalPages = Math.max(1, Math.ceil(totalCount / Math.max(1, this.pageSize)));
    const safePage = Math.min(Math.max(1, this.page), totalPages);

    if (!this.paginated || this.groupBy) {
      return { visible: allMatched, allMatched, totalCount, totalPages: 1 };
    }

    const start = (safePage - 1) * this.pageSize;
    return {
      visible: allMatched.slice(start, start + this.pageSize),
      allMatched,
      totalCount,
      totalPages,
    };
  }

  private toggleGroup(groupKey: string): void {
    const set = new Set(this.collapsedGroups);
    if (set.has(groupKey)) set.delete(groupKey);
    else set.add(groupKey);
    this.collapsedGroups = Array.from(set);
  }

  private cycleColumnAggregate(col: MiTableColumn): void {
    const cycle = getAggregateCycle(col);
    if (cycle.length <= 1) return;
    const current = this.activeAggOps[col.key] ?? col.aggregate ?? cycle[0];
    const idx = cycle.indexOf(current);
    const next = cycle[(idx + 1) % cycle.length];
    this.activeAggOps = { ...this.activeAggOps, [col.key]: next };
  }

  private openRowMenu(item: FlattenedTableRow, index: number, btn: HTMLElement, e: Event): void {
    e.stopPropagation();
    if (this.openActionRow?.key === item.key) {
      this.closeRowMenu();
      return;
    }
    this.openActionRow = { key: item.key, row: item.row, index };
    this.actionTriggerBtn = btn;
    this.releaseActionOverlay?.();
    this.releaseActionOverlay = pushOverlay(() => this.closeRowMenu(true));

    void this.updateComplete.then(() => {
      if (!this.openActionRow || !this.isConnected) return;
      const menu = this.shadowRoot?.querySelector<HTMLElement>('.mi-action-menu');
      if (menu && this.actionTriggerBtn) {
        this.cleanupActionFloating?.();
        this.cleanupActionFloating = autoUpdateFloating(this.actionTriggerBtn, menu, {
          placement: 'bottom-end',
          offset: 4,
        });
        menu.querySelector<HTMLButtonElement>('button.mi-action-item:not(:disabled)')?.focus();
      }
    });
  }

  private handleActionMenuKeyDown = (event: KeyboardEvent): void => {
    const menu = event.currentTarget as HTMLElement | null;
    if (!menu) return;
    const buttons = Array.from(menu.querySelectorAll<HTMLButtonElement>('button.mi-action-item:not(:disabled)'));
    if (buttons.length === 0) return;
    const current = this.shadowRoot?.activeElement as HTMLButtonElement | null;
    const idx = current ? buttons.indexOf(current) : -1;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      buttons[(idx + 1) % buttons.length].focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      buttons[idx <= 0 ? buttons.length - 1 : idx - 1].focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      buttons[0].focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      buttons[buttons.length - 1].focus();
    } else if (event.key === 'Tab') {
      this.closeRowMenu();
    }
  };

  private closeRowMenu(restoreFocus = false): void {
    const trigger = this.actionTriggerBtn;
    this.openActionRow = null;
    this.actionTriggerBtn = null;
    this.cleanupActionFloating?.();
    this.cleanupActionFloating = undefined;
    this.releaseActionOverlay?.();
    this.releaseActionOverlay = undefined;
    if (restoreFocus && trigger) {
      void this.updateComplete.then(() => {
        if (this.isConnected) trigger.focus?.();
      });
    }
  }

  private triggerRowAction(action: MiTableRowAction): void {
    if (action.disabled || !this.openActionRow) return;
    const { key, row, index } = this.openActionRow;
    this.closeRowMenu(true);
    this.dispatchEvent(
      new CustomEvent<MiTableRowActionDetail>('mi-row-action', {
        bubbles: true,
        composed: true,
        detail: { actionId: action.id, action, row, rowKey: key, index },
      })
    );
  }

  private toggleExpand(key: string, e: Event): void {
    e.stopPropagation();
    const set = new Set(this.expandedKeys);
    if (set.has(key)) set.delete(key);
    else set.add(key);
    this.expandedKeys = Array.from(set);
    this.dispatchEvent(
      new CustomEvent('mi-expand-change', {
        bubbles: true,
        composed: true,
        detail: { expandedKeys: this.expandedKeys },
      })
    );
  }

  private toggleColumnVisibility(key: string): void {
    const set = new Set(this.hiddenColumnKeys);
    if (set.has(key)) set.delete(key);
    else if (this.columns.length - set.size > 1) set.add(key);
    this.hiddenColumnKeys = Array.from(set);
  }

  private exportCsv(): void {
    const cols = this.visibleColumns;
    const { allMatched } = this.processedRows;
    const escape = (str: string): string => (/[",\n\r]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str);

    const header = cols.map((c) => escape(c.label)).join(',');
    const body = allMatched
      .map((item) => cols.map((c) => escape(formatCellPlainText(c, item.row[c.key]))).join(','))
      .join('\n');
    const csv = `${header}\n${body}`;

    if (typeof window !== 'undefined' && typeof Blob !== 'undefined') {
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = this.exportFilename || 'mimas-table-export.csv';
      a.click();
      URL.revokeObjectURL(url);
    }

    this.dispatchEvent(new CustomEvent('mi-export', { bubbles: true, composed: true, detail: { csv, rowCount: allMatched.length } }));
  }

  private emitQuery(): void {
    const detail: MiTableQueryDetail = {
      page: this.page,
      pageSize: this.pageSize,
      search: this.internalSearch,
      sortBy: this.sortBy,
      sortDir: this.sortDir,
    };
    this.dispatchEvent(new CustomEvent('mi-query-change', { detail, bubbles: true, composed: true }));
  }

  private handleSearchInput(e: Event): void {
    const val = (e.target as HTMLInputElement).value;
    this.internalSearch = val;
    this.search = val;
    this.page = 1;

    if (this.mode === 'server') {
      if (this.searchTimer !== null) window.clearTimeout(this.searchTimer);
      this.searchTimer = window.setTimeout(() => {
        this.searchTimer = null;
        this.emitQuery();
      }, 240);
    } else {
      this.emitQuery();
    }
  }

  private clearSearch(): void {
    this.internalSearch = '';
    this.search = '';
    this.page = 1;
    this.emitQuery();
  }

  private handleSort(col: MiTableColumn): void {
    if (!col.sortable) return;
    if (this.sortBy === col.key) {
      this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortBy = col.key;
      this.sortDir = 'asc';
    }
    this.page = 1;
    this.dispatchEvent(
      new CustomEvent('mi-sort-change', {
        detail: { sortBy: this.sortBy, sortDir: this.sortDir },
        bubbles: true,
        composed: true,
      })
    );
    this.emitQuery();
  }

  private goToPage(next: number, totalPages: number): void {
    const safe = Math.min(Math.max(1, next), totalPages);
    if (safe === this.page) return;
    this.page = safe;
    this.dispatchEvent(
      new CustomEvent('mi-page-change', {
        detail: { page: this.page, pageSize: this.pageSize },
        bubbles: true,
        composed: true,
      })
    );
    this.emitQuery();
  }

  private toggleRowSelection(key: string, visible: FlattenedTableRow[]): void {
    const set = new Set(this.selectedKeys);
    if (set.has(key)) set.delete(key);
    else set.add(key);
    this.updateSelection(Array.from(set), visible);
  }

  private toggleAllVisible(checked: boolean, visible: FlattenedTableRow[]): void {
    const set = new Set(this.selectedKeys);
    visible.forEach((item) => {
      if (checked) set.add(item.key);
      else set.delete(item.key);
    });
    this.updateSelection(Array.from(set), visible);
  }

  private updateSelection(keys: string[], visible: FlattenedTableRow[]): void {
    this.selectedKeys = keys;
    const keySet = new Set(keys);
    const selectedRows = visible.filter((v) => keySet.has(v.key)).map((v) => v.row);
    const detail: MiTableSelectionDetail = { selectedKeys: keys, selectedRows };
    this.dispatchEvent(new CustomEvent('mi-selection-change', { detail, bubbles: true, composed: true }));
  }

  private renderDataRow(item: FlattenedTableRow, idx: number, cols: MiTableColumn[], allVisible: FlattenedTableRow[]) {
    const isSelected = this.selectedKeys.includes(item.key);
    const isMenuOpen = this.openActionRow?.key === item.key;

    return html`
      <tr
        part="row"
        class="clickable ${isSelected ? 'selected' : ''}"
        @click=${() =>
          this.dispatchEvent(
            new CustomEvent<MiTableRowClickDetail>('mi-row-click', {
              detail: { row: item.row, index: idx },
              bubbles: true,
              composed: true,
            })
          )}
      >
        ${this.selectable
          ? html`
              <td class="mi-check-cell" data-label="Select" @click=${(e: Event) => e.stopPropagation()}>
                <input
                  type="checkbox"
                  .checked=${isSelected}
                  aria-label="Select row ${item.key}"
                  @change=${() => this.toggleRowSelection(item.key, allVisible)}
                />
              </td>
            `
          : nothing}
        ${cols.map((col, colIdx) => {
          const pinCls = col.pin === 'left' ? 'mi-pin-left' : col.pin === 'right' ? 'mi-pin-right' : '';
          const styleStr = [
            col.minWidth ? `min-width:${col.minWidth};` : '',
            col.width ? `width:${col.width};` : '',
          ].join('');
          const cellContent = renderTableCell(col, item.row);

          return html`
            <td
              class="${col.align ? `align-${col.align}` : ''} ${pinCls}"
              style=${styleStr}
              data-label=${col.label}
            >
              ${colIdx === 0 && this.childrenKey
                ? html`
                    <div class="mi-tree-cell" style=${`padding-left: ${item.depth * 22}px;`}>
                      ${item.hasChildren
                        ? html`
                            <button
                              type="button"
                              class=${`mi-tree-toggle ${item.isExpanded ? 'is-open' : ''}`}
                              aria-expanded=${item.isExpanded ? 'true' : 'false'}
                              aria-label=${item.isExpanded ? 'Collapse row' : 'Expand row'}
                              @click=${(e: Event) => this.toggleExpand(item.key, e)}
                            >
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">
                                <polyline points="9 18 15 12 9 6" />
                              </svg>
                            </button>
                          `
                        : html`<span class="mi-tree-spacer"></span>`}
                      <span>${cellContent}</span>
                      ${item.hasChildren ? html`<span class="mi-tree-count">${item.childCount}</span>` : nothing}
                    </div>
                  `
                : cellContent}
            </td>
          `;
        })}
        ${this.hasRowActions
          ? html`
              <td class="mi-actions-cell" data-label="Actions" @click=${(e: Event) => e.stopPropagation()}>
                <button
                  type="button"
                  class="mi-row-act-btn"
                  aria-label="Row actions for ${item.key}"
                  aria-haspopup="menu"
                  aria-expanded=${isMenuOpen ? 'true' : 'false'}
                  @click=${(e: Event) => this.openRowMenu(item, idx, e.currentTarget as HTMLElement, e)}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <circle cx="5" cy="12" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="19" cy="12" r="2" />
                  </svg>
                </button>
              </td>
            `
          : nothing}
      </tr>
    `;
  }

  override render() {
    const cols = this.visibleColumns;
    const { visible, allMatched, totalCount, totalPages } = this.processedRows;
    const safePage = Math.min(Math.max(1, this.page), totalPages);
    const startItem = totalCount === 0 ? 0 : (safePage - 1) * this.pageSize + 1;
    const endItem = Math.min(totalCount, safePage * this.pageSize);
    const allVisibleSelected = visible.length > 0 && visible.every((item) => this.selectedKeys.includes(item.key));
    const totalColSpan = cols.length + (this.selectable ? 1 : 0) + (this.hasRowActions ? 1 : 0);

    const pageNumbers: number[] = [];
    for (let p = 1; p <= totalPages; p++) {
      if (p === 1 || p === totalPages || Math.abs(p - safePage) <= 1) pageNumbers.push(p);
    }

    const showToolbar = this.searchable || this.selectable || this.columnToggle || this.exportable;
    const scrollStyle = this.maxHeight ? `max-height: ${this.maxHeight};` : '';
    const groupCol = this.groupBy ? this.columns.find((c) => c.key === this.groupBy) : undefined;
    const groups = this.groupBy ? buildTableGroups(visible, this.groupBy, this.groupMeta, groupCol) : null;
    const visibleIndexMap = new Map<FlattenedTableRow, number>();
    visible.forEach((item, i) => visibleIndexMap.set(item, i));

    return html`
      <div class="mi-table-shell" part="base">
        ${showToolbar
          ? html`
              <div class="mi-toolbar" part="toolbar">
                ${this.searchable
                  ? html`
                      <div class="mi-search-wrap">
                        <span class="mi-search-icon" aria-hidden="true">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="11" cy="11" r="8"></circle>
                            <path d="m21 21-4.3-4.3"></path>
                          </svg>
                        </span>
                        <input
                          class="mi-search-input"
                          type="text"
                          .value=${this.internalSearch}
                          placeholder=${this.searchPlaceholder}
                          aria-label=${this.searchPlaceholder}
                          @input=${this.handleSearchInput}
                        />
                        ${this.internalSearch
                          ? html`<button class="mi-search-clear" type="button" aria-label="Clear search" @click=${this.clearSearch}>×</button>`
                          : nothing}
                      </div>
                    `
                  : html`<div></div>`}

                <div class="mi-toolbar-right">
                  ${this.selectable && this.selectedKeys.length > 0
                    ? html`<span class="mi-selected-pill">${this.selectedKeys.length} selected</span>`
                    : nothing}
                  <span>${totalCount} ${totalCount === 1 ? 'record' : 'records'}</span>

                  ${this.columnToggle
                    ? html`
                        <div class="mi-col-picker-wrap">
                          <button
                            type="button"
                            class="mi-tool-btn"
                            aria-expanded=${this.columnMenuOpen ? 'true' : 'false'}
                            @click=${() => (this.columnMenuOpen = !this.columnMenuOpen)}
                          >
                            Columns (${cols.length}/${this.columns.length})
                          </button>
                          ${this.columnMenuOpen
                            ? html`
                                <div class="mi-col-popover" role="menu">
                                  ${this.columns.map(
                                    (c) => html`
                                      <label class="mi-col-opt">
                                        <input
                                          type="checkbox"
                                          .checked=${!this.hiddenColumnKeys.includes(c.key)}
                                          @change=${() => this.toggleColumnVisibility(c.key)}
                                        />
                                        <span>${c.label}</span>
                                      </label>
                                    `
                                  )}
                                </div>
                              `
                            : nothing}
                        </div>
                      `
                    : nothing}

                  ${this.exportable
                    ? html`<button type="button" class="mi-tool-btn" @click=${this.exportCsv}>Export CSV</button>`
                    : nothing}

                  <slot name="toolbar-actions"></slot>
                </div>
              </div>
            `
          : nothing}

        <div class=${`mi-table-scroll ${this.stickyHeader ? 'mi-sticky-header' : ''}`} style=${scrollStyle}>
          <table part="table">
            <thead part="thead">
              <tr>
                ${this.selectable
                  ? html`
                      <th class="mi-check-cell">
                        <input
                          type="checkbox"
                          .checked=${allVisibleSelected}
                          aria-label="Select all rows"
                          @change=${(e: Event) =>
                            this.toggleAllVisible((e.target as HTMLInputElement).checked, visible)}
                        />
                      </th>
                    `
                  : nothing}
                ${cols.map((col) => {
                  const isSorted = this.sortBy === col.key;
                  const ariaSort = !col.sortable
                    ? nothing
                    : isSorted
                      ? this.sortDir === 'asc'
                        ? 'ascending'
                        : 'descending'
                      : 'none';
                  const pinCls = col.pin === 'left' ? 'mi-pin-left' : col.pin === 'right' ? 'mi-pin-right' : '';
                  const styleStr = [
                    col.width ? `width:${col.width};` : '',
                    col.minWidth ? `min-width:${col.minWidth};` : '',
                  ].join('');

                  return html`
                    <th
                      class="${col.sortable ? 'sortable' : ''} ${col.align ? `align-${col.align}` : ''} ${pinCls}"
                      style=${styleStr}
                      aria-sort=${ariaSort}
                      @click=${() => this.handleSort(col)}
                    >
                      ${col.sortable
                        ? html`
                            <button class="mi-th-btn" type="button">
                              <span>${col.label}</span>
                              <span class="mi-sort-icon ${isSorted ? 'active' : ''}" aria-hidden="true">
                                <span>${isSorted && this.sortDir === 'desc' ? '·' : '▲'}</span>
                                <span>${isSorted && this.sortDir === 'asc' ? '·' : '▼'}</span>
                              </span>
                            </button>
                          `
                        : col.label}
                    </th>
                  `;
                })}
                ${this.hasRowActions ? html`<th class="mi-actions-cell"><span class="mi-sr-only">Actions</span></th>` : nothing}
              </tr>
            </thead>
            <tbody>
              ${this.loading
                ? Array.from({ length: Math.min(5, this.pageSize) }).map(
                    () => html`
                      <tr>
                        ${this.selectable ? html`<td class="mi-check-cell"><div class="mi-skeleton-line"></div></td>` : nothing}
                        ${cols.map((col) => html`<td data-label=${col.label}><div class="mi-skeleton-line"></div></td>`)}
                        ${this.hasRowActions ? html`<td class="mi-actions-cell"></td>` : nothing}
                      </tr>
                    `
                  )
                : visible.length === 0
                  ? html`
                      <tr>
                        <td class="mi-empty" colspan=${totalColSpan}>${this.emptyText}</td>
                      </tr>
                    `
                  : groups
                    ? groups.map((g) => {
                        const isCollapsed = this.collapsedGroups.includes(g.groupKey);
                        return html`
                          <tr class="mi-group-row">
                            <td colspan=${totalColSpan}>
                              <button
                                type="button"
                                class="mi-group-btn"
                                aria-expanded=${!isCollapsed ? 'true' : 'false'}
                                @click=${() => this.toggleGroup(g.groupKey)}
                              >
                                <span class=${`mi-group-chev ${!isCollapsed ? 'is-open' : ''}`} aria-hidden="true">
                                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
                                    <polyline points="9 18 15 12 9 6" />
                                  </svg>
                                </span>
                                <span class=${`mi-group-dot mi-group-dot--${g.tone}`} aria-hidden="true"></span>
                                <span>${g.label}</span>
                                <span class="mi-group-count">${g.items.length}</span>
                                ${g.description ? html`<span class="mi-group-desc">${g.description}</span>` : nothing}
                              </button>
                            </td>
                          </tr>
                          ${!isCollapsed
                            ? g.items.map((item) => this.renderDataRow(item, visibleIndexMap.get(item) ?? 0, cols, visible))
                            : nothing}
                        `;
                      })
                    : visible.map((item, idx) => this.renderDataRow(item, idx, cols, visible))}
            </tbody>

            ${this.hasSummaryRow && !this.loading && allMatched.length > 0
              ? html`
                  <tfoot part="tfoot">
                    <tr>
                      ${this.selectable ? html`<td class="mi-check-cell"></td>` : nothing}
                      ${cols.map((col, idx) => {
                        const op = this.activeAggOps[col.key] ?? col.aggregate ?? (idx === 0 ? 'count' : 'none');
                        const agg = computeColumnAggregate(allMatched, col, op, this.summaryValues?.[col.key]);
                        const cycle = getAggregateCycle(col);
                        const canCycle = cycle.length > 1 && this.summaryValues?.[col.key] === undefined;
                        return html`
                          <td class=${`${col.align ? `align-${col.align}` : ''} ${!agg ? 'mi-agg-empty' : ''}`.trim()} data-label=${`${col.label} Summary`}>
                            ${agg
                              ? canCycle
                                ? html`
                                    <button
                                      type="button"
                                      class="mi-agg-btn"
                                      title="Click to switch aggregation (Sum / Avg / Count)"
                                      @click=${() => this.cycleColumnAggregate(col)}
                                    >
                                      ${agg.label ? html`<span class="mi-agg-op">${agg.label}</span>` : nothing}
                                      <span class="mi-agg-val">${agg.value}</span>
                                    </button>
                                  `
                                : html`
                                    ${agg.label ? html`<span class="mi-agg-op">${agg.label}</span>` : nothing}
                                    <span class="mi-agg-val" style=${agg.label ? 'margin-left: 6px;' : ''}>${agg.value}</span>
                                  `
                              : nothing}
                          </td>
                        `;
                      })}
                      ${this.hasRowActions ? html`<td class="mi-actions-cell"></td>` : nothing}
                    </tr>
                  </tfoot>
                `
              : nothing}
          </table>
        </div>

        ${this.paginated && !this.groupBy
          ? html`
              <div class="mi-footer" part="pagination">
                <span>
                  Showing <strong>${startItem}–${endItem}</strong> of <strong>${totalCount}</strong>
                </span>
                <div class="mi-pager">
                  <button
                    class="mi-page-btn"
                    type="button"
                    ?disabled=${safePage <= 1}
                    @click=${() => this.goToPage(safePage - 1, totalPages)}
                  >
                    Prev
                  </button>
                  ${pageNumbers.map(
                    (p) => html`
                      <button
                        class="mi-page-btn ${p === safePage ? 'active' : ''}"
                        type="button"
                        aria-current=${p === safePage ? 'page' : nothing}
                        @click=${() => this.goToPage(p, totalPages)}
                      >
                        ${p}
                      </button>
                    `
                  )}
                  <button
                    class="mi-page-btn"
                    type="button"
                    ?disabled=${safePage >= totalPages}
                    @click=${() => this.goToPage(safePage + 1, totalPages)}
                  >
                    Next
                  </button>
                </div>
              </div>
            `
          : nothing}
      </div>

      ${this.openActionRow
        ? html`
            <div class="mi-action-menu" role="menu" aria-label="Row actions" @keydown=${this.handleActionMenuKeyDown}>
              ${this.rowActions.map(
                (act) => html`
                  <button
                    type="button"
                    role="menuitem"
                    class=${`mi-action-item ${act.danger ? 'mi-action-item--danger' : ''}`}
                    ?disabled=${Boolean(act.disabled)}
                    @click=${() => this.triggerRowAction(act)}
                  >
                    <span>${act.label}</span>
                    ${act.shortcut ? html`<span class="mi-action-kbd">${act.shortcut}</span>` : nothing}
                  </button>
                `
              )}
            </div>
          `
        : nothing}
    `;
  }
}

export function defineMiTable(): void {
  if (typeof customElements !== 'undefined' && !customElements.get('mi-table')) {
    customElements.define('mi-table', MiTableElement);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mi-table': MiTableElement;
  }
}
