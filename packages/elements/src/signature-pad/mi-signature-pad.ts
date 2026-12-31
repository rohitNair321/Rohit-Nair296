import { LitElement, css, html, nothing } from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { sanitizeCssColor } from '../internal/safe-css.js';
import { defaultTrueBooleanConverter } from '../internal/converters.js';

export interface MiSignaturePoint {
  x: number;
  y: number;
  pressure?: number;
}

export interface MiSignatureStroke {
  color: string;
  width: number;
  points: MiSignaturePoint[];
}

export type MiSignatureMode = 'draw' | 'type';

export interface MiSignatureChangeDetail {
  empty: boolean;
  mode: MiSignatureMode;
  dataUrl: string;
  svg: string;
  strokeCount: number;
  typedText: string;
}

export interface MiSignatureApproveDetail {
  mode: MiSignatureMode;
  dataUrl: string;
  svg: string;
  typedText: string;
}

const DEFAULT_COLORS = ['#0F172A', '#1D4ED8', '#6D28D9', '#0F766E'];

function escapeXml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * `<mi-signature-pad>` — DPR-scaled vector-stroke signature canvas with accessible Type mode.
 *
 * Stores normalized vector strokes for crisp Retina redraws and clean SVG/PNG exports,
 * enforces `touch-action: none` for smooth touch/stylus drawing, supports `Ctrl/Cmd+Z` undo,
 * and includes an accessible "Type signature" mode for keyboard-only users.
 */
export class MiSignaturePadElement extends LitElement {
  static styles = css`
    :host {
      display: block;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0f172a);
      max-width: 100%;
      min-width: 0;
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    .mi-sig-card {
      border: 1px solid var(--mi-border, #e2e8f0);
      border-radius: var(--mi-radius-lg, 14px);
      background: var(--mi-surface, #ffffff);
      overflow: hidden;
      box-shadow: var(--mi-shadow-sm, 0 2px 8px rgb(15 23 42 / 5%));
    }

    .mi-sig-header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 14px;
      border-bottom: 1px solid var(--mi-border, #e2e8f0);
      background: var(--mi-surface-alt, #f8fafc);
    }

    .mi-sig-label {
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--mi-text, #0f172a);
    }

    .mi-sig-tools {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
    }

    .mi-mode-group {
      display: inline-flex;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid var(--mi-border, #e2e8f0);
      background: var(--mi-surface, #ffffff);
      padding: 2px;
      gap: 2px;
    }

    .mi-mode-btn {
      appearance: none;
      border: none;
      background: transparent;
      color: var(--mi-text-muted, #475569);
      font-family: inherit;
      font-size: 0.76rem;
      font-weight: 600;
      padding: 4px 10px;
      border-radius: 6px;
      cursor: pointer;
    }

    .mi-mode-btn[aria-pressed='true'] {
      background: var(--mi-primary, #7c3aed);
      color: var(--mi-primary-fg, #ffffff);
    }

    .mi-mode-btn:focus-visible,
    .mi-swatch:focus-visible,
    .mi-action-btn:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #a78bfa);
      outline-offset: 2px;
    }

    .mi-swatches {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    .mi-swatch {
      appearance: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      border-radius: 999px;
      border: none;
      background: transparent;
      cursor: pointer;
      padding: 0;
      transition: transform 120ms ease;
    }

    .mi-swatch-dot {
      display: block;
      width: 20px;
      height: 20px;
      border-radius: 999px;
      border: 2px solid var(--mi-surface, #ffffff);
      box-shadow: 0 0 0 1px var(--mi-border-strong, #cbd5e1);
    }

    .mi-swatch:hover {
      transform: scale(1.08);
    }

    .mi-swatch[aria-pressed='true'] .mi-swatch-dot {
      box-shadow: 0 0 0 2px var(--mi-primary, #7c3aed);
    }

    .mi-stage {
      position: relative;
      width: 100%;
      background: var(--mi-sig-bg, #ffffff);
      border-bottom: 1px solid var(--mi-border, #e2e8f0);
    }

    .mi-canvas {
      display: block;
      width: 100%;
      height: 100%;
      touch-action: none;
      cursor: crosshair;
      user-select: none;
    }

    :host([disabled]) .mi-canvas,
    :host([readonly]) .mi-canvas {
      cursor: not-allowed;
      opacity: 0.7;
    }

    .mi-baseline {
      position: absolute;
      left: 20px;
      right: 20px;
      bottom: 26px;
      display: flex;
      align-items: flex-end;
      gap: 8px;
      pointer-events: none;
      user-select: none;
      color: #64748b;
    }

    .mi-baseline-x {
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 0.95rem;
      font-weight: 700;
      line-height: 1;
      opacity: 0.7;
    }

    .mi-baseline-line {
      flex: 1;
      border-bottom: 1.5px dashed #cbd5e1;
      margin-bottom: 3px;
    }

    .mi-placeholder {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.85rem;
      color: #64748b;
      pointer-events: none;
      user-select: none;
    }

    .mi-type-stage {
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 12px;
      padding: 18px 20px;
      background: var(--mi-sig-bg, #ffffff);
      color: #0f172a;
      border-bottom: 1px solid var(--mi-border, #e2e8f0);
    }

    .mi-type-input {
      width: 100%;
      min-height: 44px;
      padding: 10px 12px;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid #cbd5e1;
      background: #ffffff;
      color: #0f172a;
      font-family: inherit;
      font-size: 16px;
    }

    .mi-type-input:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #a78bfa);
      outline-offset: 1px;
    }

    .mi-type-preview {
      min-height: 68px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'Brush Script MT', 'Segoe Script', 'Snell Roundhand', Georgia, cursive;
      font-style: italic;
      font-size: clamp(1.75rem, 4vw, 2.35rem);
      line-height: 1.2;
      border-bottom: 1.5px dashed #cbd5e1;
      padding: 6px 8px;
      text-align: center;
      word-break: break-word;
    }

    .mi-footer {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 10px 14px;
      background: var(--mi-surface, #ffffff);
    }

    .mi-hint {
      font-size: 0.75rem;
      color: var(--mi-text-muted, #475569);
    }

    .mi-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }

    .mi-action-btn {
      appearance: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      height: 34px;
      padding: 0 12px;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid var(--mi-border, #e2e8f0);
      background: var(--mi-surface, #ffffff);
      color: var(--mi-text, #0f172a);
      font-family: inherit;
      font-size: 0.8rem;
      font-weight: 500;
      cursor: pointer;
      transition: background 150ms ease, border-color 150ms ease, color 150ms ease;
    }

    .mi-action-btn:hover:not(:disabled) {
      border-color: var(--mi-primary, #7c3aed);
      color: var(--mi-primary-text, #6d28d9);
    }

    .mi-action-btn:disabled {
      opacity: 0.48;
      cursor: not-allowed;
    }

    .mi-action-btn--primary {
      background: var(--mi-primary, #7c3aed);
      border-color: var(--mi-primary, #7c3aed);
      color: var(--mi-primary-fg, #ffffff);
    }

    .mi-action-btn--primary:hover:not(:disabled) {
      background: var(--mi-primary-hover, #6d28d9);
      border-color: var(--mi-primary-hover, #6d28d9);
      color: var(--mi-primary-fg, #ffffff);
    }

    @media (pointer: coarse) {
      .mi-mode-btn,
      .mi-action-btn {
        min-height: 44px;
      }

      .mi-swatch {
        width: 44px;
        height: 44px;
      }

      .mi-swatch-dot {
        width: 24px;
        height: 24px;
      }
    }
  `;

  @property({ type: String }) value = '';
  @property({ type: String }) label = 'Signature';
  @property({ type: String }) placeholder = 'Sign above the line';
  @property({ type: Number }) height = 180;
  @property({ type: String, attribute: 'pen-color' }) penColor = '#0F172A';
  @property({ type: Number, attribute: 'pen-width' }) penWidth = 2.5;
  @property({ attribute: false }) penColors: string[] = DEFAULT_COLORS;
  @property({ attribute: 'show-swatches', converter: defaultTrueBooleanConverter }) showSwatches = true;
  @property({ attribute: 'show-baseline', converter: defaultTrueBooleanConverter }) showBaseline = true;
  @property({ attribute: 'allow-type-mode', converter: defaultTrueBooleanConverter }) allowTypeMode = true;
  @property({ attribute: 'show-actions', converter: defaultTrueBooleanConverter }) showActions = true;
  @property({ type: String, attribute: 'approve-label' }) approveLabel = 'Approve';
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: Boolean, reflect: true }) readonly = false;

  @state() private mode: MiSignatureMode = 'draw';
  @state() private activePenColor = '#0F172A';
  @state() private strokes: MiSignatureStroke[] = [];
  @state() private typedText = '';

  @query('.mi-canvas') private canvasEl?: HTMLCanvasElement;
  @query('.mi-stage') private stageEl?: HTMLElement;

  private activeStroke: MiSignatureStroke | null = null;
  private activePointerId: number | null = null;
  private logicalWidth = 480;
  private logicalHeight = 180;
  private ro?: ResizeObserver;

  private get clampedHeight(): number {
    return Number.isFinite(this.height) ? Math.max(100, Math.min(480, Math.round(this.height))) : 180;
  }

  private get clampedPenWidth(): number {
    return Number.isFinite(this.penWidth) ? Math.max(1, Math.min(12, this.penWidth)) : 2.5;
  }

  private get isInteractive(): boolean {
    return !this.disabled && !this.readonly;
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.logicalHeight = this.clampedHeight;
    this.activePenColor = sanitizeCssColor(this.penColor, '#0F172A');
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.ro?.disconnect();
    this.ro = undefined;
  }

  firstUpdated(): void {
    this.setupCanvas();
  }

  willUpdate(changed: Map<string, unknown>): void {
    if (changed.has('penColor')) {
      this.activePenColor = sanitizeCssColor(this.penColor, '#0F172A');
    }
    if (changed.has('allowTypeMode') && !this.allowTypeMode && this.mode === 'type') {
      this.mode = 'draw';
    }
  }

  updated(changed: Map<string, unknown>): void {
    if (changed.has('value') && !this.value && !this.isEmpty()) {
      this.strokes = [];
      this.activeStroke = null;
      this.typedText = '';
      this.redrawCanvas();
    }
    if (changed.has('height') || changed.has('mode')) {
      if (this.mode === 'draw') {
        this.setupCanvas();
      } else {
        this.logicalHeight = this.clampedHeight;
      }
    }
  }

  private setupCanvas(): void {
    if (typeof window === 'undefined' || !this.canvasEl || !this.stageEl) return;
    const syncSize = () => {
      if (!this.canvasEl || !this.stageEl) return;
      const rect = this.stageEl.getBoundingClientRect();
      const w = Math.max(200, Math.round(rect.width || 480));
      const h = this.clampedHeight;
      const dpr = Math.max(1, Math.min(3, window.devicePixelRatio || 1));

      if (this.logicalWidth > 0 && this.logicalHeight > 0 && (w !== this.logicalWidth || h !== this.logicalHeight) && this.strokes.length > 0) {
        const sx = w / this.logicalWidth;
        const sy = h / this.logicalHeight;
        this.strokes = this.strokes.map((st) => ({
          ...st,
          points: st.points.map((pt) => ({ ...pt, x: pt.x * sx, y: pt.y * sy })),
        }));
      }

      this.logicalWidth = w;
      this.logicalHeight = h;
      this.canvasEl.width = Math.round(w * dpr);
      this.canvasEl.height = Math.round(h * dpr);
      this.redrawCanvas();
    };

    syncSize();
    this.ro?.disconnect();
    if (typeof ResizeObserver !== 'undefined') {
      this.ro = new ResizeObserver(() => syncSize());
      this.ro.observe(this.stageEl);
    }
  }

  private drawStrokesOnContext(ctx: CanvasRenderingContext2D, strokes: readonly MiSignatureStroke[]): void {
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const stroke of strokes) {
      if (stroke.points.length === 0) continue;
      ctx.strokeStyle = stroke.color;
      ctx.fillStyle = stroke.color;
      ctx.lineWidth = stroke.width;

      if (stroke.points.length === 1) {
        const p = stroke.points[0];
        ctx.beginPath();
        ctx.arc(p.x, p.y, stroke.width / 2, 0, Math.PI * 2);
        ctx.fill();
        continue;
      }

      ctx.beginPath();
      ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
      for (let i = 1; i < stroke.points.length - 1; i++) {
        const curr = stroke.points[i];
        const next = stroke.points[i + 1];
        const midX = (curr.x + next.x) / 2;
        const midY = (curr.y + next.y) / 2;
        ctx.quadraticCurveTo(curr.x, curr.y, midX, midY);
      }
      const last = stroke.points[stroke.points.length - 1];
      ctx.lineTo(last.x, last.y);
      ctx.stroke();
    }
  }

  private redrawCanvas(): void {
    if (!this.canvasEl) return;
    const ctx = this.canvasEl.getContext('2d');
    if (!ctx) return;
    const dpr = this.canvasEl.width / Math.max(1, this.logicalWidth);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, this.logicalWidth, this.logicalHeight);
    this.drawStrokesOnContext(ctx, this.strokes);
    if (this.activeStroke) {
      this.drawStrokesOnContext(ctx, [this.activeStroke]);
    }
  }

  private getCanvasPoint(e: PointerEvent): MiSignaturePoint {
    const rect = this.canvasEl?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    const scaleX = this.logicalWidth / Math.max(1, rect.width);
    const scaleY = this.logicalHeight / Math.max(1, rect.height);
    return {
      x: Math.max(0, Math.min(this.logicalWidth, (e.clientX - rect.left) * scaleX)),
      y: Math.max(0, Math.min(this.logicalHeight, (e.clientY - rect.top) * scaleY)),
      pressure: e.pressure,
    };
  }

  private handlePointerDown(e: PointerEvent): void {
    if (!this.isInteractive || e.button !== 0 || !this.canvasEl || this.activePointerId !== null) return;
    e.preventDefault();
    this.activePointerId = e.pointerId;
    try {
      this.canvasEl.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events in headless environments without active pointer IDs
    }
    const pt = this.getCanvasPoint(e);
    this.activeStroke = {
      color: this.activePenColor,
      width: this.clampedPenWidth,
      points: [pt],
    };
    this.redrawCanvas();
  }

  private handlePointerMove(e: PointerEvent): void {
    if (!this.activeStroke || e.pointerId !== this.activePointerId) return;
    e.preventDefault();
    const pt = this.getCanvasPoint(e);
    const prev = this.activeStroke.points[this.activeStroke.points.length - 1];
    const dx = pt.x - prev.x;
    const dy = pt.y - prev.y;
    if (dx * dx + dy * dy >= 2.25) {
      this.activeStroke.points.push(pt);
      this.redrawCanvas();
    }
  }

  private finishStroke(e: PointerEvent): void {
    if (!this.activeStroke || e.pointerId !== this.activePointerId) return;
    const finished = this.activeStroke;
    this.activeStroke = null;
    this.activePointerId = null;
    if (this.canvasEl) {
      try {
        if (this.canvasEl.hasPointerCapture(e.pointerId)) {
          this.canvasEl.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore synthetic release errors
      }
    }
    this.strokes = [...this.strokes, finished];
    this.redrawCanvas();
    this.emitChange();
  }

  private handleCardKeyDown(e: KeyboardEvent): void {
    if (!this.isInteractive || this.mode !== 'draw') return;
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z' && !e.shiftKey) {
      e.preventDefault();
      this.undo();
    }
  }

  private handleTypedInput(e: Event): void {
    if (!this.isInteractive) return;
    this.typedText = (e.target as HTMLInputElement).value;
    this.emitChange();
  }

  private switchMode(next: MiSignatureMode): void {
    if (!this.isInteractive || next === this.mode) return;
    this.mode = next;
    this.emitChange();
  }

  private selectColor(color: string): void {
    if (!this.isInteractive) return;
    this.activePenColor = sanitizeCssColor(color, '#0F172A');
    if (this.mode === 'type' && this.typedText.trim()) {
      this.emitChange();
    }
  }

  /** Returns true when no strokes (draw mode) or no text (type mode) exist. */
  public isEmpty(): boolean {
    if (this.mode === 'type') return this.typedText.trim().length === 0;
    return this.strokes.length === 0;
  }

  /** Returns a shallow clone of recorded vector strokes. */
  public getStrokes(): MiSignatureStroke[] {
    return this.strokes.map((s) => ({
      color: s.color,
      width: s.width,
      points: s.points.map((p) => ({ ...p })),
    }));
  }

  /** Removes the most recent stroke (draw mode). */
  public undo(): void {
    if (!this.isInteractive || this.mode !== 'draw' || this.strokes.length === 0) return;
    this.strokes = this.strokes.slice(0, -1);
    this.redrawCanvas();
    this.emitChange();
  }

  /** Clears all strokes and typed signature text. */
  public clear(): void {
    if (!this.isInteractive) return;
    this.strokes = [];
    this.activeStroke = null;
    this.typedText = '';
    this.value = '';
    this.redrawCanvas();
    this.dispatchEvent(new CustomEvent('mi-clear', { detail: {}, bubbles: true, composed: true }));
    this.emitChange();
  }

  /** Exports the signature as clean vector SVG markup. */
  public toSvgString(): string {
    const w = Math.max(200, Math.round(this.logicalWidth));
    const h = this.clampedHeight;

    if (this.mode === 'type') {
      const text = this.typedText.trim();
      if (!text) return '';
      const color = escapeXml(this.activePenColor);
      return (
        `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">` +
        `<text x="${Math.round(w / 2)}" y="${Math.round(h * 0.62)}" text-anchor="middle" ` +
        `font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="38" fill="${color}">` +
        `${escapeXml(text)}</text></svg>`
      );
    }

    if (this.strokes.length === 0) return '';
    const paths = this.strokes
      .map((stroke) => {
        const color = escapeXml(stroke.color);
        if (stroke.points.length === 1) {
          const p = stroke.points[0];
          return `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${(stroke.width / 2).toFixed(1)}" fill="${color}"/>`;
        }
        let d = `M ${stroke.points[0].x.toFixed(1)} ${stroke.points[0].y.toFixed(1)}`;
        for (let i = 1; i < stroke.points.length - 1; i++) {
          const curr = stroke.points[i];
          const next = stroke.points[i + 1];
          const midX = ((curr.x + next.x) / 2).toFixed(1);
          const midY = ((curr.y + next.y) / 2).toFixed(1);
          d += ` Q ${curr.x.toFixed(1)} ${curr.y.toFixed(1)} ${midX} ${midY}`;
        }
        const last = stroke.points[stroke.points.length - 1];
        d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
        return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${stroke.width}" stroke-linecap="round" stroke-linejoin="round"/>`;
      })
      .join('');

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${paths}</svg>`;
  }

  /** Exports the signature as a HiDPI PNG or JPEG data URL. */
  public toDataUrl(type: 'image/png' | 'image/jpeg' = 'image/png', backgroundColor?: string): string {
    if (typeof document === 'undefined' || this.isEmpty()) return '';
    const dpr = typeof window !== 'undefined' ? Math.max(1, Math.min(2, window.devicePixelRatio || 1)) : 2;
    const w = Math.max(200, Math.round(this.logicalWidth));
    const h = this.clampedHeight;

    const out = document.createElement('canvas');
    out.width = Math.round(w * dpr);
    out.height = Math.round(h * dpr);
    const ctx = out.getContext('2d');
    if (!ctx) return '';

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (backgroundColor || type === 'image/jpeg') {
      ctx.fillStyle = backgroundColor || '#FFFFFF';
      ctx.fillRect(0, 0, w, h);
    }

    if (this.mode === 'type') {
      ctx.fillStyle = this.activePenColor;
      ctx.font = `italic 38px Georgia, "Times New Roman", serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(this.typedText.trim(), w / 2, h * 0.55, Math.max(80, w - 24));
    } else {
      this.drawStrokesOnContext(ctx, this.strokes);
    }

    try {
      return out.toDataURL(type);
    } catch {
      return '';
    }
  }

  private emitChange(): void {
    const empty = this.isEmpty();
    const dataUrl = empty ? '' : this.toDataUrl('image/png');
    const svg = empty ? '' : this.toSvgString();
    this.value = dataUrl;
    this.dispatchEvent(
      new CustomEvent<MiSignatureChangeDetail>('mi-change', {
        detail: {
          empty,
          mode: this.mode,
          dataUrl,
          svg,
          strokeCount: this.strokes.length,
          typedText: this.typedText.trim(),
        },
        bubbles: true,
        composed: true,
      })
    );
  }

  private handleApprove(): void {
    if (!this.isInteractive || this.isEmpty()) return;
    const dataUrl = this.toDataUrl('image/png');
    const svg = this.toSvgString();
    this.value = dataUrl;
    this.dispatchEvent(
      new CustomEvent<MiSignatureApproveDetail>('mi-approve', {
        detail: {
          mode: this.mode,
          dataUrl,
          svg,
          typedText: this.typedText.trim(),
        },
        bubbles: true,
        composed: true,
      })
    );
  }

  render() {
    const rawColors = Array.isArray(this.penColors) && this.penColors.length > 0 ? this.penColors : DEFAULT_COLORS;
    const colors = rawColors.map((c) => sanitizeCssColor(c, '#0F172A'));
    const empty = this.isEmpty();
    const h = this.clampedHeight;

    return html`
      <div part="base" class="mi-sig-card" @keydown=${this.handleCardKeyDown}>
        <div part="header" class="mi-sig-header">
          <span class="mi-sig-label">${this.label}</span>
          <div class="mi-sig-tools">
            ${this.showSwatches
              ? html`
                  <div class="mi-swatches" role="group" aria-label="Ink color">
                    ${colors.map(
                      (c) => html`
                        <button
                          type="button"
                          class="mi-swatch"
                          aria-label="Ink color ${c}"
                          aria-pressed=${String(this.activePenColor.toLowerCase() === c.toLowerCase())}
                          ?disabled=${!this.isInteractive}
                          @click=${() => this.selectColor(c)}
                        >
                          <span class="mi-swatch-dot" style="background:${c}"></span>
                        </button>
                      `
                    )}
                  </div>
                `
              : nothing}
            ${this.allowTypeMode
              ? html`
                  <div class="mi-mode-group" role="group" aria-label="Signature input mode">
                    <button
                      type="button"
                      class="mi-mode-btn"
                      aria-pressed=${String(this.mode === 'draw')}
                      ?disabled=${!this.isInteractive}
                      @click=${() => this.switchMode('draw')}
                    >
                      Draw
                    </button>
                    <button
                      type="button"
                      class="mi-mode-btn"
                      aria-pressed=${String(this.mode === 'type')}
                      ?disabled=${!this.isInteractive}
                      @click=${() => this.switchMode('type')}
                    >
                      Type
                    </button>
                  </div>
                `
              : nothing}
          </div>
        </div>

        ${this.mode === 'draw'
          ? html`
              <div part="stage" class="mi-stage" style="height:${h}px">
                <canvas
                  part="canvas"
                  class="mi-canvas"
                  tabindex=${this.isInteractive ? '0' : '-1'}
                  role="img"
                  aria-label="${this.label} drawing area${empty ? ', empty' : `, ${this.strokes.length} strokes`}"
                  @pointerdown=${this.handlePointerDown}
                  @pointermove=${this.handlePointerMove}
                  @pointerup=${this.finishStroke}
                  @pointercancel=${this.finishStroke}
                ></canvas>
                ${this.showBaseline
                  ? html`
                      <div class="mi-baseline" aria-hidden="true">
                        <span class="mi-baseline-x">X</span>
                        <span class="mi-baseline-line"></span>
                      </div>
                    `
                  : nothing}
                ${empty && this.placeholder
                  ? html`<div class="mi-placeholder" aria-hidden="true">${this.placeholder}</div>`
                  : nothing}
              </div>
            `
          : html`
              <div part="stage" class="mi-type-stage" style="min-height:${h}px">
                <input
                  type="text"
                  class="mi-type-input"
                  aria-label="Type your full name as signature"
                  placeholder="Type your full name..."
                  .value=${this.typedText}
                  ?disabled=${this.disabled}
                  ?readonly=${this.readonly}
                  @input=${this.handleTypedInput}
                />
                <div class="mi-type-preview" style="color:${this.activePenColor}">
                  ${this.typedText.trim() || 'Your signature preview'}
                </div>
              </div>
            `}

        ${this.showActions
          ? html`
              <div part="footer" class="mi-footer">
                <span class="mi-hint">
                  ${this.mode === 'draw' ? 'Draw with mouse, touch, or stylus · Ctrl+Z to undo' : 'Accessible typed signature'}
                </span>
                <div class="mi-actions">
                  ${this.mode === 'draw'
                    ? html`
                        <button
                          type="button"
                          class="mi-action-btn"
                          ?disabled=${!this.isInteractive || this.strokes.length === 0}
                          @click=${() => this.undo()}
                        >
                          Undo
                        </button>
                      `
                    : nothing}
                  <button
                    type="button"
                    class="mi-action-btn"
                    ?disabled=${!this.isInteractive || empty}
                    @click=${() => this.clear()}
                  >
                    Clear
                  </button>
                  <button
                    type="button"
                    class="mi-action-btn mi-action-btn--primary"
                    ?disabled=${!this.isInteractive || empty}
                    @click=${this.handleApprove}
                  >
                    ${this.approveLabel}
                  </button>
                </div>
              </div>
            `
          : nothing}
      </div>
    `;
  }
}

export function defineMiSignaturePad(): void {
  if (typeof window !== 'undefined' && typeof customElements !== 'undefined' && !customElements.get('mi-signature-pad')) {
    customElements.define('mi-signature-pad', MiSignaturePadElement);
  }
}
