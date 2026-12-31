import { LitElement, css, html, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { playMimasSound } from '@mimas-ui/core';

export type MiCopyButtonVariant = 'ghost' | 'outline' | 'soft' | 'primary';
export type MiCopyButtonSize = 'sm' | 'md';

export interface MiCopyDetail {
  value: string;
  success: boolean;
}

/**
 * Mimas UI Copy Button (`<mi-copy-button>`)
 *
 * One-click clipboard button with morphing Copy -> Check animation,
 * HTTPS `navigator.clipboard` + local HTTP fallback, optional Web Audio feedback,
 * polite screen-reader announcement, and >=44px mobile touch targets.
 *
 * @csspart base - Native `<button>` control
 * @csspart icon - Copy / Check SVG wrapper
 * @csspart label - Optional button label
 */
export class MiCopyButtonElement extends LitElement {
  static override shadowRootOptions = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true,
  };

  static override styles = css`
    :host {
      display: inline-flex;
      vertical-align: middle;
      max-width: 100%;
      box-sizing: border-box;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    .mi-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid transparent;
      font-family: inherit;
      font-weight: 600;
      line-height: 1;
      white-space: nowrap;
      cursor: pointer;
      user-select: none;
      touch-action: manipulation;
      box-sizing: border-box;
      transition:
        background-color 150ms ease,
        border-color 150ms ease,
        color 150ms ease,
        transform 120ms ease;
    }

    .mi-btn:active:not(:disabled) {
      transform: scale(0.97);
    }

    .mi-btn:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .mi-s--sm {
      height: 30px;
      min-width: 30px;
      padding: 0 9px;
      font-size: 0.75rem;
    }

    .mi-s--sm.mi-icon-only {
      padding: 0;
      width: 30px;
    }

    .mi-s--md {
      height: 36px;
      min-width: 36px;
      padding: 0 12px;
      font-size: 0.8125rem;
    }

    .mi-s--md.mi-icon-only {
      padding: 0;
      width: 36px;
    }

    .mi-v--ghost {
      background: transparent;
      color: var(--mi-text-secondary, #334155);
    }
    .mi-v--ghost:hover:not(:disabled) {
      background: var(--mi-surface-alt, #F1F5F9);
      color: var(--mi-text, #0F172A);
    }

    .mi-v--outline {
      background: var(--mi-background, #FFFFFF);
      border-color: var(--mi-border, #E2E8F0);
      color: var(--mi-text, #0F172A);
    }
    .mi-v--outline:hover:not(:disabled) {
      border-color: var(--mi-primary, #7C3AED);
      color: var(--mi-primary-text, #6D28D9);
    }

    .mi-v--soft {
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #6D28D9);
    }
    .mi-v--soft:hover:not(:disabled) {
      background: color-mix(in srgb, var(--mi-primary, #7C3AED) 20%, transparent);
    }

    .mi-v--primary {
      background: var(--mi-primary, #7C3AED);
      color: var(--mi-primary-fg, #FFFFFF);
    }
    .mi-v--primary:hover:not(:disabled) {
      background: var(--mi-primary-hover, #6D28D9);
    }

    .mi-btn.mi-btn--copied,
    .mi-btn.mi-btn--copied:hover:not(:disabled) {
      border-color: color-mix(in srgb, var(--mi-success, #16A34A) 45%, transparent);
      background: var(--mi-success-bg, #DCFCE7);
      color: var(--mi-success-text, #15803D);
    }

    .mi-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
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

    @media (pointer: coarse) {
      .mi-btn {
        min-height: 44px;
        min-width: 44px;
      }
      .mi-s--sm.mi-icon-only,
      .mi-s--md.mi-icon-only {
        width: 44px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-btn {
        transition: none;
      }
    }
  `;

  @property({ type: String }) value = '';
  @property({ type: String }) label = '';
  @property({ type: String, attribute: 'copied-label' }) copiedLabel = 'Copied';
  @property({ type: String, attribute: 'aria-label' }) override ariaLabel = '';
  @property({ type: String, reflect: true }) variant: MiCopyButtonVariant = 'outline';
  @property({ type: String, reflect: true }) size: MiCopyButtonSize = 'sm';
  @property({ type: Number }) timeout = 1800;
  @property({ type: Boolean }) sound = false;
  @property({ type: Boolean, reflect: true }) disabled = false;

  @state() private copied = false;
  private resetTimer: ReturnType<typeof setTimeout> | null = null;

  override disconnectedCallback(): void {
    if (this.resetTimer !== null) {
      clearTimeout(this.resetTimer);
      this.resetTimer = null;
    }
    super.disconnectedCallback();
  }

  private async writeClipboard(text: string): Promise<boolean> {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // fall through to execCommand fallback
      }
    }
    if (typeof document === 'undefined') return false;
    const prevFocus = document.activeElement as HTMLElement | null;
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-9999px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    try {
      ta.select();
      return document.execCommand('copy');
    } catch {
      return false;
    } finally {
      ta.remove();
      prevFocus?.focus?.();
    }
  }

  private async handleClick(): Promise<void> {
    if (this.disabled) return;
    const text = this.value ?? '';
    const success = await this.writeClipboard(text);
    if (!this.isConnected) return;
    if (success) {
      this.copied = true;
      if (this.sound) playMimasSound('success');
      if (this.resetTimer !== null) clearTimeout(this.resetTimer);
      const ms = Number.isFinite(this.timeout) ? Math.max(400, this.timeout) : 1800;
      this.resetTimer = setTimeout(() => {
        this.copied = false;
        this.resetTimer = null;
      }, ms);
    }
    this.dispatchEvent(
      new CustomEvent<MiCopyDetail>('mi-copy', {
        bubbles: true,
        composed: true,
        detail: { value: text, success },
      })
    );
  }

  override render() {
    const showText = Boolean(this.label);
    const activeText = this.copied ? this.copiedLabel || 'Copied' : this.label;
    const accessibleLabel =
      this.ariaLabel || (showText ? undefined : this.copied ? this.copiedLabel || 'Copied' : 'Copy to clipboard');
    const cls = [
      'mi-btn',
      `mi-s--${this.size}`,
      `mi-v--${this.variant}`,
      !showText ? 'mi-icon-only' : '',
      this.copied ? 'mi-btn--copied' : '',
    ]
      .filter(Boolean)
      .join(' ');

    return html`
      <button
        part="base"
        type="button"
        class=${cls}
        ?disabled=${this.disabled}
        aria-label=${accessibleLabel || nothing}
        @click=${this.handleClick}
      >
        <span part="icon" class="mi-icon" aria-hidden="true">
          ${this.copied
            ? html`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`
            : html`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`}
        </span>
        ${showText ? html`<span part="label">${activeText}</span>` : nothing}
      </button>
      <span class="mi-sr" role="status" aria-live="polite">
        ${this.copied ? (this.copiedLabel || 'Copied to clipboard') : ''}
      </span>
    `;
  }
}

export function defineMiCopyButton(tagName = 'mi-copy-button'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiCopyButtonElement);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mi-copy-button': MiCopyButtonElement;
  }
}
