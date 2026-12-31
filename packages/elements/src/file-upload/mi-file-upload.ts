import { LitElement, css, html } from 'lit';
import { property, state } from 'lit/decorators.js';

export interface MiUploadedFileItem {
  name: string;
  size: number;
  type: string;
  file: File;
}

/**
 * Mimas UI File Upload (`<mi-file-upload>`)
 *
 * Accessible drag-and-drop dropzone with file picker, `accept` & `maxSizeMb`
 * validation, formatted file list with individual remove actions, and `mi-files-change`.
 */
export class MiFileUploadElement extends LitElement {
  static styles = css`
    :host {
      display: block;
      width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
    }

    .mi-label {
      display: block;
      font-size: 0.8125rem;
      font-weight: 600;
      margin-bottom: 6px;
    }

    .mi-zone {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 26px 18px;
      border-radius: var(--mi-radius-lg, 14px);
      border: 1.5px dashed var(--mi-border-strong, #CBD5E1);
      background: var(--mi-surface, #F8FBFF);
      text-align: center;
      cursor: pointer;
      transition: border-color 150ms ease, background-color 150ms ease;
    }

    .mi-zone:hover,
    .mi-zone--drag {
      border-color: var(--mi-primary, #7C3AED);
      background: color-mix(in srgb, var(--mi-primary-soft, #EDE9FE) 45%, var(--mi-surface, #F8FBFF));
    }

    .mi-zone--disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }

    .mi-icon-box {
      width: 42px;
      height: 42px;
      border-radius: 12px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, var(--mi-primary, #6D28D9));
    }

    .mi-title {
      font-size: 0.875rem;
      font-weight: 600;
    }

    .mi-hint {
      font-size: 0.78rem;
      color: var(--mi-text-muted, #64748B);
    }

    input[type='file'] {
      display: none;
    }

    .mi-error {
      margin: 8px 0 0;
      font-size: 0.78rem;
      color: var(--mi-danger-text, #B91C1C);
    }

    .mi-list {
      margin-top: 12px;
      display: grid;
      gap: 8px;
    }

    .mi-file {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 9px 12px;
      border-radius: var(--mi-radius-md, 10px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      font-size: 0.8125rem;
    }

    .mi-file-meta {
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .mi-file-name {
      font-weight: 600;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .mi-file-size {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.72rem;
      color: var(--mi-text-muted, #64748B);
    }

    .mi-remove {
      border: none;
      background: transparent;
      color: var(--mi-text-muted, #64748B);
      width: 26px;
      height: 26px;
      border-radius: 6px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .mi-remove:hover {
      background: var(--mi-danger-bg, #FEE2E2);
      color: var(--mi-danger-text, #B91C1C);
    }

    @media (pointer: coarse) {
      .mi-remove {
        width: 44px;
        height: 44px;
      }
    }
  `;

  @property({ type: String }) label = '';
  @property({ type: String }) accept = '';
  @property({ type: Boolean }) multiple = false;
  @property({ type: Number, attribute: 'max-size-mb' }) maxSizeMb = 10;
  @property({ type: String }) hint = 'Drag & drop files here, or click to browse';
  @property({ type: Boolean }) disabled = false;

  @state() private dragging = false;
  @state() private items: MiUploadedFileItem[] = [];
  @state() private validationError = '';

  private formatBytes(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  private addFiles(fileList: FileList | null): void {
    if (!fileList || this.disabled) return;
    this.validationError = '';
    const maxBytes = this.maxSizeMb * 1024 * 1024;
    const accepted: MiUploadedFileItem[] = [];

    for (const f of Array.from(fileList)) {
      if (f.size > maxBytes) {
        this.validationError = `${f.name} exceeds the ${this.maxSizeMb} MB limit.`;
        continue;
      }
      accepted.push({ name: f.name, size: f.size, type: f.type, file: f });
    }

    if (accepted.length === 0) return;
    this.items = this.multiple ? [...this.items, ...accepted] : [accepted[0]];
    this.emitFiles();
  }

  private removeIndex(idx: number): void {
    this.items = this.items.filter((_, i) => i !== idx);
    this.emitFiles();
  }

  private emitFiles(): void {
    this.dispatchEvent(
      new CustomEvent('mi-files-change', {
        bubbles: true,
        composed: true,
        detail: { files: this.items.map((i) => i.file), items: this.items },
      })
    );
  }

  private openPicker(): void {
    if (this.disabled) return;
    this.shadowRoot?.querySelector<HTMLInputElement>('input[type="file"]')?.click();
  }

  override render() {
    return html`
      <div part="base">
        ${this.label ? html`<label class="mi-label">${this.label}</label>` : null}
        <div
          part="dropzone"
          class=${`mi-zone ${this.dragging ? 'mi-zone--drag' : ''} ${this.disabled ? 'mi-zone--disabled' : ''}`}
          role="button"
          tabindex=${this.disabled ? '-1' : '0'}
          @click=${this.openPicker}
          @keydown=${(e: KeyboardEvent) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              this.openPicker();
            }
          }}
          @dragover=${(e: DragEvent) => {
            e.preventDefault();
            if (!this.disabled) this.dragging = true;
          }}
          @dragleave=${() => (this.dragging = false)}
          @drop=${(e: DragEvent) => {
            e.preventDefault();
            this.dragging = false;
            this.addFiles(e.dataTransfer?.files ?? null);
          }}
        >
          <span class="mi-icon-box" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
          </span>
          <div class="mi-title">${this.hint}</div>
          <div class="mi-hint">
            ${this.accept ? `Accepted: ${this.accept} · ` : ''}Max ${this.maxSizeMb} MB${this.multiple ? ' per file' : ''}
          </div>
          <input
            type="file"
            accept=${this.accept}
            ?multiple=${this.multiple}
            ?disabled=${this.disabled}
            @change=${(e: Event) => {
              const input = e.target as HTMLInputElement;
              this.addFiles(input.files);
              input.value = '';
            }}
          />
        </div>

        ${this.validationError ? html`<p class="mi-error" role="alert">${this.validationError}</p>` : null}

        ${this.items.length > 0
          ? html`
              <div class="mi-list">
                ${this.items.map(
                  (item, idx) => html`
                    <div class="mi-file">
                      <div class="mi-file-meta">
                        <span class="mi-file-name">${item.name}</span>
                        <span class="mi-file-size">${this.formatBytes(item.size)}</span>
                      </div>
                      <button type="button" class="mi-remove" aria-label=${`Remove ${item.name}`} @click=${() => this.removeIndex(idx)}>
                        ×
                      </button>
                    </div>
                  `
                )}
              </div>
            `
          : null}
      </div>
    `;
  }
}

export function defineMiFileUpload(tagName = 'mi-file-upload'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiFileUploadElement);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-file-upload': MiFileUploadElement;
  }
}
