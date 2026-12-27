import { LitElement, css, html, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { defineMiProgress } from '../progress/mi-progress.js';

export type MiTaskStatus = 'pending' | 'active' | 'completed' | 'error';

export interface MiTaskItem {
  id: string;
  label: string;
  status: MiTaskStatus;
  detail?: string;
  progress?: number;
}

export interface MiTaskClickDetail {
  task: MiTaskItem;
  index: number;
}

/**
 * Mimas UI Progressing Task List (`<mi-task-list>`)
 *
 * Collapsible AI / workflow progress card reusing `<mi-progress variant="ring">`,
 * showing live `done/total` counts, strikethrough completed items, active spinning
 * step with `%` pill, dashed pending items, and error states.
 */
export class MiTaskListElement extends LitElement {
  static override styles = css`
    :host {
      display: block;
      min-width: 0;
      max-width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
    }

    .mi-card {
      border-radius: var(--mi-radius-lg, 14px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      box-shadow: var(--mi-shadow-sm, 0 1px 3px rgba(15, 23, 42, 0.06));
      overflow: hidden;
    }

    .mi-header {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 14px;
      border: none;
      background: var(--mi-surface, #F8FAFC);
      color: inherit;
      font-family: inherit;
      text-align: left;
      cursor: pointer;
      box-sizing: border-box;
      transition: background-color 120ms ease;
    }

    .mi-header:hover {
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-header:focus-visible,
    .mi-task-btn:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: -2px;
    }

    .mi-header-left {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }

    .mi-title-wrap {
      display: flex;
      flex-direction: column;
      gap: 1px;
      min-width: 0;
    }

    .mi-title {
      font-size: 0.88rem;
      font-weight: 700;
      color: var(--mi-text, #0F172A);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .mi-sub {
      font-size: 0.74rem;
      color: var(--mi-text-muted, #475569);
    }

    .mi-header-right {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
    }

    .mi-counter {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.74rem;
      font-weight: 600;
      padding: 2px 8px;
      border-radius: 999px;
      background: var(--mi-background, #FFFFFF);
      border: 1px solid var(--mi-border, #E2E8F0);
      color: var(--mi-text-secondary, #334155);
    }

    .mi-chev {
      display: inline-flex;
      color: var(--mi-text-muted, #475569);
      transition: transform 150ms ease;
    }

    .mi-chev--open {
      transform: rotate(180deg);
    }

    .mi-list {
      list-style: none;
      margin: 0;
      padding: 8px;
      display: flex;
      flex-direction: column;
      gap: 4px;
      border-top: 1px solid var(--mi-border, #E2E8F0);
    }

    .mi-row {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 10px;
      padding: 8px 10px;
      border-radius: var(--mi-radius-md, 8px);
      transition: background-color 120ms ease;
    }

    .mi-row--active {
      background: color-mix(in srgb, var(--mi-primary, #7C3AED) 7%, transparent);
    }

    .mi-task-btn {
      width: 100%;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 10px;
      padding: 8px 10px;
      border: none;
      border-radius: var(--mi-radius-md, 8px);
      background: transparent;
      color: inherit;
      font-family: inherit;
      text-align: left;
      cursor: pointer;
    }

    .mi-task-btn:hover {
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-task-main {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      min-width: 0;
      flex: 1;
    }

    .mi-status-icon {
      width: 20px;
      height: 20px;
      border-radius: 999px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      margin-top: 1px;
    }

    .mi-status-icon--completed {
      background: var(--mi-success-bg, #DCFCE7);
      color: var(--mi-success-text, #15803D);
    }

    .mi-status-icon--active {
      color: var(--mi-primary-text, #6D28D9);
    }

    .mi-status-icon--pending {
      border: 1.5px dashed var(--mi-border-strong, #94A3B8);
      box-sizing: border-box;
    }

    .mi-status-icon--error {
      background: var(--mi-danger-bg, #FEE2E2);
      color: var(--mi-danger-text, #B91C1C);
    }

    .mi-spin {
      animation: mi-task-spin 0.9s linear infinite;
    }

    @keyframes mi-task-spin {
      to { transform: rotate(360deg); }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-spin { animation: none; }
      .mi-chev { transition: none; }
    }

    .mi-task-text {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
    }

    .mi-task-label {
      font-size: 0.85rem;
      font-weight: 500;
      color: var(--mi-text, #0F172A);
      line-height: 1.4;
    }

    .mi-task-label--completed {
      text-decoration: line-through;
      color: var(--mi-text-muted, #475569);
    }

    .mi-task-label--pending {
      color: var(--mi-text-muted, #475569);
    }

    .mi-task-detail {
      font-size: 0.75rem;
      color: var(--mi-text-muted, #475569);
      line-height: 1.35;
    }

    .mi-pct-pill {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.72rem;
      font-weight: 600;
      padding: 2px 7px;
      border-radius: 999px;
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #6D28D9);
      flex-shrink: 0;
    }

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
      .mi-header,
      .mi-task-btn {
        min-height: 44px;
      }
    }
  `;

  @property({ type: String }) heading = 'Agent Tasks';
  @property({ type: String }) subtitle = '';
  @property({ attribute: false }) tasks: MiTaskItem[] = [];
  @property({ type: Boolean, reflect: true }) collapsed = false;
  @property({ type: Boolean }) clickable = false;

  private readonly listId = `mi-tl-${Math.random().toString(36).slice(2, 8)}`;

  override connectedCallback(): void {
    super.connectedCallback();
    defineMiProgress();
  }

  private toggleCollapsed(): void {
    this.collapsed = !this.collapsed;
    this.dispatchEvent(
      new CustomEvent('mi-toggle', {
        bubbles: true,
        composed: true,
        detail: { collapsed: this.collapsed },
      })
    );
  }

  private handleTaskClick(task: MiTaskItem, index: number): void {
    if (!this.clickable) return;
    this.dispatchEvent(
      new CustomEvent<MiTaskClickDetail>('mi-task-click', {
        bubbles: true,
        composed: true,
        detail: { task, index },
      })
    );
  }

  private renderStatusIcon(status: MiTaskStatus) {
    if (status === 'completed') {
      return html`
        <span class="mi-status-icon mi-status-icon--completed" aria-hidden="true">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </span>
      `;
    }
    if (status === 'active') {
      return html`
        <span class="mi-status-icon mi-status-icon--active" aria-hidden="true">
          <svg class="mi-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
          </svg>
        </span>
      `;
    }
    if (status === 'error') {
      return html`
        <span class="mi-status-icon mi-status-icon--error" aria-hidden="true">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </span>
      `;
    }
    return html`<span class="mi-status-icon mi-status-icon--pending" aria-hidden="true"></span>`;
  }

  override render() {
    const list = Array.isArray(this.tasks) ? this.tasks : [];
    const total = list.length;
    const completed = list.filter((t) => t.status === 'completed').length;
    const hasError = list.some((t) => t.status === 'error');
    const hasActive = list.some((t) => t.status === 'active');
    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
    const ringTone = hasError ? 'danger' : completed === total && total > 0 ? 'success' : 'primary';

    return html`
      <section part="base" class="mi-card" aria-label=${this.heading}>
        <button
          type="button"
          class="mi-header"
          aria-expanded=${!this.collapsed ? 'true' : 'false'}
          aria-controls=${!this.collapsed && total > 0 ? this.listId : nothing}
          @click=${() => this.toggleCollapsed()}
        >
          <div class="mi-header-left">
            <span aria-hidden="true" style="display:inline-flex;">
              <mi-progress
                variant="ring"
                .value=${pct}
                .tone=${ringTone}
                .ringSize=${26}
                .indeterminate=${hasActive && completed === 0 && total > 0}
                label=""
              ></mi-progress>
            </span>
            <div class="mi-title-wrap">
              <span class="mi-title">${this.heading}</span>
              ${this.subtitle ? html`<span class="mi-sub">${this.subtitle}</span>` : nothing}
            </div>
          </div>

          <div class="mi-header-right">
            <span class="mi-counter">${completed}/${total}</span>
            <span class=${`mi-chev ${!this.collapsed ? 'mi-chev--open' : ''}`} aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </span>
          </div>
        </button>

        ${!this.collapsed && total > 0
          ? html`
              <ul id=${this.listId} class="mi-list">
                ${list.map((task, idx) => {
                  const pctBadge =
                    task.status === 'active' && typeof task.progress === 'number' && Number.isFinite(task.progress)
                      ? Math.max(0, Math.min(100, Math.round(task.progress)))
                      : null;

                  const inner = html`
                    <div class="mi-task-main">
                      ${this.renderStatusIcon(task.status)}
                      <div class="mi-task-text">
                        <span class=${`mi-task-label mi-task-label--${task.status}`}>
                          ${task.label}
                          <span class="mi-sr-only"> (${task.status})</span>
                        </span>
                        ${task.detail ? html`<span class="mi-task-detail">${task.detail}</span>` : nothing}
                      </div>
                    </div>
                    ${pctBadge !== null ? html`<span class="mi-pct-pill">${pctBadge}%</span>` : nothing}
                  `;

                  return html`
                    <li>
                      ${this.clickable
                        ? html`
                            <button
                              type="button"
                              class=${`mi-task-btn ${task.status === 'active' ? 'mi-row--active' : ''}`}
                              @click=${() => this.handleTaskClick(task, idx)}
                            >
                              ${inner}
                            </button>
                          `
                        : html`
                            <div class=${`mi-row ${task.status === 'active' ? 'mi-row--active' : ''}`}>
                              ${inner}
                            </div>
                          `}
                    </li>
                  `;
                })}
              </ul>
            `
          : nothing}
      </section>
    `;
  }
}

export function defineMiTaskList(tagName = 'mi-task-list'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiTaskListElement);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mi-task-list': MiTaskListElement;
  }
}
