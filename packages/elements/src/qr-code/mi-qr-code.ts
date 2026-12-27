import { LitElement, css, html, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { sanitizeUrl } from '@mimas-ui/core';
import { sanitizeCssColor } from '../internal/safe-css.js';
import { encodeQrText, type QrMatrix } from './qrcodegen.js';

export type MiQrCodeVariant = 'squares' | 'rounded' | 'dots';
export type MiQrCodeEcLevel = 'L' | 'M' | 'Q' | 'H';

export interface MiQrCodeDownloadDetail {
  format: 'png' | 'svg';
  value: string;
  filename: string;
}

function escapeXmlAttr(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function isFinderModule(x: number, y: number, n: number): boolean {
  return (
    (x < 7 && y < 7) ||
    (x >= n - 7 && y < 7) ||
    (x < 7 && y >= n - 7)
  );
}

/**
 * `<mi-qr-code>` — Zero-dependency ISO/IEC 18004 vector QR code generator.
 *
 * Features rounded-dot orbital styling, automatic error-correction boost (`>= Q`)
 * whenever a center logo is attached, a guaranteed high-contrast light quiet zone
 * even in Dark Mode, plus built-in PNG and SVG export.
 */
export class MiQrCodeElement extends LitElement {
  static styles = css`
    :host {
      display: inline-block;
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

    .mi-qr-wrap {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
      max-width: 100%;
    }

    .mi-qr-frame {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 12px;
      border-radius: var(--mi-radius-lg, 14px);
      background: var(--mi-qr-frame-bg, #ffffff);
      border: 1px solid var(--mi-border, #e2e8f0);
      box-shadow: var(--mi-shadow-sm, 0 2px 8px rgb(15 23 42 / 6%));
      max-width: 100%;
    }

    .mi-qr-svg {
      display: block;
      max-width: 100%;
      height: auto;
      border-radius: var(--mi-radius-sm, 6px);
    }

    .mi-qr-logo-wrap {
      position: absolute;
      inset: 50% auto auto 50%;
      transform: translate(-50%, -50%);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: var(--mi-radius-md, 10px);
      background: #ffffff;
      box-shadow: 0 2px 8px rgb(15 23 42 / 14%);
      padding: 4px;
      overflow: hidden;
      pointer-events: none;
    }

    .mi-qr-logo-img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      display: block;
      border-radius: 6px;
    }

    .mi-qr-caption {
      font-size: 0.78rem;
      color: var(--mi-text-muted, #475569);
      text-align: center;
      max-width: 100%;
      overflow-wrap: anywhere;
    }

    .mi-qr-empty,
    .mi-qr-error {
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 16px;
      max-width: 100%;
      border-radius: var(--mi-radius-md, 10px);
      border: 1px dashed var(--mi-border-strong, #cbd5e1);
      color: var(--mi-text-muted, #475569);
      font-size: 0.8125rem;
      background: var(--mi-surface-alt, #f8fafc);
    }

    .mi-qr-error {
      color: var(--mi-danger-text, #b91c1c);
      border-color: var(--mi-danger, #dc2626);
      background: var(--mi-danger-bg, #fef2f2);
    }

    .mi-qr-actions {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 8px;
    }

    .mi-qr-btn {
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
      transition: border-color 150ms ease, background 150ms ease, color 150ms ease;
    }

    .mi-qr-btn:hover {
      border-color: var(--mi-primary, #7c3aed);
      color: var(--mi-primary-text, #6d28d9);
    }

    .mi-qr-btn:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #a78bfa);
      outline-offset: 2px;
    }

    @media (pointer: coarse) {
      .mi-qr-btn {
        min-height: 44px;
        padding: 0 14px;
      }
    }
  `;

  @property({ type: String }) value = '';
  @property({ type: Number }) size = 200;
  @property({ type: String, attribute: 'ec-level' }) ecLevel: MiQrCodeEcLevel = 'M';
  @property({ type: String }) variant: MiQrCodeVariant = 'rounded';
  @property({ type: String, attribute: 'fg-color' }) fgColor = '#0F172A';
  @property({ type: String, attribute: 'bg-color' }) bgColor = '#FFFFFF';
  @property({ type: Number, attribute: 'quiet-zone' }) quietZone = 4;
  @property({ type: String, attribute: 'logo-src' }) logoSrc = '';
  @property({ type: Number, attribute: 'logo-size-ratio' }) logoSizeRatio = 0.22;
  @property({ type: String }) label = 'QR code';
  @property({ type: String }) caption = '';
  @property({ type: Boolean }) downloadable = false;
  @property({ type: String }) filename = 'mimas-qr';

  @state() private hasSlottedLogo = false;
  private cachedMatrix: QrMatrix | null = null;
  private cachedError = '';
  private lastDispatchedError = '';

  private get clampedSize(): number {
    return Number.isFinite(this.size) ? Math.max(96, Math.min(640, Math.round(this.size))) : 200;
  }

  private get clampedQuietZone(): number {
    return Number.isFinite(this.quietZone) ? Math.max(0, Math.min(10, Math.round(this.quietZone))) : 4;
  }

  private get clampedLogoRatio(): number {
    return Number.isFinite(this.logoSizeRatio) ? Math.max(0.12, Math.min(0.28, this.logoSizeRatio)) : 0.22;
  }

  private get safeFgColor(): string {
    return sanitizeCssColor(this.fgColor, '#0F172A');
  }

  private get safeBgColor(): string {
    return sanitizeCssColor(this.bgColor, '#FFFFFF');
  }

  private get safeLogoUrl(): string {
    return sanitizeUrl(this.logoSrc, { allowDataImage: true });
  }

  private get hasLogo(): boolean {
    return Boolean(this.safeLogoUrl) || this.hasSlottedLogo;
  }

  private get effectiveEcLevel(): MiQrCodeEcLevel {
    if (this.hasLogo && (this.ecLevel === 'L' || this.ecLevel === 'M')) {
      return 'H';
    }
    return this.ecLevel === 'L' || this.ecLevel === 'M' || this.ecLevel === 'Q' || this.ecLevel === 'H'
      ? this.ecLevel
      : 'M';
  }

  private recomputeMatrix(): void {
    if (!this.value) {
      this.cachedMatrix = null;
      this.cachedError = '';
      this.lastDispatchedError = '';
      return;
    }
    try {
      this.cachedMatrix = encodeQrText(this.value, this.effectiveEcLevel);
      this.cachedError = '';
      this.lastDispatchedError = '';
    } catch (err) {
      this.cachedMatrix = null;
      this.cachedError = err instanceof Error ? err.message : 'Unable to encode QR payload.';
    }
  }

  willUpdate(changed: Map<string, unknown>): void {
    if (
      changed.has('value') ||
      changed.has('ecLevel') ||
      changed.has('logoSrc') ||
      changed.has('hasSlottedLogo')
    ) {
      this.recomputeMatrix();
    }
  }

  updated(): void {
    if (this.cachedError && this.cachedError !== this.lastDispatchedError) {
      this.lastDispatchedError = this.cachedError;
      this.dispatchEvent(
        new CustomEvent('mi-error', { detail: { message: this.cachedError }, bubbles: true, composed: true })
      );
    }
  }

  private getSlottedLogoImg(): HTMLImageElement | null {
    const slot = this.shadowRoot?.querySelector<HTMLSlotElement>('slot[name="logo"]');
    if (!slot) return null;
    for (const el of slot.assignedElements({ flatten: true })) {
      if (el instanceof HTMLImageElement) return el;
      const nested = el.querySelector('img');
      if (nested instanceof HTMLImageElement) return nested;
    }
    return null;
  }

  private getExportLogoUrl(): string {
    if (this.safeLogoUrl) return this.safeLogoUrl;
    const slottedImg = this.getSlottedLogoImg();
    if (!slottedImg) return '';
    return sanitizeUrl(slottedImg.getAttribute('src') || slottedImg.src, { allowDataImage: true });
  }

  private isInsideLogoBox(x: number, y: number, n: number, includeLogo = this.hasLogo): boolean {
    if (!includeLogo) return false;
    const boxModules = Math.ceil(n * this.clampedLogoRatio) + 1;
    const start = Math.floor((n - boxModules) / 2);
    const end = start + boxModules;
    return x >= start && x < end && y >= start && y < end;
  }

  private buildSvgElements(matrix: QrMatrix, includeLogoHole: boolean): { total: number; finderMarkup: string; dataMarkup: string } {
    const qz = this.clampedQuietZone;
    const n = matrix.size;
    const total = n + qz * 2;
    const fg = escapeXmlAttr(this.safeFgColor);
    const bg = escapeXmlAttr(this.safeBgColor);

    const finderOrigins: ReadonlyArray<readonly [number, number]> = [
      [qz, qz],
      [qz + n - 7, qz],
      [qz, qz + n - 7],
    ];

    const outerRx = this.variant === 'squares' ? 0 : 1.75;
    const innerRx = this.variant === 'squares' ? 0 : 1.05;
    const coreRx = this.variant === 'squares' ? 0 : 0.85;

    const finders = finderOrigins
      .map(
        ([ox, oy]) =>
          `<rect x="${ox}" y="${oy}" width="7" height="7" rx="${outerRx}" fill="${fg}"/>` +
          `<rect x="${ox + 1}" y="${oy + 1}" width="5" height="5" rx="${innerRx}" fill="${bg}"/>` +
          `<rect x="${ox + 2}" y="${oy + 2}" width="3" height="3" rx="${coreRx}" fill="${fg}"/>`
      )
      .join('');

    const parts: string[] = [];
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        if (!matrix.modules[y][x]) continue;
        if (isFinderModule(x, y, n)) continue;
        if (this.isInsideLogoBox(x, y, n, includeLogoHole)) continue;

        const px = qz + x;
        const py = qz + y;
        if (this.variant === 'dots' && !matrix.isFunction[y][x]) {
          parts.push(`<circle cx="${px + 0.5}" cy="${py + 0.5}" r="0.47" fill="${fg}"/>`);
        } else if (this.variant === 'rounded' || this.variant === 'dots') {
          parts.push(`<rect x="${px + 0.04}" y="${py + 0.04}" width="0.92" height="0.92" rx="0.24" fill="${fg}"/>`);
        } else {
          parts.push(`<rect x="${px}" y="${py}" width="1" height="1" fill="${fg}"/>`);
        }
      }
    }

    return { total, finderMarkup: finders, dataMarkup: parts.join('') };
  }

  /** Returns a standalone SVG string of the current QR code. */
  public toSvgString(): string {
    if (!this.cachedMatrix && this.value && !this.cachedError) this.recomputeMatrix();
    const matrix = this.cachedMatrix;
    if (!matrix) return '';
    const size = this.clampedSize;
    const bg = escapeXmlAttr(this.safeBgColor);
    const exportLogo = this.getExportLogoUrl();
    const { total, finderMarkup, dataMarkup } = this.buildSvgElements(matrix, Boolean(exportLogo));
    let logoMarkup = '';
    if (exportLogo) {
      const box = matrix.size * this.clampedLogoRatio;
      const bx = (total - box) / 2;
      const by = (total - box) / 2;
      logoMarkup =
        `<rect x="${(bx - 0.5).toFixed(2)}" y="${(by - 0.5).toFixed(2)}" width="${(box + 1).toFixed(2)}" height="${(box + 1).toFixed(2)}" rx="1" fill="#FFFFFF"/>` +
        `<image href="${escapeXmlAttr(exportLogo)}" x="${bx.toFixed(2)}" y="${by.toFixed(2)}" width="${box.toFixed(2)}" height="${box.toFixed(2)}" preserveAspectRatio="xMidYMid meet"/>`;
    }
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${total} ${total}" shape-rendering="geometricPrecision">` +
      `<rect width="${total}" height="${total}" fill="${bg}"/>` +
      finderMarkup +
      dataMarkup +
      logoMarkup +
      `</svg>`
    );
  }

  /** Renders the QR code onto an offscreen canvas and resolves to a PNG data URL. */
  public async toDataUrl(scale = 2): Promise<string> {
    if (typeof document === 'undefined') return '';
    if (!this.cachedMatrix && this.value && !this.cachedError) this.recomputeMatrix();
    const matrix = this.cachedMatrix;
    if (!matrix) return '';

    const pxSize = Math.max(128, Math.round(this.clampedSize * Math.max(1, Math.min(4, scale))));
    const canvas = document.createElement('canvas');
    canvas.width = pxSize;
    canvas.height = pxSize;
    const ctx = canvas.getContext('2d');
    if (!ctx) return '';

    const qz = this.clampedQuietZone;
    const n = matrix.size;
    const total = n + qz * 2;
    const unit = pxSize / total;
    const fg = this.safeFgColor;
    const bg = this.safeBgColor;
    const exportLogo = this.getExportLogoUrl();

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, pxSize, pxSize);

    const drawRoundedRect = (x: number, y: number, w: number, h: number, r: number) => {
      const rr = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + rr, y);
      ctx.arcTo(x + w, y, x + w, y + h, rr);
      ctx.arcTo(x + w, y + h, x, y + h, rr);
      ctx.arcTo(x, y + h, x, y, rr);
      ctx.arcTo(x, y, x + w, y, rr);
      ctx.closePath();
      ctx.fill();
    };

    const finderOrigins: ReadonlyArray<readonly [number, number]> = [
      [qz, qz],
      [qz + n - 7, qz],
      [qz, qz + n - 7],
    ];
    for (const [ox, oy] of finderOrigins) {
      ctx.fillStyle = fg;
      drawRoundedRect(ox * unit, oy * unit, 7 * unit, 7 * unit, this.variant === 'squares' ? 0 : 1.75 * unit);
      ctx.fillStyle = bg;
      drawRoundedRect((ox + 1) * unit, (oy + 1) * unit, 5 * unit, 5 * unit, this.variant === 'squares' ? 0 : 1.05 * unit);
      ctx.fillStyle = fg;
      drawRoundedRect((ox + 2) * unit, (oy + 2) * unit, 3 * unit, 3 * unit, this.variant === 'squares' ? 0 : 0.85 * unit);
    }

    ctx.fillStyle = fg;
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        if (!matrix.modules[y][x]) continue;
        if (isFinderModule(x, y, n)) continue;
        if (this.isInsideLogoBox(x, y, n, Boolean(exportLogo))) continue;

        const px = (qz + x) * unit;
        const py = (qz + y) * unit;
        if (this.variant === 'dots' && !matrix.isFunction[y][x]) {
          ctx.beginPath();
          ctx.arc(px + unit * 0.5, py + unit * 0.5, unit * 0.47, 0, Math.PI * 2);
          ctx.fill();
        } else if (this.variant === 'rounded' || this.variant === 'dots') {
          drawRoundedRect(px + unit * 0.04, py + unit * 0.04, unit * 0.92, unit * 0.92, unit * 0.24);
        } else {
          ctx.fillRect(px, py, unit + 0.2, unit + 0.2);
        }
      }
    }

    if (exportLogo) {
      await new Promise<void>((resolve) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          const box = pxSize * this.clampedLogoRatio;
          const bx = (pxSize - box) / 2;
          const by = (pxSize - box) / 2;
          ctx.fillStyle = '#FFFFFF';
          drawRoundedRect(bx - 4, by - 4, box + 8, box + 8, 10);
          try {
            ctx.drawImage(img, bx, by, box, box);
          } catch {
            // Ignore CORS draw failure; QR still scans cleanly via EC level H
          }
          resolve();
        };
        img.onerror = () => resolve();
        img.src = exportLogo;
      });
    }

    try {
      return canvas.toDataURL('image/png');
    } catch {
      return '';
    }
  }

  /** Downloads the current QR code as PNG or SVG. */
  public async download(format: 'png' | 'svg' = 'png', filename?: string): Promise<void> {
    if (typeof document === 'undefined' || !this.value) return;
    const safeName = (filename || this.filename || 'mimas-qr').replace(/[^a-zA-Z0-9._-]/g, '-');
    const finalName = safeName.endsWith(`.${format}`) ? safeName : `${safeName}.${format}`;

    let href = '';
    let objectUrl = '';
    if (format === 'svg') {
      const svg = this.toSvgString();
      if (!svg) return;
      const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
      objectUrl = URL.createObjectURL(blob);
      href = objectUrl;
    } else {
      href = await this.toDataUrl(2);
      if (!href) return;
    }

    const a = document.createElement('a');
    a.href = href;
    a.download = finalName;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();
    if (objectUrl) {
      setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    }

    this.dispatchEvent(
      new CustomEvent<MiQrCodeDownloadDetail>('mi-download', {
        detail: { format, value: this.value, filename: finalName },
        bubbles: true,
        composed: true,
      })
    );
  }

  private handleLogoSlotChange(e: Event): void {
    const slot = e.target as HTMLSlotElement;
    const hasMeaningfulNode = (node: Node): boolean => {
      if (node.nodeType === Node.TEXT_NODE) return Boolean(node.textContent?.trim());
      if (node.nodeType === Node.ELEMENT_NODE) {
        const el = node as Element;
        const tag = el.tagName.toUpperCase();
        if (tag === 'IMG' || tag === 'SVG' || tag === 'CANVAS') return true;
        return Array.from(el.childNodes).some(hasMeaningfulNode);
      }
      return false;
    };
    this.hasSlottedLogo = slot.assignedNodes({ flatten: true }).some(hasMeaningfulNode);
  }

  private renderSvg(matrix: QrMatrix) {
    const size = this.clampedSize;
    const qz = this.clampedQuietZone;
    const n = matrix.size;
    const total = n + qz * 2;
    const fg = this.safeFgColor;
    const bg = this.safeBgColor;

    const finderOrigins: ReadonlyArray<readonly [number, number]> = [
      [qz, qz],
      [qz + n - 7, qz],
      [qz, qz + n - 7],
    ];
    const outerRx = this.variant === 'squares' ? 0 : 1.75;
    const innerRx = this.variant === 'squares' ? 0 : 1.05;
    const coreRx = this.variant === 'squares' ? 0 : 0.85;

    const dataModules: Array<{ x: number; y: number; fn: boolean }> = [];
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        if (!matrix.modules[y][x]) continue;
        if (isFinderModule(x, y, n)) continue;
        if (this.isInsideLogoBox(x, y, n)) continue;
        dataModules.push({ x: qz + x, y: qz + y, fn: matrix.isFunction[y][x] });
      }
    }

    return html`
      <svg
        part="svg"
        class="mi-qr-svg"
        role="img"
        aria-label=${this.label || `QR code for ${this.value}`}
        width=${size}
        height=${size}
        viewBox="0 0 ${total} ${total}"
        shape-rendering="geometricPrecision"
      >
        <rect width=${total} height=${total} fill=${bg}></rect>
        ${finderOrigins.map(
          ([ox, oy]) => html`
            <rect x=${ox} y=${oy} width="7" height="7" rx=${outerRx} fill=${fg}></rect>
            <rect x=${ox + 1} y=${oy + 1} width="5" height="5" rx=${innerRx} fill=${bg}></rect>
            <rect x=${ox + 2} y=${oy + 2} width="3" height="3" rx=${coreRx} fill=${fg}></rect>
          `
        )}
        ${this.variant === 'dots'
          ? dataModules.map((m) =>
              m.fn
                ? html`<rect x=${m.x + 0.04} y=${m.y + 0.04} width="0.92" height="0.92" rx="0.24" fill=${fg}></rect>`
                : html`<circle cx=${m.x + 0.5} cy=${m.y + 0.5} r="0.47" fill=${fg}></circle>`
            )
          : this.variant === 'rounded'
            ? dataModules.map(
                (m) =>
                  html`<rect
                    x=${m.x + 0.04}
                    y=${m.y + 0.04}
                    width="0.92"
                    height="0.92"
                    rx="0.24"
                    fill=${fg}
                  ></rect>`
              )
            : dataModules.map(
                (m) => html`<rect x=${m.x} y=${m.y} width="1" height="1" fill=${fg}></rect>`
              )}
      </svg>
    `;
  }

  render() {
    const size = this.clampedSize;
    const matrix = this.cachedMatrix;
    const error = this.cachedError;
    const logoPx = Math.round(size * this.clampedLogoRatio);
    const safeLogo = this.safeLogoUrl;

    return html`
      <div part="base" class="mi-qr-wrap">
        ${error
          ? html`<div class="mi-qr-error" role="alert" style="width:${size}px;min-height:${size}px">${error}</div>`
          : !matrix
            ? html`<div class="mi-qr-empty" style="width:${size}px;height:${size}px">Enter a value to generate a QR code</div>`
            : html`
                <div part="frame" class="mi-qr-frame">
                  ${this.renderSvg(matrix)}
                  <div
                    class="mi-qr-logo-wrap"
                    style="width:${logoPx}px;height:${logoPx}px;display:${this.hasLogo ? 'inline-flex' : 'none'}"
                  >
                    ${safeLogo
                      ? html`<img class="mi-qr-logo-img" src=${safeLogo} alt="" aria-hidden="true" />`
                      : nothing}
                    <slot name="logo" @slotchange=${this.handleLogoSlotChange}></slot>
                  </div>
                </div>
              `}
        ${this.caption ? html`<div part="caption" class="mi-qr-caption">${this.caption}</div>` : nothing}
        ${this.downloadable && matrix
          ? html`
              <div part="actions" class="mi-qr-actions">
                <button type="button" class="mi-qr-btn" @click=${() => void this.download('png')}>
                  Download PNG
                </button>
                <button type="button" class="mi-qr-btn" @click=${() => void this.download('svg')}>
                  Download SVG
                </button>
              </div>
            `
          : nothing}
      </div>
    `;
  }
}

export function defineMiQrCode(): void {
  if (typeof window !== 'undefined' && typeof customElements !== 'undefined' && !customElements.get('mi-qr-code')) {
    customElements.define('mi-qr-code', MiQrCodeElement);
  }
}
