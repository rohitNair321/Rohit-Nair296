import { LitElement, css, html, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { defaultTrueBooleanConverter, sanitizeCssDimension } from '../internal/converters.js';
import { defineMiCopyButton } from '../copy-button/mi-copy-button.js';

export type MiDiffMode = 'split' | 'unified';

interface DiffOp {
  type: 'equal' | 'add' | 'remove';
  text: string;
  oldNum: number | null;
  newNum: number | null;
}

interface SplitRow {
  left: DiffOp | null;
  right: DiffOp | null;
}

function splitLines(raw: string): string[] {
  if (!raw) return [];
  return raw.replace(/\r\n/g, '\n').split('\n');
}

/**
 * Zero-dependency LCS line diff with an O(M+N) safety guard for very large inputs
 * (`m * n > 200_000`) so large pastes never stall the main thread.
 */
function computeLineDiff(beforeText: string, afterText: string): { ops: DiffOp[]; added: number; removed: number } {
  const a = splitLines(beforeText);
  const b = splitLines(afterText);
  const m = a.length;
  const n = b.length;

  if (m === 0 && n === 0) return { ops: [], added: 0, removed: 0 };

  // Fallback for huge diffs to avoid quadratic memory spikes
  if (m * n > 200_000) {
    const ops: DiffOp[] = [];
    let added = 0;
    let removed = 0;
    const maxLen = Math.max(m, n);
    for (let i = 0; i < maxLen; i++) {
      if (i < m && i < n && a[i] === b[i]) {
        ops.push({ type: 'equal', text: a[i], oldNum: i + 1, newNum: i + 1 });
      } else {
        if (i < m) {
          ops.push({ type: 'remove', text: a[i], oldNum: i + 1, newNum: null });
          removed++;
        }
        if (i < n) {
          ops.push({ type: 'add', text: b[i], oldNum: null, newNum: i + 1 });
          added++;
        }
      }
    }
    return { ops, added, removed };
  }

  // Standard DP LCS table (typed Uint32Array for minimal heap overhead)
  const stride = n + 1;
  const dp = new Uint32Array((m + 1) * stride);
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (a[i] === b[j]) {
        dp[i * stride + j] = dp[(i + 1) * stride + (j + 1)] + 1;
      } else {
        const down = dp[(i + 1) * stride + j];
        const right = dp[i * stride + (j + 1)];
        dp[i * stride + j] = down >= right ? down : right;
      }
    }
  }

  const ops: DiffOp[] = [];
  let i = 0;
  let j = 0;
  let added = 0;
  let removed = 0;

  while (i < m && j < n) {
    if (a[i] === b[j]) {
      ops.push({ type: 'equal', text: a[i], oldNum: i + 1, newNum: j + 1 });
      i++;
      j++;
    } else if (dp[(i + 1) * stride + j] >= dp[i * stride + (j + 1)]) {
      ops.push({ type: 'remove', text: a[i], oldNum: i + 1, newNum: null });
      removed++;
      i++;
    } else {
      ops.push({ type: 'add', text: b[j], oldNum: null, newNum: j + 1 });
      added++;
      j++;
    }
  }
  while (i < m) {
    ops.push({ type: 'remove', text: a[i], oldNum: i + 1, newNum: null });
    removed++;
    i++;
  }
  while (j < n) {
    ops.push({ type: 'add', text: b[j], oldNum: null, newNum: j + 1 });
    added++;
    j++;
  }

  return { ops, added, removed };
}

function pairSplitRows(ops: DiffOp[]): SplitRow[] {
  const rows: SplitRow[] = [];
  let idx = 0;
  while (idx < ops.length) {
    const cur = ops[idx];
    if (cur.type === 'equal') {
      rows.push({ left: cur, right: cur });
      idx++;
      continue;
    }
    const removes: DiffOp[] = [];
    const adds: DiffOp[] = [];
    while (idx < ops.length && ops[idx].type !== 'equal') {
      if (ops[idx].type === 'remove') removes.push(ops[idx]);
      else adds.push(ops[idx]);
      idx++;
    }
    const maxCount = Math.max(removes.length, adds.length);
    for (let k = 0; k < maxCount; k++) {
      rows.push({ left: removes[k] ?? null, right: adds[k] ?? null });
    }
  }
  return rows;
}

/**
 * Mimas UI Diff Viewer (`<mi-diff-viewer>`)
 *
 * Zero-dependency, XSS-safe (zero `innerHTML`) side-by-side & unified line diff viewer
 * built for AI resume rewrites, code reviews, and config comparisons. Automatically
 * switches from `split` to `unified` below `640px` container width for mobile clarity,
 * and composes `<mi-copy-button>` to copy the updated output in one click.
 *
 * @csspart base - Outer diff container
 * @csspart header - Top bar with filename, stats, mode switcher, and copy button
 * @csspart body - Scrollable diff viewport
 */
export class MiDiffViewerElement extends LitElement {
  static override styles = css`
    :host {
      display: block;
      width: 100%;
      min-width: 0;
      max-width: 100%;
      box-sizing: border-box;
      container-type: inline-size;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
    }

    .mi-diff {
      display: flex;
      flex-direction: column;
      min-width: 0;
      max-width: 100%;
      box-sizing: border-box;
      border-radius: var(--mi-radius-xl, 14px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      overflow: hidden;
    }

    .mi-header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px 12px;
      padding: 10px 14px;
      border-bottom: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FAFC);
    }

    .mi-head-left {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }

    .mi-filename {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--mi-text, #0F172A);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      max-width: 100%;
    }

    .mi-stat {
      display: inline-flex;
      align-items: center;
      padding: 2px 7px;
      border-radius: 999px;
      font-family: var(--mi-font-mono, monospace);
      font-size: 0.72rem;
      font-weight: 700;
    }

    .mi-stat--add {
      background: var(--mi-success-bg, #DCFCE7);
      color: var(--mi-success-text, #15803D);
    }

    .mi-stat--del {
      background: var(--mi-danger-bg, #FEE2E2);
      color: var(--mi-danger-text, #B91C1C);
    }

    .mi-head-right {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
    }

    .mi-mode-group {
      display: inline-flex;
      padding: 2px;
      border-radius: 8px;
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
    }

    .mi-mode-btn {
      border: none;
      border-radius: 6px;
      padding: 4px 10px;
      background: transparent;
      color: var(--mi-text-muted, #475569);
      font-family: inherit;
      font-size: 0.74rem;
      font-weight: 600;
      cursor: pointer;
      touch-action: manipulation;
    }

    .mi-mode-btn--active {
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #6D28D9);
    }

    .mi-mode-btn:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 1px;
    }

    .mi-subheaders {
      display: grid;
      grid-template-columns: 1fr 1fr;
      border-bottom: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface-alt, #F1F5F9);
      font-size: 0.74rem;
      font-weight: 600;
      color: var(--mi-text-secondary, #334155);
    }

    .mi-subhead {
      padding: 6px 12px;
    }

    .mi-subhead + .mi-subhead {
      border-left: 1px solid var(--mi-border, #E2E8F0);
    }

    .mi-body {
      overflow: auto;
      overscroll-behavior: contain;
      -webkit-overflow-scrolling: touch;
      font-family: var(--mi-font-mono, 'JetBrains Mono', ui-monospace, monospace);
      font-size: 0.8rem;
      line-height: 1.55;
    }

    .mi-table {
      width: 100%;
      border-collapse: collapse;
      table-layout: fixed;
    }

    .mi-row-cell {
      padding: 2px 10px;
      vertical-align: top;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      color: var(--mi-text, #0F172A);
    }

    .mi-num {
      width: 38px;
      padding: 2px 8px;
      text-align: right;
      vertical-align: top;
      user-select: none;
      color: var(--mi-text-muted, #475569);
      font-variant-numeric: tabular-nums;
      border-right: 1px solid color-mix(in srgb, var(--mi-border, #E2E8F0) 70%, transparent);
    }

    .mi-sign {
      width: 20px;
      padding: 2px 4px;
      text-align: center;
      vertical-align: top;
      user-select: none;
      font-weight: 700;
    }

    .mi-split-divider {
      border-left: 1px solid var(--mi-border, #E2E8F0);
    }

    .mi-cell--add {
      background: color-mix(in srgb, var(--mi-success, #16A34A) 13%, var(--mi-background, #FFFFFF));
    }

    .mi-cell--add .mi-sign,
    .mi-sign--add {
      color: var(--mi-success-text, #15803D);
    }

    .mi-cell--remove {
      background: color-mix(in srgb, var(--mi-danger, #DC2626) 12%, var(--mi-background, #FFFFFF));
    }

    .mi-cell--remove .mi-sign,
    .mi-sign--remove {
      color: var(--mi-danger-text, #B91C1C);
    }

    .mi-cell--empty {
      background: color-mix(in srgb, var(--mi-surface-alt, #F1F5F9) 55%, var(--mi-background, #FFFFFF));
    }

    .mi-empty {
      padding: 24px 16px;
      text-align: center;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      font-size: 0.85rem;
      color: var(--mi-text-muted, #475569);
    }

    .mi-split-view { display: block; }
    .mi-unified-view { display: none; }
    .mi-diff--unified .mi-split-view { display: none; }
    .mi-diff--unified .mi-unified-view { display: block; }

    /* Automatic mobile collapse: switch split -> unified below 640px */
    @container (max-width: 640px) {
      .mi-split-view { display: none; }
      .mi-unified-view { display: block; }
      .mi-mode-group { display: none; }
    }

    @media (pointer: coarse) {
      .mi-mode-btn {
        min-height: 44px;
        padding: 6px 12px;
      }
    }

    .mi-sr {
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
  `;

  @property({ type: String }) original = '';
  @property({ type: String }) modified = '';
  @property({ type: String }) filename = '';
  @property({ type: String, attribute: 'original-label' }) originalLabel = 'Original';
  @property({ type: String, attribute: 'modified-label' }) modifiedLabel = 'Modified';
  @property({ type: String, reflect: true }) mode: MiDiffMode = 'split';
  @property({ attribute: 'show-line-numbers', converter: defaultTrueBooleanConverter }) showLineNumbers = true;
  @property({ attribute: 'show-stats', converter: defaultTrueBooleanConverter }) showStats = true;
  @property({ converter: defaultTrueBooleanConverter }) copyable = true;
  @property({ type: String, attribute: 'max-height' }) maxHeight = '420px';

  @state() private activeMode: MiDiffMode = 'split';

  private cachedBefore = '';
  private cachedAfter = '';
  private cachedDiff: { ops: DiffOp[]; added: number; removed: number; splitRows: SplitRow[] } = {
    ops: [],
    added: 0,
    removed: 0,
    splitRows: [],
  };

  override willUpdate(changed: Map<string, unknown>): void {
    if (changed.has('mode')) {
      this.activeMode = this.mode === 'unified' ? 'unified' : 'split';
    }
    if (this.copyable) {
      defineMiCopyButton();
    }
    if (changed.has('original') || changed.has('modified') || this.cachedBefore !== this.original || this.cachedAfter !== this.modified) {
      this.cachedBefore = this.original ?? '';
      this.cachedAfter = this.modified ?? '';
      const diff = computeLineDiff(this.cachedBefore, this.cachedAfter);
      this.cachedDiff = {
        ...diff,
        splitRows: pairSplitRows(diff.ops),
      };
    }
  }

  private setMode(next: MiDiffMode): void {
    this.activeMode = next;
    this.dispatchEvent(
      new CustomEvent<{ mode: MiDiffMode }>('mi-mode-change', {
        bubbles: true,
        composed: true,
        detail: { mode: next },
      })
    );
  }

  override render() {
    const { ops, added, removed, splitRows } = this.cachedDiff;
    const safeMaxH = sanitizeCssDimension(this.maxHeight, '420px');
    const bodyStyle = safeMaxH && safeMaxH !== 'auto' ? `max-height: ${safeMaxH};` : '';
    const shellCls = `mi-diff ${this.activeMode === 'unified' ? 'mi-diff--unified' : ''}`.trim();

    return html`
      <div part="base" class=${shellCls}>
        <div part="header" class="mi-header">
          <div class="mi-head-left">
            ${this.filename ? html`<span class="mi-filename">${this.filename}</span>` : nothing}
            ${this.showStats
              ? html`
                  <span class="mi-stat mi-stat--add">+${added}<span class="mi-sr"> additions</span></span>
                  <span class="mi-stat mi-stat--del">-${removed}<span class="mi-sr"> deletions</span></span>
                `
              : nothing}
          </div>
          <div class="mi-head-right">
            <div class="mi-mode-group" role="group" aria-label="Diff view mode">
              <button
                type="button"
                class="mi-mode-btn ${this.activeMode === 'split' ? 'mi-mode-btn--active' : ''}"
                aria-pressed=${this.activeMode === 'split' ? 'true' : 'false'}
                @click=${() => this.setMode('split')}
              >
                Split
              </button>
              <button
                type="button"
                class="mi-mode-btn ${this.activeMode === 'unified' ? 'mi-mode-btn--active' : ''}"
                aria-pressed=${this.activeMode === 'unified' ? 'true' : 'false'}
                @click=${() => this.setMode('unified')}
              >
                Unified
              </button>
            </div>
            ${this.copyable
              ? html`
                  <mi-copy-button
                    size="sm"
                    variant="outline"
                    label="Copy Modified"
                    copied-label="Copied"
                    .value=${this.modified ?? ''}
                  ></mi-copy-button>
                `
              : nothing}
          </div>
        </div>

        ${ops.length === 0
          ? html`<div class="mi-empty">No content to compare.</div>`
          : html`
              <div class="mi-split-view">
                <div class="mi-subheaders">
                  <div class="mi-subhead">${this.originalLabel}</div>
                  <div class="mi-subhead">${this.modifiedLabel}</div>
                </div>
                <div part="body" class="mi-body" style=${bodyStyle} role="region" tabindex="0" aria-label="Side by side diff">
                  <table class="mi-table">
                    <tbody>
                      ${splitRows.map(
                        (row) => html`
                          <tr>
                            ${this.showLineNumbers
                              ? html`<td class="mi-num ${row.left ? (row.left.type === 'remove' ? 'mi-cell--remove' : '') : 'mi-cell--empty'}">${row.left?.oldNum ?? ''}</td>`
                              : nothing}
                            <td class="mi-sign ${row.left ? (row.left.type === 'remove' ? 'mi-cell--remove mi-sign--remove' : '') : 'mi-cell--empty'}">
                              ${row.left?.type === 'remove' ? '−' : ''}
                            </td>
                            <td class="mi-row-cell ${row.left ? (row.left.type === 'remove' ? 'mi-cell--remove' : '') : 'mi-cell--empty'}">${row.left?.text ?? ''}</td>

                            ${this.showLineNumbers
                              ? html`<td class="mi-num mi-split-divider ${row.right ? (row.right.type === 'add' ? 'mi-cell--add' : '') : 'mi-cell--empty'}">${row.right?.newNum ?? ''}</td>`
                              : nothing}
                            <td class="mi-sign ${!this.showLineNumbers ? 'mi-split-divider' : ''} ${row.right ? (row.right.type === 'add' ? 'mi-cell--add mi-sign--add' : '') : 'mi-cell--empty'}">
                              ${row.right?.type === 'add' ? '+' : ''}
                            </td>
                            <td class="mi-row-cell ${row.right ? (row.right.type === 'add' ? 'mi-cell--add' : '') : 'mi-cell--empty'}">${row.right?.text ?? ''}</td>
                          </tr>
                        `
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              <div class="mi-unified-view">
                <div part="body" class="mi-body" style=${bodyStyle} role="region" tabindex="0" aria-label="Unified diff">
                  <table class="mi-table">
                    <tbody>
                      ${ops.map((op) => {
                        const cellCls =
                          op.type === 'add'
                            ? 'mi-cell--add'
                            : op.type === 'remove'
                              ? 'mi-cell--remove'
                              : '';
                        const sign = op.type === 'add' ? '+' : op.type === 'remove' ? '−' : ' ';
                        return html`
                          <tr>
                            ${this.showLineNumbers
                              ? html`
                                  <td class="mi-num ${cellCls}">${op.oldNum ?? ''}</td>
                                  <td class="mi-num ${cellCls}">${op.newNum ?? ''}</td>
                                `
                              : nothing}
                            <td class="mi-sign ${cellCls} ${op.type === 'add' ? 'mi-sign--add' : op.type === 'remove' ? 'mi-sign--remove' : ''}">
                              ${sign}
                            </td>
                            <td class="mi-row-cell ${cellCls}">${op.text}</td>
                          </tr>
                        `;
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            `}
      </div>
    `;
  }
}

export function defineMiDiffViewer(tagName = 'mi-diff-viewer'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiDiffViewerElement);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mi-diff-viewer': MiDiffViewerElement;
  }
}
