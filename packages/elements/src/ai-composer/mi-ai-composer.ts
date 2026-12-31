import { LitElement, css, html, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { autoUpdateFloating } from '../internal/floating.js';
import { pushOverlay } from '../internal/overlay-stack.js';
import { defaultTrueBooleanConverter } from '../internal/converters.js';

export interface MiAiSuggestion {
  id: string;
  label: string;
  description?: string;
  insertText?: string;
}

export interface MiAiModelOption {
  id: string;
  label: string;
  badge?: string;
}

export interface MiAiComposerSubmitDetail {
  value: string;
  model: string;
  attachments: string[];
}

/**
 * Mimas UI AI Prompt Composer (`<mi-ai-composer>`)
 *
 * Orbital AI input bar with auto-growing IME-safe textarea (`16px` mobile font),
 * `/` slash-skills & `@` mention floating popups (`floating.ts` + `overlay-stack.ts`),
 * model selector, attach trigger, removable context chips, voice toggle, and Send/Stop button.
 */
export class MiAiComposerElement extends LitElement {
  static override styles = css`
    :host {
      display: block;
      min-width: 0;
      max-width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
    }

    .mi-composer {
      border-radius: var(--mi-radius-xl, 16px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      box-shadow: var(--mi-shadow-md, 0 6px 22px rgba(15, 23, 42, 0.08));
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      transition: border-color 140ms ease, box-shadow 140ms ease;
    }

    .mi-composer:focus-within {
      border-color: var(--mi-primary, #7C3AED);
      box-shadow: 0 0 0 3px var(--mi-primary-glow, rgba(124, 58, 237, 0.16));
    }

    .mi-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .mi-chip {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 2px 8px;
      border-radius: 999px;
      font-size: 0.74rem;
      font-weight: 600;
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #6D28D9);
    }

    .mi-chip-rm {
      border: none;
      background: transparent;
      color: inherit;
      cursor: pointer;
      padding: 0 3px;
      border-radius: 4px;
      font-size: 0.88rem;
      line-height: 1;
    }

    .mi-chip-rm:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-textarea {
      width: 100%;
      box-sizing: border-box;
      min-height: 44px;
      max-height: 180px;
      resize: none;
      border: none;
      background: transparent;
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.92rem;
      line-height: 1.5;
      padding: 4px 2px;
      outline: none;
    }

    .mi-textarea::placeholder {
      color: var(--mi-text-muted, #475569);
    }

    @media (max-width: 640px) {
      .mi-textarea { font-size: 1rem; }
    }

    .mi-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 8px;
      padding-top: 6px;
      border-top: 1px solid color-mix(in srgb, var(--mi-border, #E2E8F0) 75%, transparent);
    }

    .mi-bar-left,
    .mi-bar-right {
      display: inline-flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 6px;
      min-width: 0;
      max-width: 100%;
    }

    .mi-icon-btn {
      min-width: 34px;
      height: 34px;
      padding: 0 8px;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FAFC);
      color: var(--mi-text-secondary, #334155);
      font-family: inherit;
      font-size: 0.78rem;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      cursor: pointer;
      transition: border-color 120ms ease, background-color 120ms ease, color 120ms ease;
    }

    .mi-icon-btn:hover:not(:disabled) {
      border-color: var(--mi-primary, #7C3AED);
      color: var(--mi-primary-text, #6D28D9);
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-icon-btn--listening {
      border-color: var(--mi-danger, #DC2626);
      background: var(--mi-danger-bg, #FEE2E2);
      color: var(--mi-danger-text, #B91C1C);
    }

    .mi-model-select {
      height: 34px;
      max-width: 100%;
      padding: 0 8px;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FAFC);
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.78rem;
      font-weight: 600;
      cursor: pointer;
    }

    .mi-send-btn {
      height: 34px;
      padding: 0 14px;
      border-radius: var(--mi-radius-md, 8px);
      border: none;
      background: var(--mi-primary, #7C3AED);
      color: var(--mi-primary-fg, #FFFFFF);
      font-family: inherit;
      font-size: 0.82rem;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      cursor: pointer;
      transition: background-color 120ms ease;
    }

    .mi-send-btn:hover:not(:disabled) {
      background: var(--mi-primary-hover, #6D28D9);
    }

    .mi-send-btn--stop {
      border: 1px solid var(--mi-danger, #DC2626);
      background: var(--mi-danger-bg, #FEE2E2);
      color: var(--mi-danger-text, #B91C1C);
    }

    .mi-send-btn--stop:hover:not(:disabled) {
      background: var(--mi-danger-bg, #FEE2E2);
      border-color: var(--mi-danger-text, #B91C1C);
    }

    .mi-send-btn:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    .mi-icon-btn:focus-visible,
    .mi-model-select:focus-visible,
    .mi-send-btn:focus-visible,
    .mi-sug-item:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    /* Floating Slash / Mention Popup */
    .mi-popup {
      position: fixed;
      top: 0;
      left: 0;
      z-index: var(--mi-z-popover, 1300);
      width: min(320px, calc(100vw - 24px));
      max-height: 240px;
      overflow-y: auto;
      padding: 6px;
      border-radius: var(--mi-radius-lg, 12px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      box-shadow: var(--mi-shadow-lg, 0 16px 40px rgba(15, 23, 42, 0.2));
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .mi-popup-head {
      padding: 4px 8px 6px;
      font-size: 0.7rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--mi-text-muted, #475569);
    }

    .mi-sug-item {
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: 1px;
      padding: 8px 10px;
      border: none;
      border-radius: var(--mi-radius-md, 8px);
      background: transparent;
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      text-align: left;
      cursor: pointer;
    }

    .mi-sug-item--active,
    .mi-sug-item:hover {
      background: var(--mi-surface-alt, #F1F5F9);
    }

    .mi-sug-label {
      font-size: 0.84rem;
      font-weight: 600;
    }

    .mi-sug-desc {
      font-size: 0.74rem;
      color: var(--mi-text-muted, #475569);
    }

    @media (pointer: coarse) {
      .mi-icon-btn,
      .mi-send-btn,
      .mi-model-select {
        min-height: 44px;
      }
      .mi-chip-rm {
        min-width: 28px;
        min-height: 28px;
      }
      .mi-model-select {
        font-size: 1rem;
      }
    }
  `;

  @property({ type: String }) value = '';
  @property({ type: String }) placeholder = 'Ask Mimas AI anything... Type / for skills or @ for context';
  @property({ type: Boolean }) disabled = false;
  @property({ type: Boolean }) streaming = false;
  @property({ attribute: false }) models: MiAiModelOption[] = [];
  @property({ type: String, attribute: 'selected-model' }) selectedModel = '';
  @property({ attribute: false }) slashCommands: MiAiSuggestion[] = [];
  @property({ attribute: false }) mentions: MiAiSuggestion[] = [];
  @property({ attribute: false }) attachments: string[] = [];
  @property({ attribute: 'show-attach', converter: defaultTrueBooleanConverter }) showAttach = true;
  @property({ attribute: 'show-voice', converter: defaultTrueBooleanConverter }) showVoice = true;
  @property({ type: Boolean }) listening = false;

  @state() private popupMode: '' | '/' | '@' = '';
  @state() private popupQuery = '';
  @state() private activeSuggestion = 0;

  private cleanupFloating?: () => void;
  private releaseOverlay?: () => void;

  private readonly onOutsidePointerDown = (event: PointerEvent): void => {
    if (!this.popupMode) return;
    if (!event.composedPath().includes(this)) {
      this.closePopup();
    }
  };

  override connectedCallback(): void {
    super.connectedCallback();
    if (typeof document !== 'undefined') {
      document.addEventListener('pointerdown', this.onOutsidePointerDown, true);
    }
  }

  override disconnectedCallback(): void {
    if (typeof document !== 'undefined') {
      document.removeEventListener('pointerdown', this.onOutsidePointerDown, true);
    }
    this.closePopup();
    super.disconnectedCallback();
  }

  private get filteredSuggestions(): MiAiSuggestion[] {
    const source = this.popupMode === '/' ? this.slashCommands : this.popupMode === '@' ? this.mentions : [];
    const list = Array.isArray(source) ? source : [];
    const q = this.popupQuery.trim().toLowerCase();
    if (!q) return list;
    return list.filter((s) => `${s.label} ${s.description ?? ''}`.toLowerCase().includes(q));
  }

  private countMatches(mode: '/' | '@', query: string): number {
    const source = mode === '/' ? this.slashCommands : this.mentions;
    const list = Array.isArray(source) ? source : [];
    const q = query.trim().toLowerCase();
    if (!q) return list.length;
    return list.filter((s) => `${s.label} ${s.description ?? ''}`.toLowerCase().includes(q)).length;
  }

  private openPopup(mode: '/' | '@', query: string): void {
    if (this.countMatches(mode, query) === 0) {
      this.closePopup();
      return;
    }
    const alreadyOpen = Boolean(this.popupMode);
    this.popupMode = mode;
    this.popupQuery = query;
    this.activeSuggestion = 0;

    if (!alreadyOpen) {
      this.releaseOverlay?.();
      this.releaseOverlay = pushOverlay(() => this.closePopup());
      void this.updateComplete.then(() => {
        if (!this.popupMode || !this.isConnected) return;
        const anchor = this.shadowRoot?.querySelector<HTMLElement>('.mi-composer');
        const popup = this.shadowRoot?.querySelector<HTMLElement>('.mi-popup');
        if (anchor && popup) {
          this.cleanupFloating?.();
          this.cleanupFloating = autoUpdateFloating(anchor, popup, {
            placement: 'top-start',
            offset: 8,
          });
        }
      });
    }
  }

  private closePopup(): void {
    this.popupMode = '';
    this.popupQuery = '';
    this.cleanupFloating?.();
    this.cleanupFloating = undefined;
    this.releaseOverlay?.();
    this.releaseOverlay = undefined;
  }

  private syncTextareaHeight(ta?: HTMLTextAreaElement | null): void {
    const el = ta ?? this.shadowRoot?.querySelector<HTMLTextAreaElement>('.mi-textarea');
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(180, Math.max(44, el.scrollHeight))}px`;
  }

  private handleInput(event: Event): void {
    const ta = event.target as HTMLTextAreaElement;
    this.value = ta.value;
    this.syncTextareaHeight(ta);

    this.dispatchEvent(
      new CustomEvent<{ value: string }>('mi-input', {
        bubbles: true,
        composed: true,
        detail: { value: this.value },
      })
    );

    const beforeCaret = this.value.slice(0, ta.selectionStart ?? this.value.length);
    const triggerMatch = /(?:^|\s)([/@])([^\s/@]*)$/.exec(beforeCaret);
    if (triggerMatch) {
      const symbol = triggerMatch[1] as '/' | '@';
      const query = triggerMatch[2];
      if (this.countMatches(symbol, query) > 0) {
        this.openPopup(symbol, query);
        return;
      }
    }
    if (this.popupMode) this.closePopup();
  }

  private applySuggestion(item: MiAiSuggestion): void {
    const ta = this.shadowRoot?.querySelector<HTMLTextAreaElement>('.mi-textarea');
    const insertion = item.insertText ?? `${this.popupMode}${item.label} `;
    let nextCaret = 0;

    if (ta) {
      const pos = ta.selectionStart ?? this.value.length;
      const before = this.value.slice(0, pos);
      const after = this.value.slice(pos);
      const triggerRe = /(^|\s)([/@])([^\s/@]*)$/;
      if (triggerRe.test(before)) {
        const replaced = before.replace(triggerRe, (_m, lead: string) => `${lead}${insertion}`);
        this.value = `${replaced}${after}`;
        nextCaret = replaced.length;
      } else {
        const prefix = before.length > 0 && !/\s$/.test(before) ? `${before} ` : before;
        this.value = `${prefix}${insertion}${after}`;
        nextCaret = prefix.length + insertion.length;
      }
    } else {
      const prefix = this.value.length > 0 && !/\s$/.test(this.value) ? `${this.value} ` : this.value;
      this.value = `${prefix}${insertion}`;
      nextCaret = this.value.length;
    }

    this.closePopup();
    this.dispatchEvent(
      new CustomEvent<{ value: string }>('mi-input', {
        bubbles: true,
        composed: true,
        detail: { value: this.value },
      })
    );
    void this.updateComplete.then(() => {
      const inputEl = this.shadowRoot?.querySelector<HTMLTextAreaElement>('.mi-textarea');
      this.syncTextareaHeight(inputEl);
      if (inputEl) {
        inputEl.focus();
        inputEl.setSelectionRange(nextCaret, nextCaret);
      }
    });
  }

  private handleKeyDown(event: KeyboardEvent): void {
    // Strictly guard IME composition (CJK/Japanese/Korean input)
    if (event.isComposing || event.keyCode === 229) return;

    const sugs = this.filteredSuggestions;
    if (this.popupMode && sugs.length > 0) {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        this.activeSuggestion = (this.activeSuggestion + 1) % sugs.length;
        return;
      }
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        this.activeSuggestion = this.activeSuggestion <= 0 ? sugs.length - 1 : this.activeSuggestion - 1;
        return;
      }
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        this.applySuggestion(sugs[this.activeSuggestion]);
        return;
      }
    }

    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.submit();
    }
  }

  private submit(): void {
    if (this.disabled) return;
    if (this.streaming) {
      this.dispatchEvent(new CustomEvent('mi-stop', { bubbles: true, composed: true }));
      return;
    }
    const trimmed = this.value.trim();
    if (!trimmed) return;
    const modelList = Array.isArray(this.models) ? this.models : [];
    const attachmentList = Array.isArray(this.attachments) ? this.attachments : [];
    const model = this.selectedModel || modelList[0]?.id || '';
    this.dispatchEvent(
      new CustomEvent<MiAiComposerSubmitDetail>('mi-submit', {
        bubbles: true,
        composed: true,
        detail: { value: trimmed, model, attachments: [...attachmentList] },
      })
    );
    this.value = '';
    this.closePopup();
    void this.updateComplete.then(() => this.syncTextareaHeight());
  }

  private removeAttachment(name: string): void {
    const list = Array.isArray(this.attachments) ? this.attachments : [];
    this.attachments = list.filter((a) => a !== name);
    this.dispatchEvent(
      new CustomEvent<{ attachments: string[] }>('mi-attachments-change', {
        bubbles: true,
        composed: true,
        detail: { attachments: this.attachments },
      })
    );
  }

  override render() {
    const sugs = this.filteredSuggestions;
    const modelList = Array.isArray(this.models) ? this.models : [];
    const slashList = Array.isArray(this.slashCommands) ? this.slashCommands : [];
    const attachmentList = Array.isArray(this.attachments) ? this.attachments : [];
    const activeModel = this.selectedModel || modelList[0]?.id || '';

    return html`
      <div part="base" class="mi-composer">
        ${attachmentList.length > 0
          ? html`
              <div class="mi-chips">
                ${attachmentList.map(
                  (chip) => html`
                    <span class="mi-chip">
                      <span>${chip}</span>
                      <button
                        type="button"
                        class="mi-chip-rm"
                        aria-label=${`Remove ${chip}`}
                        @click=${() => this.removeAttachment(chip)}
                      >
                        ×
                      </button>
                    </span>
                  `
                )}
              </div>
            `
          : nothing}

        <textarea
          class="mi-textarea"
          rows="1"
          aria-label="AI prompt input"
          placeholder=${this.placeholder}
          .value=${this.value}
          ?disabled=${this.disabled}
          @input=${(e: Event) => this.handleInput(e)}
          @keydown=${(e: KeyboardEvent) => this.handleKeyDown(e)}
        ></textarea>

        <div class="mi-bar">
          <div class="mi-bar-left">
            ${this.showAttach
              ? html`
                  <button
                    type="button"
                    class="mi-icon-btn"
                    aria-label="Attach context"
                    ?disabled=${this.disabled}
                    @click=${() => this.dispatchEvent(new CustomEvent('mi-attach', { bubbles: true, composed: true }))}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                    <span>Attach</span>
                  </button>
                `
              : nothing}

            ${slashList.length > 0
              ? html`
                  <button
                    type="button"
                    class="mi-icon-btn"
                    aria-label="Insert slash skill"
                    ?disabled=${this.disabled}
                    @click=${() => this.openPopup('/', '')}
                  >
                    / Skills
                  </button>
                `
              : nothing}

            ${modelList.length > 0
              ? html`
                  <select
                    class="mi-model-select"
                    aria-label="Select AI model"
                    .value=${activeModel}
                    ?disabled=${this.disabled}
                    @change=${(e: Event) => {
                      const next = (e.target as HTMLSelectElement).value;
                      this.selectedModel = next;
                      this.dispatchEvent(
                        new CustomEvent<{ model: string }>('mi-model-change', {
                          bubbles: true,
                          composed: true,
                          detail: { model: next },
                        })
                      );
                    }}
                  >
                    ${modelList.map(
                      (m) => html`<option value=${m.id} ?selected=${m.id === activeModel}>${m.label}</option>`
                    )}
                  </select>
                `
              : nothing}
          </div>

          <div class="mi-bar-right">
            ${this.showVoice
              ? html`
                  <button
                    type="button"
                    class=${`mi-icon-btn ${this.listening ? 'mi-icon-btn--listening' : ''}`}
                    aria-label=${this.listening ? 'Stop voice input' : 'Start voice input'}
                    aria-pressed=${this.listening ? 'true' : 'false'}
                    ?disabled=${this.disabled}
                    @click=${() =>
                      this.dispatchEvent(
                        new CustomEvent<{ listening: boolean }>('mi-voice-toggle', {
                          bubbles: true,
                          composed: true,
                          detail: { listening: !this.listening },
                        })
                      )}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                      <path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3" />
                    </svg>
                  </button>
                `
              : nothing}

            <button
              type="button"
              class=${`mi-send-btn ${this.streaming ? 'mi-send-btn--stop' : ''}`}
              ?disabled=${this.disabled || (!this.streaming && !this.value.trim())}
              @click=${() => this.submit()}
            >
              ${this.streaming ? 'Stop' : 'Send'}
            </button>
          </div>
        </div>
      </div>

      ${this.popupMode && sugs.length > 0
        ? html`
            <div class="mi-popup">
              <div id="mi-comp-pop-head" class="mi-popup-head">${this.popupMode === '/' ? 'Slash Skills' : 'Context Mentions'}</div>
              <div role="listbox" aria-labelledby="mi-comp-pop-head">
                ${sugs.map(
                  (s, idx) => html`
                    <div
                      role="option"
                      aria-selected=${idx === this.activeSuggestion ? 'true' : 'false'}
                      class=${`mi-sug-item ${idx === this.activeSuggestion ? 'mi-sug-item--active' : ''}`}
                      @mousedown=${(e: Event) => e.preventDefault()}
                      @mouseenter=${() => (this.activeSuggestion = idx)}
                      @click=${() => this.applySuggestion(s)}
                    >
                      <span class="mi-sug-label">${this.popupMode}${s.label}</span>
                      ${s.description ? html`<span class="mi-sug-desc">${s.description}</span>` : nothing}
                    </div>
                  `
                )}
              </div>
            </div>
          `
        : nothing}
    `;
  }
}

export function defineMiAiComposer(tagName = 'mi-ai-composer'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiAiComposerElement);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mi-ai-composer': MiAiComposerElement;
  }
}
