import { LitElement, css, html } from 'lit';
import { property, state } from 'lit/decorators.js';
import { sanitizeUrl } from '@mimas-ui/core';

export type MiAvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type MiAvatarShape = 'circle' | 'rounded';
export type MiAvatarStatus = 'none' | 'online' | 'busy' | 'away' | 'offline';

/**
 * Mimas UI Avatar (`<mi-avatar>`)
 *
 * Profile avatar supporting image `src`, automatic initials fallback from `name`,
 * 5 size tiers, `circle` / `rounded` shapes, and live presence status indicator dots.
 */
export class MiAvatarElement extends LitElement {
  static styles = css`
    :host {
      display: inline-flex;
      position: relative;
      vertical-align: middle;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    .mi-avatar {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      font-weight: 700;
      letter-spacing: 0.02em;
      user-select: none;
      background: linear-gradient(135deg, var(--mi-primary, #7C3AED), var(--mi-accent, #38BDF8));
      color: #FFFFFF;
      border: 2px solid var(--mi-background, #FFFFFF);
      box-shadow: var(--mi-shadow-sm);
    }

    .mi-avatar--circle { border-radius: 9999px; }
    .mi-avatar--rounded { border-radius: var(--mi-radius-md, 10px); }

    .mi-size--xs { width: 24px; height: 24px; font-size: 0.65rem; }
    .mi-size--sm { width: 32px; height: 32px; font-size: 0.75rem; }
    .mi-size--md { width: 40px; height: 40px; font-size: 0.875rem; }
    .mi-size--lg { width: 52px; height: 52px; font-size: 1.05rem; }
    .mi-size--xl { width: 68px; height: 68px; font-size: 1.35rem; }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .mi-status {
      position: absolute;
      right: 0;
      bottom: 0;
      width: 28%;
      height: 28%;
      min-width: 9px;
      min-height: 9px;
      border-radius: 9999px;
      border: 2px solid var(--mi-background, #FFFFFF);
    }

    .mi-status--online { background: var(--mi-success, #22C55E); }
    .mi-status--busy { background: var(--mi-danger, #DC2626); }
    .mi-status--away { background: var(--mi-warning, #F59E0B); }
    .mi-status--offline { background: var(--mi-text-muted, #64748B); }
  `;

  @property({ type: String }) src = '';
  @property({ type: String }) name = '';
  @property({ type: String }) alt = '';
  @property({ type: String, reflect: true }) size: MiAvatarSize = 'md';
  @property({ type: String, reflect: true }) shape: MiAvatarShape = 'circle';
  @property({ type: String, reflect: true }) status: MiAvatarStatus = 'none';

  @state() private imgError = false;

  override willUpdate(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('src')) this.imgError = false;
  }

  private get initials(): string {
    const cleaned = this.name.trim();
    if (!cleaned) return '?';
    const parts = cleaned.split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  override render() {
    const safeSrc = sanitizeUrl(this.src, { allowDataImage: true });
    const showImg = Boolean(safeSrc) && !this.imgError;
    return html`
      <span
        part="base"
        class=${`mi-avatar mi-avatar--${this.shape} mi-size--${this.size}`}
        role="img"
        aria-label=${this.alt || this.name || 'User avatar'}
      >
        ${showImg
          ? html`<img src=${safeSrc} alt=${this.alt || this.name} @error=${() => (this.imgError = true)} />`
          : html`<span>${this.initials}</span>`}
      </span>
      ${this.status !== 'none'
        ? html`<span part="status" role="img" class=${`mi-status mi-status--${this.status}`} aria-label=${`Status: ${this.status}`}></span>`
        : null}
    `;
  }
}

export function defineMiAvatar(tagName = 'mi-avatar'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiAvatarElement);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-avatar': MiAvatarElement;
  }
}
