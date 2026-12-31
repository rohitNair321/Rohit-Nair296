import { LitElement, html, css } from 'lit';
import { property, state } from 'lit/decorators.js';
import { playMimasSound, type MimasSoundType } from '@mimas-ui/core';

export type MiToastVariant = 'success' | 'error' | 'warning' | 'info' | 'neutral' | 'loading';
export type MiToastPosition = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center';

export interface MiToastAction {
  label: string;
  onClick: () => void;
  dismissOnClick?: boolean;
}

export interface MiToastOptions {
  title: string;
  message?: string;
  description?: string;
  variant?: MiToastVariant;
  duration?: number;
  sound?: boolean;
  position?: MiToastPosition;
  action?: MiToastAction;
}

export type MiToastMessageSpec<T = unknown> =
  | string
  | { title: string; description?: string; message?: string; action?: MiToastAction }
  | ((value: T) => string | { title: string; description?: string; message?: string; action?: MiToastAction });

export interface MiToastPromiseMessages<T> {
  loading: string | { title: string; description?: string; message?: string };
  success: MiToastMessageSpec<T>;
  error: MiToastMessageSpec<unknown>;
}

interface ActiveToast {
  id: string;
  title: string;
  message: string;
  variant: MiToastVariant;
  duration: number;
  sound: boolean;
  action?: MiToastAction;
}

const SOUND_VARIANTS = new Set<string>(['success', 'error', 'warning', 'info']);

/**
 * Mimas UI Sound-Enabled Toast Container (`<mi-toast-container>` + `miToast`)
 *
 * Stacked notification toasts with `miToast.promise()` live morphing spinner,
 * inline Action buttons, Description/Message support, auto-dismiss progress bar,
 * pause-on-hover, optional Web Audio chimes, and configurable `--mi-z-toast`.
 */
export class MiToastContainerElement extends LitElement {
  static styles = css`
    :host {
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    .mi-stack {
      position: fixed;
      z-index: var(--mi-z-toast, 1700);
      display: flex;
      flex-direction: column;
      gap: 10px;
      width: min(380px, calc(100vw - 24px - env(safe-area-inset-left, 0px) - env(safe-area-inset-right, 0px)));
      pointer-events: none;
    }

    .mi-stack--top-right { top: calc(16px + env(safe-area-inset-top, 0px)); right: max(12px, env(safe-area-inset-right, 0px)); }
    .mi-stack--top-left { top: calc(16px + env(safe-area-inset-top, 0px)); left: max(12px, env(safe-area-inset-left, 0px)); }
    .mi-stack--bottom-right { bottom: calc(16px + env(safe-area-inset-bottom, 0px)); right: max(12px, env(safe-area-inset-right, 0px)); }
    .mi-stack--bottom-left { bottom: calc(16px + env(safe-area-inset-bottom, 0px)); left: max(12px, env(safe-area-inset-left, 0px)); }
    .mi-stack--top-center { top: calc(16px + env(safe-area-inset-top, 0px)); left: 50%; transform: translateX(-50%); }

    .mi-toast {
      position: relative;
      pointer-events: auto;
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 14px 14px 16px;
      border-radius: var(--mi-radius-lg, 12px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text, #0F172A);
      box-shadow: var(--mi-shadow-lg, 0 12px 32px rgba(15, 23, 42, 0.2));
      overflow: hidden;
      animation: mi-toast-in 200ms cubic-bezier(0.2, 0.85, 0.3, 1.05);
    }

    .mi-dot {
      width: 24px;
      height: 24px;
      border-radius: 9999px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      margin-top: 1px;
    }

    .mi-dot--success { background: var(--mi-success-bg, #DCFCE7); color: var(--mi-success-text, #15803D); }
    .mi-dot--error { background: var(--mi-danger-bg, #FEE2E2); color: var(--mi-danger-text, #B91C1C); }
    .mi-dot--warning { background: var(--mi-warning-bg, #FEF3C7); color: var(--mi-warning-text, #B45309); }
    .mi-dot--info { background: var(--mi-info-bg, #E0F2FE); color: var(--mi-info-text, #075985); }
    .mi-dot--neutral { background: var(--mi-surface-alt, #F1F5F9); color: var(--mi-text-secondary, #334155); }
    .mi-dot--loading { background: var(--mi-primary-soft, #EDE9FE); color: var(--mi-primary-text, #6D28D9); }

    .mi-spin {
      animation: mi-toast-spin 0.85s linear infinite;
    }

    @keyframes mi-toast-spin {
      to { transform: rotate(360deg); }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-toast { animation: none; }
      .mi-spin { animation-duration: 2.2s; }
    }

    .mi-body {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }

    .mi-title {
      font-size: 0.875rem;
      font-weight: 600;
      line-height: 1.3;
    }

    .mi-msg {
      font-size: 0.8125rem;
      color: var(--mi-text-muted, #475569);
      line-height: 1.45;
    }

    .mi-action-wrap {
      margin-top: 8px;
      display: flex;
      gap: 8px;
    }

    .mi-action-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      height: 28px;
      padding: 0 11px;
      border-radius: var(--mi-radius-sm, 6px);
      border: 1px solid var(--mi-border-strong, #CBD5E1);
      background: var(--mi-surface, #F8FAFC);
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.78rem;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 120ms ease, border-color 120ms ease;
    }

    .mi-action-btn:hover {
      background: var(--mi-surface-alt, #F1F5F9);
      border-color: var(--mi-primary, #7C3AED);
    }

    .mi-action-btn:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-close {
      border: none;
      background: transparent;
      color: var(--mi-text-muted, #475569);
      cursor: pointer;
      width: 28px;
      height: 28px;
      border-radius: 6px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      margin: -2px -4px 0 0;
    }

    .mi-close:hover {
      background: var(--mi-surface-alt, #F1F5F9);
      color: var(--mi-text, #0F172A);
    }

    .mi-close:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-progress {
      position: absolute;
      left: 0;
      bottom: 0;
      height: 3px;
      width: 100%;
      transform-origin: left center;
      animation: mi-shrink linear forwards;
    }

    .mi-toast:hover .mi-progress {
      animation-play-state: paused;
    }

    .mi-progress--success { background: var(--mi-success, #16A34A); }
    .mi-progress--error { background: var(--mi-danger, #DC2626); }
    .mi-progress--warning { background: var(--mi-warning, #D97706); }
    .mi-progress--info { background: var(--mi-info, #0284C7); }
    .mi-progress--neutral { background: var(--mi-border-strong, #94A3B8); }
    .mi-progress--loading { background: var(--mi-primary, #7C3AED); }

    @keyframes mi-toast-in {
      from { opacity: 0; transform: translateY(-8px) scale(0.96); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    @keyframes mi-shrink {
      from { transform: scaleX(1); }
      to { transform: scaleX(0); }
    }

    @media (pointer: coarse) {
      .mi-close { width: 36px; height: 36px; }
      .mi-action-btn { height: 36px; padding: 0 14px; }
    }
  `;

  @property({ type: String, reflect: true }) position: MiToastPosition = 'top-right';
  @state() private items: ActiveToast[] = [];

  private timers = new Map<string, ReturnType<typeof setTimeout>>();

  override disconnectedCallback(): void {
    for (const timer of this.timers.values()) clearTimeout(timer);
    this.timers.clear();
    super.disconnectedCallback();
  }

  push(options: MiToastOptions): string {
    const id = `mi-toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const variant = options.variant ?? 'info';
    const defaultDuration = variant === 'loading' ? 0 : 3800;
    const toast: ActiveToast = {
      id,
      title: options.title,
      message: options.description ?? options.message ?? '',
      variant,
      duration: options.duration ?? defaultDuration,
      sound: options.sound ?? false,
      action: options.action,
    };

    if (options.position) {
      this.position = options.position;
    }

    this.items = [...this.items, toast];

    if (toast.sound && SOUND_VARIANTS.has(toast.variant)) {
      playMimasSound(toast.variant as MimasSoundType);
    }

    if (toast.duration > 0) {
      this.scheduleDismiss(id, toast.duration);
    }

    return id;
  }

  updateToast(id: string, patch: Partial<MiToastOptions>): void {
    const existing = this.items.find((i) => i.id === id);
    if (!existing) return; // Safely no-op if user already dismissed

    const nextVariant = patch.variant ?? existing.variant;
    const nextDuration = patch.duration ?? (nextVariant === 'loading' ? 0 : 3800);
    const nextSound = patch.sound ?? existing.sound;

    const updated: ActiveToast = {
      ...existing,
      title: patch.title ?? existing.title,
      message: patch.description ?? patch.message ?? existing.message,
      variant: nextVariant,
      duration: nextDuration,
      sound: nextSound,
      action: patch.action !== undefined ? patch.action : existing.action,
    };

    this.items = this.items.map((item) => (item.id === id ? updated : item));

    if (nextSound && SOUND_VARIANTS.has(nextVariant)) {
      playMimasSound(nextVariant as MimasSoundType);
    }

    this.pauseDismiss(id);
    if (nextDuration > 0) {
      this.scheduleDismiss(id, nextDuration);
    }
  }

  dismiss(id: string): void {
    const t = this.timers.get(id);
    if (t) clearTimeout(t);
    this.timers.delete(id);
    this.items = this.items.filter((i) => i.id !== id);
  }

  private scheduleDismiss(id: string, ms: number): void {
    const existing = this.timers.get(id);
    if (existing) clearTimeout(existing);
    this.timers.set(
      id,
      setTimeout(() => this.dismiss(id), ms)
    );
  }

  private pauseDismiss(id: string): void {
    const existing = this.timers.get(id);
    if (existing) clearTimeout(existing);
  }

  private handleAction(t: ActiveToast): void {
    if (!t.action) return;
    t.action.onClick();
    if (t.action.dismissOnClick !== false) {
      this.dismiss(t.id);
    }
  }

  private renderGlyph(variant: MiToastVariant) {
    if (variant === 'loading') {
      return html`
        <svg class="mi-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round">
          <circle cx="12" cy="12" r="9" stroke-opacity="0.25" />
          <path d="M21 12a9 9 0 0 0-9-9" />
        </svg>
      `;
    }
    if (variant === 'success') {
      return html`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12" /></svg>`;
    }
    if (variant === 'error') {
      return html`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>`;
    }
    if (variant === 'neutral') {
      return html`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="4" /></svg>`;
    }
    return html`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M12 8v5" /><path d="M12 16h.01" /></svg>`;
  }

  override render() {
    if (this.items.length === 0) return null;

    return html`
      <div class=${`mi-stack mi-stack--${this.position}`} role="region" aria-label="Notifications">
        ${this.items.map(
          (t) => html`
            <div
              part="toast"
              class="mi-toast"
              role=${t.variant === 'error' ? 'alert' : 'status'}
              aria-live=${t.variant === 'error' ? 'assertive' : 'polite'}
              @mouseenter=${() => this.pauseDismiss(t.id)}
              @mouseleave=${() => t.duration > 0 && this.scheduleDismiss(t.id, 1400)}
            >
              <span class=${`mi-dot mi-dot--${t.variant}`} aria-hidden="true">
                ${this.renderGlyph(t.variant)}
              </span>
              <div class="mi-body">
                <div class="mi-title">${t.title}</div>
                ${t.message ? html`<div class="mi-msg">${t.message}</div>` : null}
                ${t.action
                  ? html`
                      <div class="mi-action-wrap">
                        <button type="button" part="action" class="mi-action-btn" @click=${() => this.handleAction(t)}>
                          ${t.action.label}
                        </button>
                      </div>
                    `
                  : null}
              </div>
              <button type="button" class="mi-close" aria-label="Dismiss notification" @click=${() => this.dismiss(t.id)}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
              ${t.duration > 0
                ? html`<div class=${`mi-progress mi-progress--${t.variant}`} style=${`animation-duration: ${t.duration}ms;`}></div>`
                : null}
            </div>
          `
        )}
      </div>
    `;
  }
}

export function defineMiToast(tagName = 'mi-toast-container'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiToastContainerElement);
  }
}

let singletonContainer: MiToastContainerElement | null = null;

function ensureContainer(): MiToastContainerElement | null {
  if (typeof document === 'undefined') return null;
  defineMiToast();
  if (!singletonContainer || !singletonContainer.isConnected) {
    singletonContainer = document.createElement('mi-toast-container') as MiToastContainerElement;
    document.body.appendChild(singletonContainer);
  }
  return singletonContainer;
}

function resolveSpec<T>(spec: MiToastMessageSpec<T>, val: T): { title: string; message: string; action?: MiToastAction } {
  const resolved = typeof spec === 'function' ? spec(val) : spec;
  if (typeof resolved === 'string') return { title: resolved, message: '' };
  return {
    title: resolved.title,
    message: resolved.description ?? resolved.message ?? '',
    action: resolved.action,
  };
}

export const miToast = {
  show(options: MiToastOptions): string {
    return ensureContainer()?.push(options) ?? '';
  },
  update(id: string, patch: Partial<MiToastOptions>): void {
    singletonContainer?.updateToast(id, patch);
  },
  neutral(title: string, message?: string, opts?: Partial<MiToastOptions>): string {
    return this.show({ title, message, variant: 'neutral', ...opts });
  },
  loading(title: string, message?: string, opts?: Partial<MiToastOptions>): string {
    return this.show({ duration: 0, ...opts, title, message, variant: 'loading', sound: false });
  },
  success(title: string, message?: string, opts?: Partial<MiToastOptions>): string {
    return this.show({ title, message, variant: 'success', ...opts });
  },
  error(title: string, message?: string, opts?: Partial<MiToastOptions>): string {
    return this.show({ title, message, variant: 'error', ...opts });
  },
  warning(title: string, message?: string, opts?: Partial<MiToastOptions>): string {
    return this.show({ title, message, variant: 'warning', ...opts });
  },
  info(title: string, message?: string, opts?: Partial<MiToastOptions>): string {
    return this.show({ title, message, variant: 'info', ...opts });
  },
  promise<T>(
    promiseOrFactory: Promise<T> | (() => Promise<T>),
    messages: MiToastPromiseMessages<T>,
    opts?: Partial<MiToastOptions>
  ): Promise<T> {
    const loadingSpec = typeof messages.loading === 'string'
      ? { title: messages.loading, message: '' }
      : { title: messages.loading.title, message: messages.loading.description ?? messages.loading.message ?? '' };
    const id = this.loading(loadingSpec.title, loadingSpec.message, { position: opts?.position });
    const p = Promise.resolve().then(() =>
      typeof promiseOrFactory === 'function' ? promiseOrFactory() : promiseOrFactory
    );

    return p.then(
      (result) => {
        const s = resolveSpec(messages.success, result);
        this.update(id, {
          title: s.title,
          message: s.message,
          action: s.action,
          variant: 'success',
          duration: opts?.duration ?? 3800,
          sound: opts?.sound ?? false,
        });
        return result;
      },
      (err) => {
        const e = resolveSpec(messages.error, err);
        this.update(id, {
          title: e.title,
          message: e.message,
          action: e.action,
          variant: 'error',
          duration: opts?.duration ?? 4500,
          sound: opts?.sound ?? false,
        });
        throw err;
      }
    );
  },
  dismiss(id: string): void {
    singletonContainer?.dismiss(id);
  },
};

declare global {
  interface HTMLElementTagNameMap {
    'mi-toast-container': MiToastContainerElement;
  }
}
