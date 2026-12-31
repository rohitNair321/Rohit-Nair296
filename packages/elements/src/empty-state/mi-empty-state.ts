import { LitElement, css, html, nothing } from 'lit';
import { property } from 'lit/decorators.js';

export type MiEmptyStateIcon = 'inbox' | 'search' | 'error' | 'sparkles' | 'folder' | 'lock' | 'none';
export type MiEmptyStateSize = 'sm' | 'md' | 'lg';
export type MiEmptyStateVariant = 'plain' | 'card' | 'dashed';

/**
 * Mimas UI Empty State (`<mi-empty-state>`)
 *
 * Structured zero-data, 404, search-no-results, and retry placeholder with
 * built-in crisp orbital SVG illustrations, custom `icon` slot, and `actions` CTA slot.
 *
 * @slot icon - Optional custom icon or illustration replacing the preset glyph
 * @slot - Optional extra body content beneath the description
 * @slot actions - Primary / secondary `<mi-button>` call-to-action controls
 * @csspart base - Outer empty-state container
 * @csspart icon - Icon halo wrapper
 * @csspart title - Headline heading
 * @csspart description - Supporting body copy
 * @csspart actions - CTA button row
 */
export class MiEmptyStateElement extends LitElement {
  static override styles = css`
    :host {
      display: block;
      width: 100%;
      min-width: 0;
      max-width: 100%;
      box-sizing: border-box;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
    }

    .mi-empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      width: 100%;
      box-sizing: border-box;
      border-radius: var(--mi-radius-xl, 16px);
    }

    .mi-v--plain {
      background: transparent;
      border: 1px solid transparent;
    }

    .mi-v--card {
      background: var(--mi-surface, #F8FAFC);
      border: 1px solid var(--mi-border, #E2E8F0);
    }

    .mi-v--dashed {
      background: color-mix(in srgb, var(--mi-surface, #F8FAFC) 65%, transparent);
      border: 1.5px dashed var(--mi-border-strong, #CBD5E1);
    }

    .mi-s--sm { padding: 22px 16px; gap: 8px; }
    .mi-s--md { padding: 36px 24px; gap: 12px; }
    .mi-s--lg { padding: 52px 28px; gap: 14px; }

    .mi-halo {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 52px;
      height: 52px;
      border-radius: 14px;
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #6D28D9);
      border: 1px solid color-mix(in srgb, var(--mi-primary, #7C3AED) 20%, transparent);
      margin-bottom: 2px;
    }

    .mi-s--sm .mi-halo {
      width: 42px;
      height: 42px;
      border-radius: 11px;
    }

    .mi-halo--error {
      background: var(--mi-danger-bg, #FEE2E2);
      color: var(--mi-danger-text, #B91C1C);
      border-color: color-mix(in srgb, var(--mi-danger, #DC2626) 24%, transparent);
    }

    .mi-title {
      margin: 0;
      font-size: 1rem;
      font-weight: 700;
      line-height: 1.35;
      color: var(--mi-text, #0F172A);
      max-width: 34ch;
    }

    .mi-s--sm .mi-title { font-size: 0.925rem; }
    .mi-s--lg .mi-title { font-size: 1.15rem; }

    .mi-desc {
      margin: 0;
      font-size: 0.875rem;
      line-height: 1.55;
      color: var(--mi-text-muted, #475569);
      max-width: 46ch;
    }

    .mi-s--sm .mi-desc { font-size: 0.8125rem; }

    .mi-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 10px;
      margin-top: 6px;
    }
  `;

  @property({ type: String }) title = 'Nothing here yet';
  @property({ type: String }) description = '';
  @property({ type: String, reflect: true }) icon: MiEmptyStateIcon = 'inbox';
  @property({ type: String, reflect: true }) size: MiEmptyStateSize = 'md';
  @property({ type: String, reflect: true }) variant: MiEmptyStateVariant = 'dashed';

  private renderGlyph() {
    switch (this.icon) {
      case 'search':
        return html`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.35-4.35"/></svg>`;
      case 'error':
        return html`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>`;
      case 'sparkles':
        return html`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>`;
      case 'folder':
        return html`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`;
      case 'lock':
        return html`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`;
      case 'inbox':
      default:
        return html`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>`;
    }
  }

  override render() {
    const cls = `mi-empty mi-s--${this.size} mi-v--${this.variant}`;
    const haloCls = `mi-halo ${this.icon === 'error' ? 'mi-halo--error' : ''}`.trim();

    return html`
      <section part="base" class=${cls} aria-label=${this.title || 'Empty state'}>
        ${this.icon !== 'none'
          ? html`
              <div part="icon" class=${haloCls} aria-hidden="true">
                <slot name="icon">${this.renderGlyph()}</slot>
              </div>
            `
          : html`<slot name="icon"></slot>`}
        ${this.title ? html`<h3 part="title" class="mi-title">${this.title}</h3>` : nothing}
        ${this.description ? html`<p part="description" class="mi-desc">${this.description}</p>` : nothing}
        <slot></slot>
        <div part="actions" class="mi-actions">
          <slot name="actions"></slot>
        </div>
      </section>
    `;
  }
}

export function defineMiEmptyState(tagName = 'mi-empty-state'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiEmptyStateElement);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mi-empty-state': MiEmptyStateElement;
  }
}
