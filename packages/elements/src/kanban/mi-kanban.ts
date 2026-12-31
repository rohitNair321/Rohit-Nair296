import { LitElement, css, html, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { sanitizeUrl } from '@mimas-ui/core';
import { autoUpdateFloating } from '../internal/floating.js';
import { pushOverlay } from '../internal/overlay-stack.js';
import { sanitizeCssBackground, sanitizeCssColor } from '../internal/safe-css.js';
import { defaultTrueBooleanConverter } from '../internal/converters.js';

export type MiKanbanPriority = 'low' | 'medium' | 'high' | 'urgent';
export type MiKanbanTagTone = 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info';
export type MiKanbanMobileView = 'tabs' | 'scroll';

export interface MiKanbanTag {
  label: string;
  tone?: MiKanbanTagTone;
}

export interface MiKanbanAssignee {
  name: string;
  avatar?: string;
  initials?: string;
}

export interface MiKanbanColumn {
  id: string;
  title: string;
  accent?: string;
  limit?: number;
}

export interface MiKanbanCard {
  id: string;
  columnId: string;
  title: string;
  description?: string;
  priority?: MiKanbanPriority;
  tags?: MiKanbanTag[];
  dueDate?: string;
  assignee?: MiKanbanAssignee;
  coverUrl?: string;
  coverColor?: string;
  commentsCount?: number;
  attachmentsCount?: number;
}

export interface MiKanbanMoveDetail {
  cardId: string;
  card: MiKanbanCard;
  fromColumnId: string;
  toColumnId: string;
  toIndex: number;
  cards: MiKanbanCard[];
}

export interface MiKanbanCardClickDetail {
  card: MiKanbanCard;
  columnId: string;
}

export interface MiKanbanAddClickDetail {
  columnId: string;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase();
}

const PRIORITY_LABEL: Record<MiKanbanPriority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  urgent: 'Urgent',
};

/**
 * `<mi-kanban>` — Orbital multi-column Kanban board.
 *
 * Triple-modal movement:
 * 1. Desktop Drag-and-Drop (cross-column & intra-column reorder)
 * 2. Keyboard Move (`Alt+ArrowLeft/Right` across columns, `Alt+ArrowUp/Down` reorder) with `aria-live` announcements
 * 3. Accessible Tap-to-Move floating menu (`floating.ts` + `overlay-stack.ts`) for touch & mobile users
 *
 * Responsive mobile switcher tabs (`@container (max-width: 560px)`) prevent horizontal overflow on 360–430px viewports and narrow dashboard containers.
 */
export class MiKanbanElement extends LitElement {
  static styles = css`
    :host {
      display: block;
      width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0f172a);
      max-width: 100%;
      min-width: 0;
    }

    .mi-kanban-container {
      container-type: inline-size;
      width: 100%;
      min-width: 0;
    }

    .mi-kanban-layout {
      width: 100%;
      min-width: 0;
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    .sr-only {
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

    .mi-mobile-tabs {
      display: none;
      gap: 6px;
      overflow-x: auto;
      padding-bottom: 10px;
      scrollbar-width: thin;
    }

    .mi-mobile-tab {
      appearance: none;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex: 0 0 auto;
      min-height: 40px;
      padding: 6px 12px;
      border-radius: 999px;
      border: 1px solid var(--mi-border, #e2e8f0);
      background: var(--mi-surface, #ffffff);
      color: var(--mi-text-muted, #475569);
      font-family: inherit;
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
    }

    .mi-mobile-tab[aria-pressed='true'] {
      border-color: var(--mi-primary, #7c3aed);
      background: var(--mi-primary-soft, #ede9fe);
      color: var(--mi-primary-text, #5b21b6);
    }

    .mi-mobile-tab:focus-visible,
    .mi-card:focus-visible,
    .mi-move-btn:focus-visible,
    .mi-add-btn:focus-visible,
    .mi-menu-item:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #a78bfa);
      outline-offset: 2px;
    }

    .mi-board {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(215px, 1fr));
      gap: 14px;
      align-items: start;
      width: 100%;
    }

    .mi-col {
      display: flex;
      flex-direction: column;
      min-width: 0;
      border-radius: var(--mi-radius-lg, 14px);
      border: 1px solid var(--mi-border, #e2e8f0);
      background: var(--mi-surface-alt, #f8fafc);
      overflow: hidden;
      transition: border-color 150ms ease, box-shadow 150ms ease;
    }

    .mi-col--drop {
      border-color: var(--mi-primary, #7c3aed);
      box-shadow: 0 0 0 2px color-mix(in srgb, var(--mi-primary, #7c3aed) 22%, transparent);
    }

    .mi-col-accent {
      height: 3px;
      width: 100%;
      background: var(--mi-primary, #7c3aed);
    }

    .mi-col-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 12px 12px 8px;
    }

    .mi-col-title-wrap {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }

    .mi-col-title {
      margin: 0;
      font-size: 0.875rem;
      font-weight: 700;
      color: var(--mi-text, #0f172a);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .mi-col-count {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 22px;
      height: 22px;
      padding: 0 7px;
      border-radius: 999px;
      font-size: 0.72rem;
      font-weight: 700;
      background: var(--mi-surface, #ffffff);
      border: 1px solid var(--mi-border, #e2e8f0);
      color: var(--mi-text-muted, #475569);
    }

    .mi-col-count--over {
      background: var(--mi-danger-bg, #fef2f2);
      border-color: var(--mi-danger, #dc2626);
      color: var(--mi-danger-text, #b91c1c);
    }

    .mi-col-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding: 4px 10px 10px;
      min-height: 76px;
    }

    .mi-empty {
      border: 1px dashed var(--mi-border-strong, #cbd5e1);
      border-radius: var(--mi-radius-md, 10px);
      padding: 18px 12px;
      text-align: center;
      font-size: 0.78rem;
      color: var(--mi-text-muted, #475569);
    }

    .mi-card {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 12px;
      border-radius: var(--mi-radius-md, 10px);
      border: 1px solid var(--mi-border, #e2e8f0);
      background: var(--mi-surface, #ffffff);
      box-shadow: var(--mi-shadow-sm, 0 1px 3px rgb(15 23 42 / 5%));
      cursor: pointer;
      transition: transform 140ms ease, border-color 140ms ease, box-shadow 140ms ease, opacity 140ms ease;
    }

    .mi-card:hover {
      border-color: color-mix(in srgb, var(--mi-primary, #7c3aed) 55%, var(--mi-border, #e2e8f0));
      box-shadow: var(--mi-shadow-md, 0 6px 16px rgb(15 23 42 / 8%));
    }

    .mi-card--dragging {
      opacity: 0.45;
      transform: scale(0.98);
    }

    .mi-card--over-before {
      box-shadow: inset 0 3px 0 0 var(--mi-primary, #7c3aed);
    }

    .mi-cover {
      margin: -12px -12px 2px;
      height: 72px;
      border-radius: 9px 9px 0 0;
      overflow: hidden;
      background: var(--mi-surface-alt, #f1f5f9);
    }

    .mi-cover img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .mi-card-top {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 8px;
    }

    .mi-card-title {
      font-size: 0.875rem;
      font-weight: 600;
      line-height: 1.35;
      color: var(--mi-text, #0f172a);
      overflow-wrap: anywhere;
    }

    .mi-move-btn {
      appearance: none;
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      border-radius: 7px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--mi-text-muted, #475569);
      cursor: pointer;
      font-size: 0.9rem;
      line-height: 1;
    }

    .mi-move-btn:hover {
      background: var(--mi-surface-alt, #f1f5f9);
      border-color: var(--mi-border, #e2e8f0);
      color: var(--mi-text, #0f172a);
    }

    .mi-card-desc {
      margin: 0;
      font-size: 0.78rem;
      line-height: 1.45;
      color: var(--mi-text-muted, #475569);
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .mi-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
    }

    .mi-tag {
      display: inline-flex;
      align-items: center;
      padding: 2px 7px;
      border-radius: 999px;
      font-size: 0.7rem;
      font-weight: 600;
      line-height: 1.4;
      background: var(--mi-surface-alt, #f1f5f9);
      color: var(--mi-text-muted, #475569);
    }

    .mi-tag--primary {
      background: var(--mi-primary-soft, #ede9fe);
      color: var(--mi-primary-text, #5b21b6);
    }
    .mi-tag--success {
      background: var(--mi-success-bg, #dcfce7);
      color: var(--mi-success-text, #166534);
    }
    .mi-tag--warning {
      background: var(--mi-warning-bg, #fef3c7);
      color: var(--mi-warning-text, #92400e);
    }
    .mi-tag--danger {
      background: var(--mi-danger-bg, #fee2e2);
      color: var(--mi-danger-text, #991b1b);
    }
    .mi-tag--info {
      background: var(--mi-info-bg, #e0f2fe);
      color: var(--mi-info-text, #075985);
    }

    .mi-card-foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding-top: 4px;
      border-top: 1px solid color-mix(in srgb, var(--mi-border, #e2e8f0) 65%, transparent);
    }

    .mi-meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      font-size: 0.72rem;
      color: var(--mi-text-muted, #475569);
    }

    .mi-priority {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-weight: 600;
    }

    .mi-priority-dot {
      width: 7px;
      height: 7px;
      border-radius: 999px;
      background: var(--mi-text-muted, #64748b);
    }

    .mi-priority--low .mi-priority-dot { background: #10b981; }
    .mi-priority--medium .mi-priority-dot { background: #0ea5e9; }
    .mi-priority--high .mi-priority-dot { background: #f59e0b; }
    .mi-priority--urgent .mi-priority-dot { background: #dc2626; }

    .mi-avatar {
      width: 24px;
      height: 24px;
      border-radius: 999px;
      overflow: hidden;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 0.66rem;
      font-weight: 700;
      background: var(--mi-primary-soft, #ede9fe);
      color: var(--mi-primary-text, #5b21b6);
      border: 1px solid var(--mi-border, #e2e8f0);
      flex: 0 0 auto;
    }

    .mi-avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .mi-add-btn {
      appearance: none;
      margin: 0 10px 10px;
      min-height: 36px;
      padding: 6px 10px;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px dashed var(--mi-border-strong, #cbd5e1);
      background: transparent;
      color: var(--mi-text-muted, #475569);
      font-family: inherit;
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      transition: border-color 150ms ease, color 150ms ease, background 150ms ease;
    }

    .mi-add-btn:hover {
      border-color: var(--mi-primary, #7c3aed);
      color: var(--mi-primary-text, #6d28d9);
      background: var(--mi-surface, #ffffff);
    }

    .mi-move-menu {
      position: fixed;
      z-index: var(--mi-z-popover, 1300);
      min-width: 196px;
      padding: 6px;
      border-radius: var(--mi-radius-md, 10px);
      border: 1px solid var(--mi-border, #e2e8f0);
      background: var(--mi-surface, #ffffff);
      box-shadow: var(--mi-shadow-lg, 0 16px 36px rgb(15 23 42 / 18%));
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .mi-menu-label {
      padding: 4px 8px;
      font-size: 0.68rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--mi-text-muted, #475569);
    }

    .mi-menu-sep {
      height: 1px;
      margin: 4px 2px;
      background: var(--mi-border, #e2e8f0);
    }

    .mi-menu-item {
      appearance: none;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      width: 100%;
      padding: 7px 10px;
      border: none;
      border-radius: 7px;
      background: transparent;
      color: var(--mi-text, #0f172a);
      font-family: inherit;
      font-size: 0.8rem;
      text-align: left;
      cursor: pointer;
    }

    .mi-menu-item:hover:not(:disabled) {
      background: var(--mi-primary-soft, #ede9fe);
      color: var(--mi-primary-text, #5b21b6);
    }

    .mi-menu-item:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    @container (max-width: 560px) {
      .mi-mv--tabs .mi-mobile-tabs {
        display: flex;
      }

      .mi-mv--tabs .mi-board {
        grid-template-columns: minmax(0, 1fr);
      }

      .mi-mv--tabs .mi-col[data-mobile-hidden='true'] {
        display: none;
      }

      .mi-mv--scroll .mi-board {
        display: flex;
        overflow-x: auto;
        scroll-snap-type: x mandatory;
        padding-bottom: 8px;
      }

      .mi-mv--scroll .mi-col {
        flex: 0 0 84%;
        scroll-snap-align: start;
      }
    }

    @media (pointer: coarse) {
      .mi-move-btn {
        width: 44px;
        height: 44px;
      }

      .mi-mobile-tab,
      .mi-menu-item,
      .mi-add-btn {
        min-height: 44px;
      }
    }
  `;

  @property({ attribute: false }) columns: MiKanbanColumn[] = [];
  @property({ attribute: false }) cards: MiKanbanCard[] = [];
  @property({ type: String, attribute: 'mobile-view', reflect: true }) mobileView: MiKanbanMobileView = 'tabs';
  @property({ attribute: 'show-add-card', converter: defaultTrueBooleanConverter }) showAddCard = true;
  @property({ type: Boolean, reflect: true }) readonly = false;
  @property({ type: String, attribute: 'board-label' }) boardLabel = 'Kanban board';

  @state() private activeMobileColId = '';
  @state() private draggingCardId: string | null = null;
  @state() private dropColumnId: string | null = null;
  @state() private dropBeforeCardId: string | null = null;
  @state() private openMenuCardId: string | null = null;
  @state() private liveAnnouncement = '';

  private menuAnchorEl: HTMLElement | null = null;
  private dropOverSelf = false;
  private cleanupFloating?: () => void;
  private cleanupOverlay?: () => void;
  private outsidePointerHandler?: (e: PointerEvent) => void;

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.closeMoveMenu(false);
  }

  updated(): void {
    if (
      this.openMenuCardId &&
      (this.readonly || !this.safeCards.some((c) => c.id === this.openMenuCardId))
    ) {
      this.closeMoveMenu(false);
    }
  }

  private get safeColumns(): MiKanbanColumn[] {
    return Array.isArray(this.columns) ? this.columns : [];
  }

  private get safeCards(): MiKanbanCard[] {
    return Array.isArray(this.cards) ? this.cards : [];
  }

  private get resolvedMobileColId(): string {
    const cols = this.safeColumns;
    if (cols.length === 0) return '';
    if (cols.some((c) => c.id === this.activeMobileColId)) return this.activeMobileColId;
    return cols[0].id;
  }

  private cardsForColumn(columnId: string): MiKanbanCard[] {
    return this.safeCards.filter((c) => c.columnId === columnId);
  }

  /** Programmatically moves a card to a target column and index. */
  public moveCard(cardId: string, toColumnId: string, toIndex?: number): void {
    if (this.readonly) return;
    const cols = this.safeColumns;
    if (!cols.some((c) => c.id === toColumnId)) return;

    const current = this.safeCards;
    const moving = current.find((c) => c.id === cardId);
    if (!moving) return;

    const fromColumnId = moving.columnId;
    const originalColCards = current.filter((c) => c.columnId === fromColumnId);
    const originalIndex = originalColCards.findIndex((c) => c.id === cardId);

    const withoutMoving = current.filter((c) => c.id !== cardId);
    const updatedCard: MiKanbanCard = { ...moving, columnId: toColumnId };

    // Build ordered column buckets to preserve deterministic insertion order
    const byCol = new Map<string, MiKanbanCard[]>();
    for (const col of cols) byCol.set(col.id, []);
    const orphans: MiKanbanCard[] = [];
    for (const item of withoutMoving) {
      const bucket = byCol.get(item.columnId);
      if (bucket) bucket.push(item);
      else orphans.push(item);
    }

    const targetBucket = byCol.get(toColumnId) ?? [];
    const clampedIdx =
      typeof toIndex === 'number' && Number.isFinite(toIndex)
        ? Math.max(0, Math.min(targetBucket.length, Math.round(toIndex)))
        : targetBucket.length;

    if (fromColumnId === toColumnId && originalIndex === clampedIdx) {
      return;
    }

    targetBucket.splice(clampedIdx, 0, updatedCard);
    byCol.set(toColumnId, targetBucket);

    const nextCards: MiKanbanCard[] = [];
    for (const col of cols) {
      nextCards.push(...(byCol.get(col.id) ?? []));
    }
    nextCards.push(...orphans);

    this.cards = nextCards;
    if (fromColumnId === this.resolvedMobileColId && toColumnId !== fromColumnId) {
      this.activeMobileColId = toColumnId;
    }

    const colTitle = cols.find((c) => c.id === toColumnId)?.title ?? toColumnId;
    this.liveAnnouncement = `Moved ${updatedCard.title} to ${colTitle}, position ${clampedIdx + 1}`;

    this.dispatchEvent(
      new CustomEvent<MiKanbanMoveDetail>('mi-card-move', {
        detail: {
          cardId,
          card: updatedCard,
          fromColumnId,
          toColumnId,
          toIndex: clampedIdx,
          cards: nextCards,
        },
        bubbles: true,
        composed: true,
      })
    );
  }

  private handleDragStart(e: DragEvent, card: MiKanbanCard): void {
    if (this.readonly) return;
    this.closeMoveMenu(false);
    this.draggingCardId = card.id;
    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', card.id);
    }
  }

  private handleDragEnd(): void {
    this.draggingCardId = null;
    this.dropColumnId = null;
    this.dropBeforeCardId = null;
    this.dropOverSelf = false;
  }

  private handleColumnDragOver(e: DragEvent, colId: string): void {
    if (this.readonly || !this.draggingCardId) return;
    e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
    this.dropColumnId = colId;
    this.dropBeforeCardId = null;
    this.dropOverSelf = false;
  }

  private handleCardDragOver(e: DragEvent, colId: string, cardId: string): void {
    if (this.readonly || !this.draggingCardId) return;
    e.preventDefault();
    e.stopPropagation();
    this.dropColumnId = colId;
    if (cardId === this.draggingCardId) {
      this.dropBeforeCardId = null;
      this.dropOverSelf = true;
    } else {
      this.dropBeforeCardId = cardId;
      this.dropOverSelf = false;
    }
  }

  private handleColumnDrop(e: DragEvent, colId: string): void {
    if (this.readonly) return;
    e.preventDefault();
    const cardId = this.draggingCardId || e.dataTransfer?.getData('text/plain') || '';
    const beforeId = this.dropBeforeCardId;
    const droppedOnSelf = this.dropOverSelf;
    this.draggingCardId = null;
    this.dropColumnId = null;
    this.dropBeforeCardId = null;
    this.dropOverSelf = false;
    if (!cardId || droppedOnSelf) return;

    const targetCards = this.cardsForColumn(colId).filter((c) => c.id !== cardId);
    const toIndex = beforeId ? targetCards.findIndex((c) => c.id === beforeId) : targetCards.length;
    this.moveCard(cardId, colId, toIndex < 0 ? targetCards.length : toIndex);
  }

  private handleCardClick(card: MiKanbanCard): void {
    this.dispatchEvent(
      new CustomEvent<MiKanbanCardClickDetail>('mi-card-click', {
        detail: { card, columnId: card.columnId },
        bubbles: true,
        composed: true,
      })
    );
  }

  private handleCardKeyDown(e: KeyboardEvent, card: MiKanbanCard): void {
    if (e.key === 'Enter' || e.key === ' ') {
      if ((e.target as HTMLElement)?.closest('button')) return;
      e.preventDefault();
      this.handleCardClick(card);
      return;
    }

    if (this.readonly || !e.altKey) return;
    const cols = this.safeColumns;
    const colIdx = cols.findIndex((c) => c.id === card.columnId);
    const colCards = this.cardsForColumn(card.columnId);
    const cardIdx = colCards.findIndex((c) => c.id === card.id);

    if (e.key === 'ArrowRight' && colIdx >= 0 && colIdx < cols.length - 1) {
      e.preventDefault();
      this.closeMoveMenu(false);
      this.moveCard(card.id, cols[colIdx + 1].id);
      this.refocusCard(card.id);
    } else if (e.key === 'ArrowLeft' && colIdx > 0) {
      e.preventDefault();
      this.closeMoveMenu(false);
      this.moveCard(card.id, cols[colIdx - 1].id);
      this.refocusCard(card.id);
    } else if (e.key === 'ArrowUp' && cardIdx > 0) {
      e.preventDefault();
      this.closeMoveMenu(false);
      this.moveCard(card.id, card.columnId, cardIdx - 1);
      this.refocusCard(card.id);
    } else if (e.key === 'ArrowDown' && cardIdx >= 0 && cardIdx < colCards.length - 1) {
      e.preventDefault();
      this.closeMoveMenu(false);
      this.moveCard(card.id, card.columnId, cardIdx + 1);
      this.refocusCard(card.id);
    }
  }

  private refocusCard(cardId: string): void {
    void this.updateComplete.then(() => {
      const el = this.shadowRoot?.querySelector<HTMLElement>(`[data-card-id="${CSS.escape(cardId)}"]`);
      el?.focus();
    });
  }

  private toggleMoveMenu(e: Event, cardId: string): void {
    e.stopPropagation();
    if (this.readonly) return;
    if (this.openMenuCardId === cardId) {
      this.closeMoveMenu(true);
      return;
    }
    this.closeMoveMenu(false);
    this.menuAnchorEl = e.currentTarget as HTMLElement;
    this.openMenuCardId = cardId;

    this.cleanupOverlay = pushOverlay(() => this.closeMoveMenu(true));
    this.outsidePointerHandler = (pe: PointerEvent) => {
      const path = pe.composedPath();
      const menu = this.shadowRoot?.querySelector('.mi-move-menu');
      if (menu && path.includes(menu)) return;
      if (this.menuAnchorEl && path.includes(this.menuAnchorEl)) return;
      this.closeMoveMenu(false);
    };
    if (typeof document !== 'undefined') {
      document.addEventListener('pointerdown', this.outsidePointerHandler, true);
    }

    void this.updateComplete.then(() => {
      const menu = this.shadowRoot?.querySelector<HTMLElement>('.mi-move-menu');
      if (menu && this.menuAnchorEl) {
        this.cleanupFloating = autoUpdateFloating(this.menuAnchorEl, menu, {
          placement: 'bottom-end',
          offset: 6,
        });
        menu.querySelector<HTMLButtonElement>('.mi-menu-item:not(:disabled)')?.focus();
      }
    });
  }

  private closeMoveMenu(restoreFocus: boolean): void {
    this.cleanupFloating?.();
    this.cleanupFloating = undefined;
    this.cleanupOverlay?.();
    this.cleanupOverlay = undefined;
    if (this.outsidePointerHandler && typeof document !== 'undefined') {
      document.removeEventListener('pointerdown', this.outsidePointerHandler, true);
      this.outsidePointerHandler = undefined;
    }
    const anchor = this.menuAnchorEl;
    this.openMenuCardId = null;
    this.menuAnchorEl = null;
    if (restoreFocus && anchor?.isConnected) {
      anchor.focus();
    }
  }

  private handleMoveMenuKeyDown(e: KeyboardEvent): void {
    const items = Array.from(
      this.shadowRoot?.querySelectorAll<HTMLButtonElement>('.mi-move-menu .mi-menu-item:not(:disabled)') ?? []
    );
    if (items.length === 0) return;
    const active = this.shadowRoot?.activeElement as HTMLButtonElement | null;
    const idx = active ? items.indexOf(active) : -1;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      items[(idx + 1) % items.length]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      items[(idx - 1 + items.length) % items.length]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      items[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      items[items.length - 1]?.focus();
    }
  }

  private handleAddClick(columnId: string): void {
    if (this.readonly) return;
    this.dispatchEvent(
      new CustomEvent<MiKanbanAddClickDetail>('mi-add-click', {
        detail: { columnId },
        bubbles: true,
        composed: true,
      })
    );
  }

  private renderMoveMenu() {
    if (!this.openMenuCardId) return nothing;
    const card = this.safeCards.find((c) => c.id === this.openMenuCardId);
    if (!card) return nothing;

    const colCards = this.cardsForColumn(card.columnId);
    const idx = colCards.findIndex((c) => c.id === card.id);
    const otherCols = this.safeColumns.filter((col) => col.id !== card.columnId);

    return html`
      <div
        class="mi-move-menu"
        role="menu"
        aria-label="Move ${card.title}"
        @keydown=${this.handleMoveMenuKeyDown}
      >
        ${otherCols.length > 0
          ? html`
              <div class="mi-menu-label">Move to column</div>
              ${otherCols.map(
                (col) => html`
                  <button
                    type="button"
                    role="menuitem"
                    class="mi-menu-item"
                    @click=${() => {
                      this.closeMoveMenu(false);
                      this.moveCard(card.id, col.id);
                      this.refocusCard(card.id);
                    }}
                  >
                    <span>${col.title}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                `
              )}
              <div class="mi-menu-sep" role="separator"></div>
            `
          : nothing}
        <div class="mi-menu-label">Reorder</div>
        <button
          type="button"
          role="menuitem"
          class="mi-menu-item"
          ?disabled=${idx <= 0}
          @click=${() => {
            this.closeMoveMenu(false);
            this.moveCard(card.id, card.columnId, idx - 1);
            this.refocusCard(card.id);
          }}
        >
          <span>Move up</span>
          <span aria-hidden="true">↑</span>
        </button>
        <button
          type="button"
          role="menuitem"
          class="mi-menu-item"
          ?disabled=${idx < 0 || idx >= colCards.length - 1}
          @click=${() => {
            this.closeMoveMenu(false);
            this.moveCard(card.id, card.columnId, idx + 1);
            this.refocusCard(card.id);
          }}
        >
          <span>Move down</span>
          <span aria-hidden="true">↓</span>
        </button>
      </div>
    `;
  }

  private renderCard(card: MiKanbanCard) {
    const safeCover = sanitizeUrl(card.coverUrl, { allowDataImage: true });
    const safeCoverBg = sanitizeCssBackground(card.coverColor, '');
    const safeAvatar = sanitizeUrl(card.assignee?.avatar, { allowDataImage: true });
    const isDragging = this.draggingCardId === card.id;
    const isDropBefore = this.dropBeforeCardId === card.id;

    return html`
      <article
        part="card"
        class="mi-card ${isDragging ? 'mi-card--dragging' : ''} ${isDropBefore ? 'mi-card--over-before' : ''}"
        data-card-id=${card.id}
        tabindex="0"
        draggable=${String(!this.readonly)}
        aria-label="${card.title}${card.priority ? `, ${PRIORITY_LABEL[card.priority]} priority` : ''}${!this.readonly ? '. Press Alt plus Arrow keys to move.' : ''}"
        @dragstart=${(e: DragEvent) => this.handleDragStart(e, card)}
        @dragend=${this.handleDragEnd}
        @dragover=${(e: DragEvent) => this.handleCardDragOver(e, card.columnId, card.id)}
        @click=${() => this.handleCardClick(card)}
        @keydown=${(e: KeyboardEvent) => this.handleCardKeyDown(e, card)}
      >
        ${safeCover
          ? html`<div class="mi-cover"><img src=${safeCover} alt="" aria-hidden="true" /></div>`
          : safeCoverBg
            ? html`<div class="mi-cover" style="height:8px;background:${safeCoverBg}"></div>`
            : nothing}

        <div class="mi-card-top">
          <div class="mi-card-title">${card.title}</div>
          ${!this.readonly
            ? html`
                <button
                  type="button"
                  class="mi-move-btn"
                  aria-label="Move card ${card.title}"
                  aria-haspopup="menu"
                  aria-expanded=${String(this.openMenuCardId === card.id)}
                  @click=${(e: Event) => this.toggleMoveMenu(e, card.id)}
                >
                  ⋯
                </button>
              `
            : nothing}
        </div>

        ${card.description ? html`<p class="mi-card-desc">${card.description}</p>` : nothing}

        ${Array.isArray(card.tags) && card.tags.length > 0
          ? html`
              <div class="mi-tags">
                ${card.tags.map(
                  (tag) => html`<span class="mi-tag mi-tag--${tag.tone ?? 'neutral'}">${tag.label}</span>`
                )}
              </div>
            `
          : nothing}

        ${card.priority || card.dueDate || card.assignee || card.commentsCount || card.attachmentsCount
          ? html`
              <div class="mi-card-foot">
                <div class="mi-meta">
                  ${card.priority
                    ? html`
                        <span class="mi-priority mi-priority--${card.priority}">
                          <span class="mi-priority-dot" aria-hidden="true"></span>
                          ${PRIORITY_LABEL[card.priority]}
                        </span>
                      `
                    : nothing}
                  ${card.dueDate ? html`<span>${card.dueDate}</span>` : nothing}
                  ${typeof card.commentsCount === 'number' && card.commentsCount > 0
                    ? html`<span title="${card.commentsCount} comments"><span aria-hidden="true">💬</span> ${card.commentsCount}<span class="sr-only"> comments</span></span>`
                    : nothing}
                  ${typeof card.attachmentsCount === 'number' && card.attachmentsCount > 0
                    ? html`<span title="${card.attachmentsCount} attachments"><span aria-hidden="true">📎</span> ${card.attachmentsCount}<span class="sr-only"> attachments</span></span>`
                    : nothing}
                </div>
                ${card.assignee
                  ? html`
                      <span
                        class="mi-avatar"
                        role="img"
                        title=${card.assignee.name}
                        aria-label="Assigned to ${card.assignee.name}"
                      >
                        ${safeAvatar
                          ? html`<img src=${safeAvatar} alt="" aria-hidden="true" />`
                          : card.assignee.initials || getInitials(card.assignee.name)}
                      </span>
                    `
                  : nothing}
              </div>
            `
          : nothing}
      </article>
    `;
  }

  render() {
    const cols = this.safeColumns;
    const activeMobile = this.resolvedMobileColId;
    const mvClass = this.mobileView === 'scroll' ? 'mi-mv--scroll' : 'mi-mv--tabs';

    return html`
      <div part="base" role="region" aria-label=${this.boardLabel}>
        <div role="status" aria-live="polite" class="sr-only">${this.liveAnnouncement}</div>

        <div class="mi-kanban-container">
          <div class="mi-kanban-layout ${mvClass}">
            ${cols.length > 1
              ? html`
                  <div class="mi-mobile-tabs" role="group" aria-label="Board columns">
                    ${cols.map((col) => {
                      const count = this.cardsForColumn(col.id).length;
                      const selected = col.id === activeMobile;
                      return html`
                        <button
                          type="button"
                          class="mi-mobile-tab"
                          aria-pressed=${String(selected)}
                          @click=${() => {
                            this.activeMobileColId = col.id;
                          }}
                        >
                          <span>${col.title}</span>
                          <span>${count}</span>
                        </button>
                      `;
                    })}
                  </div>
                `
              : nothing}

            <div part="board" class="mi-board">
              ${cols.map((col) => {
                const colCards = this.cardsForColumn(col.id);
                const overLimit = typeof col.limit === 'number' && col.limit > 0 && colCards.length > col.limit;
                const isDropTarget = this.dropColumnId === col.id;
                const safeAccent = sanitizeCssColor(col.accent, '');

                return html`
                  <section
                    part="column"
                    class="mi-col ${isDropTarget ? 'mi-col--drop' : ''}"
                    data-column-id=${col.id}
                    data-mobile-hidden=${String(col.id !== activeMobile)}
                    aria-label="${col.title}, ${colCards.length} cards"
                    @dragover=${(e: DragEvent) => this.handleColumnDragOver(e, col.id)}
                    @drop=${(e: DragEvent) => this.handleColumnDrop(e, col.id)}
                  >
                    <div class="mi-col-accent" style=${safeAccent ? `background:${safeAccent}` : ''}></div>
                    <header class="mi-col-head">
                      <div class="mi-col-title-wrap">
                        <h3 class="mi-col-title">${col.title}</h3>
                        <span class="mi-col-count ${overLimit ? 'mi-col-count--over' : ''}">
                          ${col.limit ? `${colCards.length}/${col.limit}` : colCards.length}
                        </span>
                      </div>
                    </header>

                    <div class="mi-col-list">
                      ${colCards.length === 0
                        ? html`<div class="mi-empty">No cards yet</div>`
                        : colCards.map((card) => this.renderCard(card))}
                    </div>

                    ${this.showAddCard && !this.readonly
                      ? html`
                          <button
                            type="button"
                            class="mi-add-btn"
                            aria-label="Add card to ${col.title}"
                            @click=${() => this.handleAddClick(col.id)}
                          >
                            + Add card
                          </button>
                        `
                      : nothing}
                  </section>
                `;
              })}
            </div>
          </div>
        </div>

        ${this.renderMoveMenu()}
      </div>
    `;
  }
}

export function defineMiKanban(): void {
  if (typeof window !== 'undefined' && typeof customElements !== 'undefined' && !customElements.get('mi-kanban')) {
    customElements.define('mi-kanban', MiKanbanElement);
  }
}
