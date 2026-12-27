import { LitElement, css, html, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { pushOverlay } from '../internal/overlay-stack.js';

export type MiAiEditorFormat = 'bold' | 'italic' | 'underline' | 'strike' | 'code';

export interface MiAiEditorChangeDetail {
  text: string;
  html: string;
}

export interface MiAiEditorRequestDetail {
  selectedText: string;
  action: string;
}

const ALLOWED_TAGS = new Set(['P', 'BR', 'STRONG', 'B', 'EM', 'I', 'U', 'S', 'CODE']);

/**
 * Strictly builds clean allowlisted DOM nodes from raw text/markup without ever assigning
 * untrusted HTML directly to the live editable DOM (blocks `<script>`, `onerror`, `style`, etc.).
 */
function buildSanitizedFragment(raw: string): DocumentFragment {
  const frag = document.createDocumentFragment();
  if (!raw) return frag;

  if (typeof DOMParser === 'undefined') {
    const p = document.createElement('p');
    p.textContent = raw;
    frag.appendChild(p);
    return frag;
  }

  const parsed = new DOMParser().parseFromString(raw, 'text/html');
  const walk = (node: Node, target: Node) => {
    for (const child of Array.from(node.childNodes)) {
      if (child.nodeType === Node.TEXT_NODE) {
        target.appendChild(document.createTextNode(child.textContent ?? ''));
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        const el = child as HTMLElement;
        const tag = el.tagName.toUpperCase();
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'IFRAME' || tag === 'OBJECT') {
          continue;
        }
        if (ALLOWED_TAGS.has(tag)) {
          const clean = document.createElement(tag.toLowerCase());
          walk(el, clean);
          target.appendChild(clean);
        } else {
          walk(el, target);
        }
      }
    }
  };
  walk(parsed.body, frag);
  return frag;
}

function serializeSanitizedNode(root: HTMLElement): string {
  const escape = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const serialize = (node: Node): string => {
    if (node.nodeType === Node.TEXT_NODE) return escape(node.textContent ?? '');
    if (node.nodeType !== Node.ELEMENT_NODE) return '';
    const el = node as HTMLElement;
    const tag = el.tagName.toUpperCase();
    if (tag === 'BR') return '<br>';
    const inner = Array.from(el.childNodes).map(serialize).join('');
    if (ALLOWED_TAGS.has(tag)) {
      const lower = tag.toLowerCase();
      return `<${lower}>${inner}</${lower}>`;
    }
    if (tag === 'DIV') return inner ? `<p>${inner}</p>` : '';
    return inner;
  };
  return Array.from(root.childNodes).map(serialize).join('');
}

/**
 * Mimas UI AI Selection Editor (`<mi-ai-editor>`)
 *
 * Strictly scoped XSS-safe writing surface featuring:
 * - Floating selection pill (`Ask AI | B | I | U | S | </>`) on desktop
 * - Sticky top toolbar on touch devices (`@media (pointer: coarse)`, avoiding iOS/Android callout clash)
 * - Plain-text paste only + strict allowlist DOM serializer (`p, br, strong, em, u, s, code`)
 * - Headless `mi-ai-request` event + public `replaceSelection(text)` helper for AI rewrites
 */
export class MiAiEditorElement extends LitElement {
  static override styles = css`
    :host {
      display: block;
      min-width: 0;
      max-width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
    }

    .mi-editor-shell {
      position: relative;
      border-radius: var(--mi-radius-xl, 16px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      box-shadow: var(--mi-shadow-sm, 0 1px 3px rgba(15, 23, 42, 0.06));
      overflow: hidden;
    }

    .mi-editor-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 8px 14px;
      border-bottom: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FAFC);
      font-size: 0.78rem;
      color: var(--mi-text-muted, #475569);
    }

    .mi-editor-label {
      font-weight: 600;
      color: var(--mi-text, #0F172A);
    }

    .mi-toolbar {
      position: fixed;
      top: 0;
      left: 0;
      z-index: var(--mi-z-popover, 1300);
      display: inline-flex;
      align-items: center;
      gap: 2px;
      padding: 4px 6px;
      border-radius: 999px;
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      box-shadow: var(--mi-shadow-lg, 0 14px 36px rgba(15, 23, 42, 0.22));
      animation: mi-ed-in 120ms ease;
    }

    @keyframes mi-ed-in {
      from { opacity: 0; transform: translateY(4px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-toolbar { animation: none; }
    }

    .mi-sticky-bar {
      display: none;
      align-items: center;
      flex-wrap: wrap;
      gap: 4px;
      padding: 6px 10px;
      border-bottom: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface-alt, #F1F5F9);
    }

    @media (pointer: coarse) {
      .mi-toolbar { display: none; }
      .mi-sticky-bar { display: flex; }
    }

    .mi-ai-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      height: 30px;
      padding: 0 10px;
      border: none;
      border-radius: 999px;
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #6D28D9);
      font-family: inherit;
      font-size: 0.78rem;
      font-weight: 700;
      cursor: pointer;
    }

    .mi-ai-btn:hover {
      background: var(--mi-primary, #7C3AED);
      color: var(--mi-primary-fg, #FFFFFF);
    }

    .mi-sep {
      width: 1px;
      height: 18px;
      background: var(--mi-border, #E2E8F0);
      margin: 0 4px;
    }

    .mi-fmt-btn {
      min-width: 28px;
      height: 28px;
      padding: 0 6px;
      border: none;
      border-radius: 6px;
      background: transparent;
      color: var(--mi-text, #0F172A);
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.78rem;
      font-weight: 600;
      cursor: pointer;
    }

    .mi-fmt-btn:hover {
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-ai-btn:focus-visible,
    .mi-fmt-btn:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-surface {
      min-height: 140px;
      padding: 16px;
      outline: none;
      font-size: 0.94rem;
      line-height: 1.65;
      color: var(--mi-text, #0F172A);
    }

    .mi-surface p {
      margin: 0 0 10px;
    }

    .mi-surface p:last-child {
      margin-bottom: 0;
    }

    .mi-surface code {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.84em;
      padding: 1px 5px;
      border-radius: 5px;
      background: var(--mi-surface-alt, #F1F5F9);
    }

    @media (pointer: coarse) {
      .mi-ai-btn,
      .mi-fmt-btn {
        min-height: 44px;
        min-width: 44px;
      }
      .mi-surface {
        font-size: 1rem;
      }
    }
  `;

  @property({ type: String }) value = '';
  @property({ type: String }) label = 'AI Writing Canvas';
  @property({ type: String }) hint = 'Select any text to launch Ask AI & formatting';
  @property({ type: String, attribute: 'ai-label' }) aiLabel = 'Ask AI';
  @property({ type: Boolean }) readonly = false;

  @state() private toolbarVisible = false;
  @state() private toolbarTop = 0;
  @state() private toolbarLeft = 0;
  @state() private selectedText = '';

  private savedRange: Range | null = null;
  private releaseOverlay?: () => void;
  private lastSerialized = '';

  private readonly onOutsidePointerDown = (event: PointerEvent): void => {
    if (!this.toolbarVisible) return;
    if (!event.composedPath().includes(this)) {
      this.hideToolbar();
    }
  };

  private readonly onViewportChange = (): void => {
    if (this.toolbarVisible) {
      this.hideToolbar();
    }
  };

  private readonly onSelectionChange = (): void => {
    const surface = this.shadowRoot?.querySelector<HTMLElement>('.mi-surface');
    if (!surface) return;
    const range = this.getActiveRange();
    if (!range) {
      if (this.shadowRoot?.activeElement === surface) {
        this.selectedText = '';
        this.savedRange = null;
        this.hideToolbar();
      }
      return;
    }
    if (surface.contains(range.commonAncestorContainer)) {
      this.checkSelection();
    }
  };

  override connectedCallback(): void {
    super.connectedCallback();
    if (typeof document !== 'undefined') {
      document.addEventListener('pointerdown', this.onOutsidePointerDown, true);
      document.addEventListener('selectionchange', this.onSelectionChange);
    }
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', this.onViewportChange, true);
      window.addEventListener('resize', this.onViewportChange);
    }
  }

  override firstUpdated(): void {
    this.syncContentFromProp();
  }

  override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('value') && this.value !== this.lastSerialized) {
      this.syncContentFromProp();
    }
  }

  override disconnectedCallback(): void {
    if (typeof document !== 'undefined') {
      document.removeEventListener('pointerdown', this.onOutsidePointerDown, true);
      document.removeEventListener('selectionchange', this.onSelectionChange);
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('scroll', this.onViewportChange, true);
      window.removeEventListener('resize', this.onViewportChange);
    }
    this.hideToolbar();
    super.disconnectedCallback();
  }

  private syncContentFromProp(): void {
    const el = this.shadowRoot?.querySelector<HTMLElement>('.mi-surface');
    if (!el) return;
    el.replaceChildren(buildSanitizedFragment(this.value));
    this.lastSerialized = serializeSanitizedNode(el);
  }

  private hideToolbar(): void {
    this.toolbarVisible = false;
    this.releaseOverlay?.();
    this.releaseOverlay = undefined;
  }

  private getActiveSelection(): Selection | null {
    const sr = this.shadowRoot as (ShadowRoot & { getSelection?: () => Selection | null }) | null;
    if (sr && typeof sr.getSelection === 'function') {
      const sel = sr.getSelection();
      if (sel && sel.rangeCount > 0) return sel;
    }
    return typeof window !== 'undefined' ? window.getSelection() : null;
  }

  private getActiveRange(): Range | null {
    const sel = this.getActiveSelection();
    if (!sel) return null;
    const withComposed = sel as Selection & {
      getComposedRanges?: (opts: { shadowRoots: ShadowRoot[] }) => StaticRange[];
    };
    if (this.shadowRoot && typeof withComposed.getComposedRanges === 'function') {
      try {
        const composed = withComposed.getComposedRanges({ shadowRoots: [this.shadowRoot] });
        if (composed.length > 0 && !composed[0].collapsed) {
          const r = document.createRange();
          r.setStart(composed[0].startContainer, composed[0].startOffset);
          r.setEnd(composed[0].endContainer, composed[0].endOffset);
          return r;
        }
      } catch {
        // fallback to standard range
      }
    }
    return sel.rangeCount > 0 ? sel.getRangeAt(0) : null;
  }

  private checkSelection = (): void => {
    const surface = this.shadowRoot?.querySelector<HTMLElement>('.mi-surface');
    const range = this.getActiveRange();
    if (!surface || !range || range.collapsed) {
      this.selectedText = '';
      this.savedRange = null;
      this.hideToolbar();
      return;
    }
    if (!surface.contains(range.commonAncestorContainer)) {
      this.hideToolbar();
      return;
    }
    const text = range.toString().trim();
    if (!text) {
      this.selectedText = '';
      this.savedRange = null;
      this.hideToolbar();
      return;
    }
    this.selectedText = text;
    this.savedRange = range.cloneRange();

    const rect = range.getBoundingClientRect();
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
    const estW = 280;
    const topPos = rect.top < 56 ? Math.min(vh - 48, Math.round(rect.bottom + 8)) : Math.round(rect.top - 48);
    this.toolbarTop = Math.max(8, topPos);
    this.toolbarLeft = Math.max(8, Math.min(Math.round(rect.left + rect.width / 2 - estW / 2), vw - estW - 8));
    this.toolbarVisible = true;
    this.releaseOverlay?.();
    this.releaseOverlay = pushOverlay(() => this.hideToolbar());
  };

  private emitChange(): void {
    const surface = this.shadowRoot?.querySelector<HTMLElement>('.mi-surface');
    if (!surface) return;
    const htmlOut = serializeSanitizedNode(surface);
    this.lastSerialized = htmlOut;
    this.value = htmlOut;
    this.dispatchEvent(
      new CustomEvent<MiAiEditorChangeDetail>('mi-change', {
        bubbles: true,
        composed: true,
        detail: { text: surface.textContent ?? '', html: htmlOut },
      })
    );
  }

  private handlePaste = (event: ClipboardEvent): void => {
    event.preventDefault();
    if (this.readonly) return;
    const plain = event.clipboardData?.getData('text/plain') ?? '';
    if (!plain) return;
    const sel = this.getActiveSelection();
    if (sel && sel.rangeCount > 0) {
      const range = sel.getRangeAt(0);
      range.deleteContents();
      const textNode = document.createTextNode(plain);
      range.insertNode(textNode);
      range.setStartAfter(textNode);
      range.collapse(true);
      sel.removeAllRanges();
      sel.addRange(range);
      this.emitChange();
    }
  };

  private applyFormat(fmt: MiAiEditorFormat): void {
    if (this.readonly) return;
    const range = this.savedRange;
    const surface = this.shadowRoot?.querySelector<HTMLElement>('.mi-surface');
    if (!range || range.collapsed || !surface || !surface.contains(range.commonAncestorContainer)) return;

    const tagMap: Record<MiAiEditorFormat, string> = {
      bold: 'strong',
      italic: 'em',
      underline: 'u',
      strike: 's',
      code: 'code',
    };

    const preview = range.cloneContents();
    // Avoid wrapping block elements (<p>, <div>) inside inline formatting tags
    if (preview.querySelector('p, div')) {
      const plainText = range.toString();
      if (!plainText) return;
      range.deleteContents();
      const wrapper = document.createElement(tagMap[fmt]);
      wrapper.textContent = plainText;
      range.insertNode(wrapper);
      const nextRange = document.createRange();
      nextRange.selectNodeContents(wrapper);
      this.savedRange = nextRange.cloneRange();
      this.selectedText = plainText.trim();
      const sel = this.getActiveSelection();
      if (sel) {
        sel.removeAllRanges();
        sel.addRange(nextRange);
      }
      this.emitChange();
      return;
    }

    const wrapper = document.createElement(tagMap[fmt]);
    const extracted = range.extractContents();
    wrapper.appendChild(extracted);
    range.insertNode(wrapper);

    const nextRange = document.createRange();
    nextRange.selectNodeContents(wrapper);
    this.savedRange = nextRange.cloneRange();
    this.selectedText = (wrapper.textContent ?? '').trim();
    const sel = this.getActiveSelection();
    if (sel) {
      sel.removeAllRanges();
      sel.addRange(nextRange);
    }
    this.emitChange();
  }

  private triggerAi(): void {
    const text = this.selectedText || (this.shadowRoot?.querySelector<HTMLElement>('.mi-surface')?.textContent ?? '').trim();
    if (!text) return;
    this.dispatchEvent(
      new CustomEvent<MiAiEditorRequestDetail>('mi-ai-request', {
        bubbles: true,
        composed: true,
        detail: { selectedText: text, action: 'improve' },
      })
    );
    this.hideToolbar();
  }

  /** Safely replaces the active selection with plain text from an AI rewrite (zero `innerHTML`). */
  public replaceSelection(replacement: string): void {
    const range = this.savedRange;
    const surface = this.shadowRoot?.querySelector<HTMLElement>('.mi-surface');
    if (!range || !surface || !surface.contains(range.commonAncestorContainer)) return;
    range.deleteContents();
    const node = document.createTextNode(replacement);
    range.insertNode(node);
    this.savedRange = null;
    this.emitChange();
  }

  private renderToolbarControls() {
    return html`
      <button type="button" class="mi-ai-btn" @mousedown=${(e: Event) => e.preventDefault()} @click=${() => this.triggerAi()}>
        <span aria-hidden="true">✦</span>
        <span>${this.aiLabel}</span>
      </button>
      <span class="mi-sep" aria-hidden="true"></span>
      <button type="button" class="mi-fmt-btn" aria-label="Bold" @mousedown=${(e: Event) => e.preventDefault()} @click=${() => this.applyFormat('bold')}><strong>B</strong></button>
      <button type="button" class="mi-fmt-btn" aria-label="Italic" @mousedown=${(e: Event) => e.preventDefault()} @click=${() => this.applyFormat('italic')}><em>I</em></button>
      <button type="button" class="mi-fmt-btn" aria-label="Underline" @mousedown=${(e: Event) => e.preventDefault()} @click=${() => this.applyFormat('underline')}><u>U</u></button>
      <button type="button" class="mi-fmt-btn" aria-label="Strikethrough" @mousedown=${(e: Event) => e.preventDefault()} @click=${() => this.applyFormat('strike')}><s>S</s></button>
      <button type="button" class="mi-fmt-btn" aria-label="Inline code" @mousedown=${(e: Event) => e.preventDefault()} @click=${() => this.applyFormat('code')}>&lt;/&gt;</button>
    `;
  }

  override render() {
    return html`
      <div part="base" class="mi-editor-shell">
        <div class="mi-editor-head">
          <span class="mi-editor-label">${this.label}</span>
          <span>${this.hint}</span>
        </div>

        ${!this.readonly
          ? html`
              <div class="mi-sticky-bar" role="toolbar" aria-label="Editor formatting and AI actions">
                ${this.renderToolbarControls()}
              </div>
            `
          : nothing}

        <div
          class="mi-surface"
          role="textbox"
          aria-multiline="true"
          aria-label=${this.label}
          contenteditable=${this.readonly ? 'false' : 'true'}
          @mouseup=${this.checkSelection}
          @keyup=${this.checkSelection}
          @input=${() => this.emitChange()}
          @paste=${this.handlePaste}
        ></div>
      </div>

      ${this.toolbarVisible && !this.readonly
        ? html`
            <div
              class="mi-toolbar"
              role="toolbar"
              aria-label="Selection formatting and Ask AI"
              style=${`top: ${this.toolbarTop}px; left: ${this.toolbarLeft}px;`}
            >
              ${this.renderToolbarControls()}
            </div>
          `
        : nothing}
    `;
  }
}

export function defineMiAiEditor(tagName = 'mi-ai-editor'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiAiEditorElement);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mi-ai-editor': MiAiEditorElement;
  }
}
