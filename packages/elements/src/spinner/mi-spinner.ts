import { LitElement, html, css } from 'lit';
import { property } from 'lit/decorators.js';

export type MiSpinnerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type MiSpinnerVariant = 'primary' | 'accent' | 'current';
export type MiSpinnerType = 'ring' | 'orbit' | 'dots' | 'bars' | 'pulse' | 'cube' | 'wave' | 'dna';

/**
 * Mimas UI Spinner (`<mi-spinner>`)
 *
 * 5 built-in animated styles (`ring`, `orbit`, `dots`, `bars`, `pulse`) with
 * `xs | sm | md | lg | xl` sizes, WCAG status semantics, and `prefers-reduced-motion` support.
 */
export class MiSpinnerElement extends LitElement {
  static styles = css`
    :host {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
    }

    .mi-wrap {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .mi-wrap--primary { color: var(--mi-primary, #7C3AED); }
    .mi-wrap--accent { color: var(--mi-accent, #38BDF8); }
    .mi-wrap--current { color: currentColor; }

    .mi-wrap--xs { --mi-sp-size: 16px; }
    .mi-wrap--sm { --mi-sp-size: 20px; }
    .mi-wrap--md { --mi-sp-size: 28px; }
    .mi-wrap--lg { --mi-sp-size: 40px; }
    .mi-wrap--xl { --mi-sp-size: 54px; }

    /* 1. Ring */
    .mi-ring {
      width: var(--mi-sp-size);
      height: var(--mi-sp-size);
      animation: mi-spin 0.78s linear infinite;
    }

    /* 2. Dual Orbital Rings (Signature Mimas) */
    .mi-orbit {
      position: relative;
      width: var(--mi-sp-size);
      height: var(--mi-sp-size);
    }
    .mi-orbit__outer,
    .mi-orbit__inner {
      position: absolute;
      inset: 0;
      border-radius: 9999px;
      border: 2.5px solid transparent;
    }
    .mi-orbit__outer {
      border-top-color: currentColor;
      border-right-color: currentColor;
      animation: mi-spin 0.9s linear infinite;
    }
    .mi-orbit__inner {
      inset: 22%;
      border-bottom-color: var(--mi-accent, #38BDF8);
      border-left-color: var(--mi-accent, #38BDF8);
      animation: mi-spin-reverse 0.7s linear infinite;
    }

    /* 3. Bouncing Dots */
    .mi-dots {
      display: inline-flex;
      align-items: center;
      gap: calc(var(--mi-sp-size) * 0.18);
      height: var(--mi-sp-size);
    }
    .mi-dots span {
      width: calc(var(--mi-sp-size) * 0.28);
      height: calc(var(--mi-sp-size) * 0.28);
      border-radius: 9999px;
      background: currentColor;
      animation: mi-bounce 1s ease-in-out infinite;
    }
    .mi-dots span:nth-child(2) { animation-delay: 0.16s; }
    .mi-dots span:nth-child(3) { animation-delay: 0.32s; }

    /* 4. Equalizer Bars */
    .mi-bars {
      display: inline-flex;
      align-items: center;
      gap: calc(var(--mi-sp-size) * 0.12);
      height: var(--mi-sp-size);
    }
    .mi-bars span {
      width: calc(var(--mi-sp-size) * 0.14);
      height: 55%;
      border-radius: 9999px;
      background: currentColor;
      animation: mi-bar-wave 0.95s ease-in-out infinite;
    }
    .mi-bars span:nth-child(2) { animation-delay: 0.12s; }
    .mi-bars span:nth-child(3) { animation-delay: 0.24s; }
    .mi-bars span:nth-child(4) { animation-delay: 0.36s; }

    /* 5. Sonar Pulse */
    .mi-pulse {
      position: relative;
      width: var(--mi-sp-size);
      height: var(--mi-sp-size);
    }
    .mi-pulse span {
      position: absolute;
      inset: 0;
      border-radius: 9999px;
      border: 2.5px solid currentColor;
      animation: mi-sonar 1.25s cubic-bezier(0, 0.2, 0.8, 1) infinite;
    }
    .mi-pulse span:nth-child(2) {
      animation-delay: -0.62s;
    }

    /* 6. Orbiting 2x2 Cube Grid */
    .mi-cube {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: calc(var(--mi-sp-size) * 0.12);
      width: var(--mi-sp-size);
      height: var(--mi-sp-size);
    }
    .mi-cube span {
      border-radius: 3px;
      background: currentColor;
      animation: mi-cube-fade 1.1s ease-in-out infinite;
    }
    .mi-cube span:nth-child(2) { animation-delay: 0.15s; }
    .mi-cube span:nth-child(4) { animation-delay: 0.3s; }
    .mi-cube span:nth-child(3) { animation-delay: 0.45s; }

    /* 7. Fluid Ripple Wave */
    .mi-wave {
      display: inline-flex;
      align-items: flex-end;
      gap: calc(var(--mi-sp-size) * 0.1);
      height: var(--mi-sp-size);
    }
    .mi-wave span {
      width: calc(var(--mi-sp-size) * 0.13);
      height: 100%;
      border-radius: 9999px;
      background: linear-gradient(180deg, var(--mi-accent, #38BDF8), currentColor);
      transform-origin: bottom;
      animation: mi-wave-scale 1s ease-in-out infinite;
    }
    .mi-wave span:nth-child(2) { animation-delay: 0.12s; }
    .mi-wave span:nth-child(3) { animation-delay: 0.24s; }
    .mi-wave span:nth-child(4) { animation-delay: 0.36s; }
    .mi-wave span:nth-child(5) { animation-delay: 0.48s; }

    /* 8. Dual Orbital DNA Helix */
    .mi-dna {
      display: inline-flex;
      align-items: center;
      gap: calc(var(--mi-sp-size) * 0.18);
      height: var(--mi-sp-size);
    }
    .mi-dna span {
      width: calc(var(--mi-sp-size) * 0.22);
      height: calc(var(--mi-sp-size) * 0.22);
      border-radius: 9999px;
      background: currentColor;
      animation: mi-dna-bob 0.9s ease-in-out infinite alternate;
    }
    .mi-dna span:nth-child(2n) {
      background: var(--mi-accent, #38BDF8);
      animation-direction: alternate-reverse;
    }
    .mi-dna span:nth-child(2) { animation-delay: 0.15s; }
    .mi-dna span:nth-child(3) { animation-delay: 0.3s; }
    .mi-dna span:nth-child(4) { animation-delay: 0.45s; }

    .mi-label {
      font-size: 0.875rem;
      color: var(--mi-text-secondary, #334155);
      font-weight: 500;
    }

    @keyframes mi-spin {
      to { transform: rotate(360deg); }
    }
    @keyframes mi-spin-reverse {
      to { transform: rotate(-360deg); }
    }
    @keyframes mi-bounce {
      0%, 80%, 100% { transform: scale(0.55); opacity: 0.45; }
      40% { transform: scale(1); opacity: 1; }
    }
    @keyframes mi-bar-wave {
      0%, 100% { transform: scaleY(0.45); opacity: 0.55; }
      50% { transform: scaleY(1.25); opacity: 1; }
    }
    @keyframes mi-sonar {
      0% { transform: scale(0.15); opacity: 1; }
      100% { transform: scale(1); opacity: 0; }
    }
    @keyframes mi-cube-fade {
      0%, 100% { opacity: 0.25; transform: scale(0.78); }
      50% { opacity: 1; transform: scale(1); }
    }
    @keyframes mi-wave-scale {
      0%, 100% { transform: scaleY(0.28); opacity: 0.55; }
      50% { transform: scaleY(1); opacity: 1; }
    }
    @keyframes mi-dna-bob {
      from { transform: translateY(-30%) scale(0.82); opacity: 0.65; }
      to { transform: translateY(30%) scale(1.08); opacity: 1; }
    }
    @media (prefers-reduced-motion: reduce) {
      .mi-ring, .mi-orbit__outer, .mi-orbit__inner, .mi-dots span,
      .mi-bars span, .mi-pulse span, .mi-cube span, .mi-wave span, .mi-dna span {
        animation: none;
      }
    }
  `;

  @property({ type: String, reflect: true }) type: MiSpinnerType = 'ring';
  @property({ type: String, reflect: true }) size: MiSpinnerSize = 'md';
  @property({ type: String, reflect: true }) variant: MiSpinnerVariant = 'primary';
  @property({ type: String }) label = '';

  private renderGraphic() {
    switch (this.type) {
      case 'orbit':
        return html`
          <span class="mi-orbit">
            <span class="mi-orbit__outer"></span>
            <span class="mi-orbit__inner"></span>
          </span>
        `;
      case 'dots':
        return html`<span class="mi-dots"><span></span><span></span><span></span></span>`;
      case 'bars':
        return html`<span class="mi-bars"><span></span><span></span><span></span><span></span></span>`;
      case 'pulse':
        return html`<span class="mi-pulse"><span></span><span></span></span>`;
      case 'cube':
        return html`<span class="mi-cube"><span></span><span></span><span></span><span></span></span>`;
      case 'wave':
        return html`<span class="mi-wave"><span></span><span></span><span></span><span></span><span></span></span>`;
      case 'dna':
        return html`<span class="mi-dna"><span></span><span></span><span></span><span></span></span>`;
      default:
        return html`
          <svg class="mi-ring" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity="0.2" stroke-width="2.8" />
            <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" />
          </svg>
        `;
    }
  }

  override render() {
    return html`
      <span
        part="base"
        role="status"
        aria-label=${this.label || 'Loading'}
        class=${`mi-wrap mi-wrap--${this.size} mi-wrap--${this.variant}`}
      >
        ${this.renderGraphic()}
      </span>
      ${this.label ? html`<span part="label" class="mi-label">${this.label}</span>` : null}
    `;
  }
}

export function defineMiSpinner(tagName = 'mi-spinner'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiSpinnerElement);
  }
}


declare global {
  interface HTMLElementTagNameMap {
    'mi-spinner': MiSpinnerElement;
  }
}
