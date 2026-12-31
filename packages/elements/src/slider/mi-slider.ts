import { LitElement, css, html } from 'lit';
import { property } from 'lit/decorators.js';
import { defaultTrueBooleanConverter } from '../internal/converters.js';

/**
 * Mimas UI Range Slider (`<mi-slider>`)
 *
 * Accessible range control with filled orbital progress track, live value badge,
 * optional min/max scale labels, `unit` suffix, and Angular/React/Vue bindings.
 */
export class MiSliderElement extends LitElement {
  static styles = css`
    :host {
      display: block;
      width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
    }

    .mi-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 8px;
      font-size: 0.8125rem;
    }

    .mi-label {
      font-weight: 600;
    }

    .mi-val-pill {
      padding: 2px 8px;
      border-radius: 999px;
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.75rem;
      font-weight: 600;
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, var(--mi-primary, #6D28D9));
    }

    .mi-track-wrap {
      position: relative;
      display: flex;
      align-items: center;
      height: 24px;
    }

    input[type='range'] {
      -webkit-appearance: none;
      appearance: none;
      width: 100%;
      height: 6px;
      border-radius: 999px;
      outline: none;
      cursor: pointer;
    }

    input[type='range']::-webkit-slider-thumb {
      -webkit-appearance: none;
      width: 18px;
      height: 18px;
      border-radius: 999px;
      background: var(--mi-primary, #7C3AED);
      border: 2.5px solid var(--mi-background, #FFFFFF);
      box-shadow: 0 2px 8px var(--mi-primary-glow, rgba(124, 58, 237, 0.35));
      cursor: pointer;
      transition: transform 140ms ease;
    }

    input[type='range']::-webkit-slider-thumb:hover {
      transform: scale(1.14);
    }

    input[type='range']::-moz-range-thumb {
      width: 18px;
      height: 18px;
      border-radius: 999px;
      background: var(--mi-primary, #7C3AED);
      border: 2.5px solid var(--mi-background, #FFFFFF);
      box-shadow: 0 2px 8px var(--mi-primary-glow, rgba(124, 58, 237, 0.35));
      cursor: pointer;
    }

    input[type='range']:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .mi-scale {
      display: flex;
      justify-content: space-between;
      margin-top: 4px;
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.7rem;
      color: var(--mi-text-muted, #64748B);
    }
  `;

  @property({ type: Number }) value = 50;
  @property({ type: Number }) min = 0;
  @property({ type: Number }) max = 100;
  @property({ type: Number }) step = 1;
  @property({ type: String }) label = '';
  @property({ type: String }) unit = '';
  @property({ attribute: 'show-value', converter: defaultTrueBooleanConverter }) showValue = true;
  @property({ attribute: 'show-bounds', converter: defaultTrueBooleanConverter }) showBounds = true;
  @property({ type: Boolean }) disabled = false;

  private onInput(e: Event): void {
    const val = Number((e.target as HTMLInputElement).value);
    this.value = val;
    this.dispatchEvent(new CustomEvent('mi-input', { bubbles: true, composed: true, detail: { value: val } }));
    this.dispatchEvent(new CustomEvent('mi-change', { bubbles: true, composed: true, detail: { value: val } }));
  }

  override render() {
    const pct = this.max > this.min ? ((this.value - this.min) / (this.max - this.min)) * 100 : 0;
    const clampedPct = Math.max(0, Math.min(100, pct));
    const trackBg = `linear-gradient(90deg, var(--mi-primary, #7C3AED) ${clampedPct}%, var(--mi-border, #E2E8F0) ${clampedPct}%)`;

    return html`
      <div part="base">
        ${this.label || this.showValue
          ? html`
              <div class="mi-head">
                <span class="mi-label">${this.label}</span>
                ${this.showValue ? html`<span class="mi-val-pill">${this.value}${this.unit}</span>` : null}
              </div>
            `
          : null}
        <div class="mi-track-wrap">
          <input
            part="input"
            type="range"
            min=${this.min}
            max=${this.max}
            step=${this.step}
            .value=${String(this.value)}
            ?disabled=${this.disabled}
            aria-label=${this.label || 'Range slider'}
            style=${`background: ${trackBg};`}
            @input=${this.onInput}
          />
        </div>
        ${this.showBounds
          ? html`
              <div class="mi-scale">
                <span>${this.min}${this.unit}</span>
                <span>${this.max}${this.unit}</span>
              </div>
            `
          : null}
      </div>
    `;
  }
}

export function defineMiSlider(tagName = 'mi-slider'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiSliderElement);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-slider': MiSliderElement;
  }
}
