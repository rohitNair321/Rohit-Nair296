import { LitElement, css, html, nothing } from 'lit';
import { property } from 'lit/decorators.js';

export type MiStepStatus = 'pending' | 'active' | 'completed' | 'error';
export type MiStepperOrientation = 'horizontal' | 'vertical';

export interface MiStepItem {
  id: string;
  label: string;
  description?: string;
  status?: MiStepStatus;
  disabled?: boolean;
}

export interface MiStepClickDetail {
  index: number;
  step: MiStepItem;
}

/**
 * Mimas UI Stepper (`<mi-stepper>`)
 *
 * Multi-step onboarding / checkout / deployment flow indicator supporting
 * horizontal and vertical orientations, automatic mobile vertical collapse
 * via `@container`, completed/active/error states, and clickable navigation.
 */
export class MiStepperElement extends LitElement {
  static styles = css`
    :host {
      display: block;
      container-type: inline-size;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    .mi-stepper {
      display: flex;
      gap: 8px;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    .mi-stepper--horizontal {
      flex-direction: row;
      align-items: flex-start;
    }

    .mi-stepper--vertical {
      flex-direction: column;
      gap: 0;
    }

    .mi-step {
      position: relative;
      display: flex;
      flex: 1;
      min-width: 0;
    }

    .mi-stepper--horizontal .mi-step {
      flex-direction: column;
      align-items: flex-start;
      gap: 8px;
    }

    .mi-stepper--vertical .mi-step {
      flex-direction: row;
      align-items: flex-start;
      gap: 12px;
      padding-bottom: 20px;
    }

    .mi-stepper--vertical .mi-step:last-child {
      padding-bottom: 0;
    }

    .mi-step-head {
      display: flex;
      align-items: center;
      width: 100%;
      gap: 10px;
    }

    .mi-stepper--vertical .mi-step-head {
      width: auto;
      flex-direction: column;
      align-self: stretch;
    }

    .mi-node {
      width: 32px;
      height: 32px;
      border-radius: 999px;
      border: 2px solid var(--mi-border-strong, #CBD5E1);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text-muted, #475569);
      font-size: 0.82rem;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      padding: 0;
      font-family: inherit;
      transition: border-color 150ms ease, background-color 150ms ease, color 150ms ease, box-shadow 150ms ease;
    }

    button.mi-node {
      cursor: pointer;
    }

    button.mi-node:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    button.mi-node:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-node--active {
      border-color: var(--mi-primary, #7C3AED);
      background: var(--mi-primary, #7C3AED);
      color: var(--mi-primary-fg, #FFFFFF);
      box-shadow: 0 0 0 4px var(--mi-primary-glow, rgba(124, 58, 237, 0.22));
    }

    .mi-node--completed {
      border-color: var(--mi-success, #16A34A);
      background: var(--mi-success-bg, #DCFCE7);
      color: var(--mi-success-text, #15803D);
    }

    .mi-node--error {
      border-color: var(--mi-danger, #DC2626);
      background: var(--mi-danger-bg, #FEE2E2);
      color: var(--mi-danger-text, #B91C1C);
    }

    .mi-connector {
      flex: 1;
      height: 2px;
      border-radius: 999px;
      background: var(--mi-border, #E2E8F0);
      transition: background-color 200ms ease;
    }

    .mi-connector--done {
      background: var(--mi-success, #16A34A);
    }

    .mi-stepper--vertical .mi-connector {
      width: 2px;
      height: auto;
      min-height: 24px;
      flex: 1;
    }

    .mi-step-body {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
      padding-right: 12px;
    }

    .mi-step-label {
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--mi-text, #0F172A);
    }

    .mi-step-label--pending {
      color: var(--mi-text-muted, #475569);
    }

    .mi-step-desc {
      font-size: 0.78rem;
      color: var(--mi-text-muted, #475569);
      line-height: 1.4;
    }

    .mi-sr-only {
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
      button.mi-node {
        width: 44px;
        height: 44px;
      }
    }

    /* Auto-collapse horizontal stepper to vertical on narrow containers/mobile */
    @container (max-width: 560px) {
      .mi-stepper--horizontal {
        flex-direction: column;
        gap: 0;
      }
      .mi-stepper--horizontal .mi-step {
        flex-direction: row;
        gap: 12px;
        padding-bottom: 18px;
      }
      .mi-stepper--horizontal .mi-step:last-child {
        padding-bottom: 0;
      }
      .mi-stepper--horizontal .mi-step-head {
        width: auto;
        flex-direction: column;
        align-self: stretch;
      }
      .mi-stepper--horizontal .mi-connector {
        width: 2px;
        height: auto;
        min-height: 22px;
      }
    }
  `;

  @property({ type: Array }) steps: MiStepItem[] = [];
  @property({ type: Number }) active = 0;
  @property({ type: String, reflect: true }) orientation: MiStepperOrientation = 'horizontal';
  @property({ type: Boolean }) clickable = false;

  private resolveStatus(step: MiStepItem, idx: number): MiStepStatus {
    if (step.status) return step.status;
    if (idx < this.active) return 'completed';
    if (idx === this.active) return 'active';
    return 'pending';
  }

  private handleStepClick(step: MiStepItem, index: number): void {
    if (!this.clickable || step.disabled) return;
    this.active = index;
    this.dispatchEvent(
      new CustomEvent<MiStepClickDetail>('mi-step-click', {
        bubbles: true,
        composed: true,
        detail: { index, step },
      })
    );
  }

  private renderIndicator(status: MiStepStatus, idx: number) {
    if (status === 'completed') {
      return html`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;
    }
    if (status === 'error') {
      return html`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>`;
    }
    return html`${idx + 1}`;
  }

  override render() {
    const list = this.steps ?? [];
    if (list.length === 0) return null;

    return html`
      <ol part="base" class=${`mi-stepper mi-stepper--${this.orientation}`}>
        ${list.map((step, idx) => {
          const status = this.resolveStatus(step, idx);
          const isLast = idx === list.length - 1;
          const nodeClass = `mi-node mi-node--${status}`;

          return html`
            <li
              part="step"
              class="mi-step"
              aria-current=${status === 'active' ? 'step' : nothing}
            >
              <div class="mi-step-head">
                ${this.clickable
                  ? html`
                      <button
                        type="button"
                        class=${nodeClass}
                        ?disabled=${Boolean(step.disabled)}
                        aria-label=${`Step ${idx + 1}: ${step.label} (${status})`}
                        @click=${() => this.handleStepClick(step, idx)}
                      >
                        ${this.renderIndicator(status, idx)}
                      </button>
                    `
                  : html`<span class=${nodeClass} aria-hidden="true">${this.renderIndicator(status, idx)}</span>`}
                ${!isLast
                  ? html`<span class=${`mi-connector ${status === 'completed' ? 'mi-connector--done' : ''}`} aria-hidden="true"></span>`
                  : null}
              </div>
              <div class="mi-step-body">
                <span class=${`mi-step-label ${status === 'pending' ? 'mi-step-label--pending' : ''}`}>
                  ${step.label}
                  ${!this.clickable && (status === 'completed' || status === 'error')
                    ? html`<span class="mi-sr-only"> (${status})</span>`
                    : null}
                </span>
                ${step.description ? html`<span class="mi-step-desc">${step.description}</span>` : null}
              </div>
            </li>
          `;
        })}
      </ol>
    `;
  }
}

export function defineMiStepper(tagName = 'mi-stepper'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiStepperElement);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mi-stepper': MiStepperElement;
  }
}
