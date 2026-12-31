import { LitElement, html, css } from 'lit';
import { property } from 'lit/decorators.js';
import { playMimasSound } from '@mimas-ui/core';

export interface MiAccordionItem {
  id: string;
  title: string;
  content: string;
  subtitle?: string;
  badge?: string;
  disabled?: boolean;
}

export type MiAccordionVariant = 'default' | 'bordered' | 'separated';

/**
 * Mimas UI Accordion (`<mi-accordion>`)
 *
 * Smooth CSS grid-row height animation (`0fr -> 1fr`), single or multiple open panels,
 * full ARIA disclosure semantics, and optional Web Audio sound feedback.
 */
export class MiAccordionElement extends LitElement {
  static styles = css`
    :host {
      display: block;
      width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      --mi-acc-transition: 220ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    .mi-acc {
      display: flex;
      flex-direction: column;
    }

    .mi-acc--bordered {
      border: 1px solid var(--mi-border, #E2E8F0);
      border-radius: var(--mi-radius-lg, 12px);
      background: var(--mi-background, #FFFFFF);
      overflow: hidden;
    }

    .mi-acc--separated {
      gap: 10px;
    }

    .mi-item {
      border-bottom: 1px solid var(--mi-border, #E2E8F0);
    }

    .mi-acc--bordered .mi-item:last-child {
      border-bottom: none;
    }

    .mi-acc--separated .mi-item {
      border: 1px solid var(--mi-border, #E2E8F0);
      border-radius: var(--mi-radius-lg, 12px);
      background: var(--mi-background, #FFFFFF);
      overflow: hidden;
      transition: border-color var(--mi-acc-transition);
    }

    .mi-acc--separated .mi-item--open {
      border-color: var(--mi-primary, #7C3AED);
    }

    .mi-trigger {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      width: 100%;
      padding: 14px 16px;
      border: none;
      background: transparent;
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      text-align: left;
      cursor: pointer;
      transition: background-color 140ms ease;
    }

    .mi-trigger:hover:not(:disabled) {
      background: var(--mi-surface, #F8FBFF);
    }

    .mi-trigger:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: -2px;
    }

    .mi-trigger:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    @media (pointer: coarse) {
      .mi-trigger {
        min-height: 48px;
      }
    }

    .mi-title-wrap {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .mi-title {
      font-size: 0.9375rem;
      font-weight: 600;
      line-height: 1.35;
    }

    .mi-subtitle {
      font-size: 0.8125rem;
      color: var(--mi-text-muted, #64748B);
    }

    .mi-right {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
    }

    .mi-badge {
      padding: 2px 8px;
      border-radius: 9999px;
      font-size: 0.7rem;
      font-weight: 600;
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #6D28D9);
    }

    .mi-chevron {
      color: var(--mi-text-muted, #64748B);
      transition: transform var(--mi-acc-transition), color var(--mi-acc-transition);
    }

    .mi-item--open .mi-chevron {
      transform: rotate(180deg);
      color: var(--mi-primary-text, #6D28D9);
    }

    .mi-collapse {
      display: grid;
      grid-template-rows: 0fr;
      transition: grid-template-rows var(--mi-acc-transition);
    }

    .mi-item--open .mi-collapse {
      grid-template-rows: 1fr;
    }

    .mi-collapse-inner {
      overflow: hidden;
    }

    .mi-content {
      padding: 0 16px 16px;
      font-size: 0.875rem;
      line-height: 1.6;
      color: var(--mi-text-secondary, #334155);
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-collapse,
      .mi-chevron {
        transition: none;
      }
    }
  `;

  @property({ type: Array }) items: MiAccordionItem[] = [];
  @property({ type: Array }) value: string[] = [];
  @property({ type: Boolean, reflect: true }) multiple = false;
  @property({ type: String, reflect: true }) variant: MiAccordionVariant = 'bordered';
  @property({ type: Boolean, reflect: true }) sound = false;

  private toggle(item: MiAccordionItem): void {
    if (item.disabled) return;
    const isCurrentlyOpen = this.value.includes(item.id);
    let next: string[];

    if (isCurrentlyOpen) {
      next = this.value.filter((id) => id !== item.id);
    } else {
      next = this.multiple ? [...this.value, item.id] : [item.id];
    }

    this.value = next;
    if (this.sound) {
      playMimasSound('click');
    }

    this.dispatchEvent(
      new CustomEvent('mi-change', {
        bubbles: true,
        composed: true,
        detail: {
          openIds: next,
          toggledId: item.id,
          isOpen: !isCurrentlyOpen,
        },
      })
    );
  }

  override render() {
    return html`
      <div part="base" class=${`mi-acc mi-acc--${this.variant}`}>
        ${this.items.map((item) => {
          const isOpen = this.value.includes(item.id);
          const panelId = `mi-acc-panel-${item.id}`;
          return html`
            <div part="item" class=${isOpen ? 'mi-item mi-item--open' : 'mi-item'}>
              <button
                part="trigger"
                type="button"
                class="mi-trigger"
                aria-expanded=${isOpen ? 'true' : 'false'}
                aria-controls=${panelId}
                ?disabled=${item.disabled}
                @click=${() => this.toggle(item)}
              >
                <span class="mi-title-wrap">
                  <span class="mi-title">${item.title}</span>
                  ${item.subtitle ? html`<span class="mi-subtitle">${item.subtitle}</span>` : null}
                </span>
                <span class="mi-right">
                  ${item.badge ? html`<span class="mi-badge">${item.badge}</span>` : null}
                  <svg
                    class="mi-chevron"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </span>
              </button>
              <div id=${panelId} role="region" class="mi-collapse">
                <div class="mi-collapse-inner">
                  <div part="content" class="mi-content">
                    ${item.content}
                    <slot name=${`panel-${item.id}`}></slot>
                  </div>
                </div>
              </div>
            </div>
          `;
        })}
      </div>
    `;
  }
}

export function defineMiAccordion(tagName = 'mi-accordion'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiAccordionElement);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-accordion': MiAccordionElement;
  }
}
