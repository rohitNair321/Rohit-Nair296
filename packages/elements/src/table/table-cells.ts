import { html, svg, type TemplateResult } from 'lit';
import { sanitizeUrl } from '@mimas-ui/core';
import type { MiTableAvatarCell, MiTableBadgeTone, MiTableColumn, MiTablePriority } from './table-types.js';

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Object-safe text formatter used for client search filtering and RFC-4180 CSV export
 * so rich CRM cells (`avatar`, `avatars`, `currency`, `priority`) never render `[object Object]`.
 */
export function formatCellPlainText(col: MiTableColumn, raw: unknown): string {
  if (raw === undefined || raw === null) return '';

  if (col.type === 'avatar') {
    if (typeof raw === 'string') return raw;
    if (typeof raw === 'object') {
      const a = raw as Partial<MiTableAvatarCell>;
      return [a.name, a.subtitle].filter(Boolean).join(' ');
    }
  }

  if (col.type === 'avatars' && Array.isArray(raw)) {
    return raw
      .map((item) => (typeof item === 'string' ? item : (item as Partial<MiTableAvatarCell>)?.name ?? ''))
      .filter(Boolean)
      .join(', ');
  }

  if (col.type === 'currency') {
    if (typeof raw === 'boolean' || (typeof raw === 'string' && raw.trim() === '')) return '';
    const num = Number(raw);
    if (Number.isFinite(num)) {
      try {
        return new Intl.NumberFormat(col.locale ?? 'en-US', {
          style: 'currency',
          currency: col.currency ?? 'USD',
          maximumFractionDigits: Number.isInteger(num) ? 0 : 2,
        }).format(num);
      } catch {
        return `${col.currency ?? 'USD'} ${num}`;
      }
    }
    return '';
  }

  if (Array.isArray(raw)) return raw.join(';');
  if (typeof raw === 'object') {
    const obj = raw as Record<string, unknown>;
    if (typeof obj.label === 'string') return obj.label;
    if (typeof obj.name === 'string') return obj.name;
    return JSON.stringify(obj);
  }
  return String(raw);
}

function renderSparkline(col: MiTableColumn, raw: unknown): TemplateResult {
  const vals = Array.isArray(raw) ? raw.map((n) => Number(n)).filter((n) => !Number.isNaN(n)) : [];
  if (vals.length < 2) return html`<span class="mi-num-cell">—</span>`;

  const w = 88;
  const h = 26;
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const span = max - min || 1;
  const step = w / (vals.length - 1);

  const pts = vals.map((v, i) => {
    const x = Number((i * step).toFixed(1));
    const y = Number((h - 3 - ((v - min) / span) * (h - 6)).toFixed(1));
    return { x, y };
  });

  const linePoints = pts.map((p) => `${p.x},${p.y}`).join(' ');
  const areaPoints = `0,${h} ${linePoints} ${w},${h}`;
  const first = vals[0];
  const last = vals[vals.length - 1];
  const deltaPct = first !== 0 ? Math.round(((last - first) / Math.abs(first)) * 100) : 0;
  const up = last >= first;
  const strokeColor = col.sparklineAutoColor
    ? up
      ? 'var(--mi-success, #16A34A)'
      : 'var(--mi-danger, #DC2626)'
    : 'var(--mi-primary, #7C3AED)';
  const lastPt = pts[pts.length - 1];

  return html`
    <div class="mi-spark-wrap" title=${`Min: ${min} · Max: ${max} · Latest: ${last}`}>
      <svg class="mi-spark-svg" width=${w} height=${h} viewBox=${`0 0 ${w} ${h}`} aria-hidden="true">
        ${svg`
          <polygon points=${areaPoints} fill=${strokeColor} fill-opacity="0.14" />
          <polyline points=${linePoints} fill="none" stroke=${strokeColor} stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          <circle cx=${lastPt.x} cy=${lastPt.y} r="2.6" fill=${strokeColor} />
        `}
      </svg>
      <span class=${`mi-spark-delta ${up ? 'mi-spark-delta--up' : 'mi-spark-delta--down'}`}>
        ${up ? '+' : ''}${deltaPct}%
      </span>
    </div>
  `;
}

function renderAvatar(raw: unknown): TemplateResult {
  const item: MiTableAvatarCell =
    typeof raw === 'string'
      ? { name: raw }
      : typeof raw === 'object' && raw !== null
        ? {
            name: String((raw as Partial<MiTableAvatarCell>).name ?? 'Unknown'),
            subtitle: (raw as Partial<MiTableAvatarCell>).subtitle,
            src: (raw as Partial<MiTableAvatarCell>).src,
          }
        : { name: '—' };

  const safeSrc = item.src ? sanitizeUrl(item.src) : '';
  return html`
    <div class="mi-avatar-cell">
      <span class="mi-mini-avatar" aria-hidden="true">
        ${safeSrc ? html`<img src=${safeSrc} alt="" />` : initialsOf(item.name)}
      </span>
      <span class="mi-avatar-meta">
        <span class="mi-avatar-name">${item.name}</span>
        ${item.subtitle ? html`<span class="mi-avatar-sub">${item.subtitle}</span>` : null}
      </span>
    </div>
  `;
}

function renderAvatarStack(col: MiTableColumn, raw: unknown): TemplateResult {
  const list = Array.isArray(raw) ? raw : [];
  if (list.length === 0) return html`<span class="mi-num-cell">—</span>`;
  const limit = Math.max(1, col.maxAvatars ?? 3);
  const shown = list.slice(0, limit);
  const extra = list.length - shown.length;

  return html`
    <div class="mi-avatar-stack" role="group" aria-label=${formatCellPlainText(col, raw)}>
      ${shown.map((entry) => {
        const name = typeof entry === 'string' ? entry : String((entry as Partial<MiTableAvatarCell>)?.name ?? '?');
        const rawSrc = typeof entry === 'object' && entry !== null ? (entry as Partial<MiTableAvatarCell>).src : undefined;
        const safeSrc = rawSrc ? sanitizeUrl(rawSrc) : '';
        return html`
          <span class="mi-mini-avatar mi-mini-avatar--stacked" title=${name}>
            ${safeSrc ? html`<img src=${safeSrc} alt=${name} />` : initialsOf(name)}
          </span>
        `;
      })}
      ${extra > 0 ? html`<span class="mi-mini-avatar mi-mini-avatar--more">+${extra}</span>` : null}
    </div>
  `;
}

function renderSegmented(raw: unknown): TemplateResult {
  const pct = Math.max(0, Math.min(100, Number(raw) || 0));
  const filled = Math.round(pct / 20);
  const tone = pct >= 75 ? 'high' : pct >= 40 ? 'mid' : 'low';
  return html`
    <div class="mi-seg-wrap" title=${`${pct}%`}>
      <div class="mi-seg-bars" aria-hidden="true">
        ${[1, 2, 3, 4, 5].map(
          (i) => html`<span class=${`mi-seg-bar ${i <= filled ? `mi-seg-bar--${tone}` : ''}`}></span>`
        )}
      </div>
      <span class="mi-num-cell">${pct}%</span>
    </div>
  `;
}

function renderPriority(raw: unknown): TemplateResult {
  const rawKey = String(raw ?? 'low').toLowerCase();
  const key: MiTablePriority =
    rawKey === 'urgent' || rawKey === 'high' || rawKey === 'medium' ? rawKey : 'low';
  const level = key === 'urgent' ? 4 : key === 'high' ? 3 : key === 'medium' ? 2 : 1;
  const label = key === 'urgent' ? 'Urgent' : key === 'high' ? 'High' : key === 'medium' ? 'Medium' : 'Low';
  return html`
    <span class=${`mi-priority mi-priority--${key}`}>
      <span class="mi-prio-bars" aria-hidden="true">
        ${[1, 2, 3, 4].map((i) => html`<span class=${`mi-prio-bar mi-prio-bar--${i} ${i <= level ? 'is-on' : ''}`}></span>`)}
      </span>
      <span>${label}</span>
    </span>
  `;
}

export function renderTableCell(col: MiTableColumn, row: Record<string, unknown>): TemplateResult {
  const raw = row[col.key];
  if (col.type === 'sparkline') return renderSparkline(col, raw);
  if (col.type === 'avatar') return renderAvatar(raw);
  if (col.type === 'avatars') return renderAvatarStack(col, raw);
  if (col.type === 'segmented') return renderSegmented(raw);
  if (col.type === 'priority') return renderPriority(raw);

  if (col.type === 'currency') {
    const formatted = formatCellPlainText(col, raw);
    return html`<span class="mi-num-cell mi-currency-cell">${formatted || '—'}${col.suffix ?? ''}</span>`;
  }

  const text = raw === undefined || raw === null ? '—' : formatCellPlainText(col, raw) || '—';

  if (col.type === 'code') {
    return html`<span class="mi-code-cell">${text}${col.suffix ?? ''}</span>`;
  }

  if (col.type === 'number') {
    return html`<span class="mi-num-cell">${text}${col.suffix ?? ''}</span>`;
  }

  if (col.type === 'badge') {
    const lower = text.toLowerCase();
    const tone: MiTableBadgeTone =
      col.badgeMap?.[text] ??
      col.badgeMap?.[lower] ??
      (lower === 'stable' || lower === 'active' || lower === 'won' || lower === 'done'
        ? 'success'
        : lower === 'pro' || lower === 'beta' || lower === 'in progress' || lower === 'negotiation'
          ? 'primary'
          : lower === 'planned' || lower === 'warning' || lower === 'proposal' || lower === 'review'
            ? 'warning'
            : lower === 'lost' || lower === 'blocked' || lower === 'urgent'
              ? 'danger'
              : 'neutral');
    return html`<span class="mi-pill mi-pill--${tone}">${text}</span>`;
  }

  if (col.type === 'progress') {
    const pct = Math.max(0, Math.min(100, Number(raw) || 0));
    return html`
      <div class="mi-progress-wrap">
        <div class="mi-progress-track">
          <div class="mi-progress-bar" style="width: ${pct}%;"></div>
        </div>
        <span class="mi-num-cell">${pct}%</span>
      </div>
    `;
  }

  return html`${text}${col.suffix ?? ''}`;
}
