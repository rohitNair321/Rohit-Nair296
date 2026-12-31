import { LitElement, css, html, nothing, type TemplateResult } from 'lit';
import { property, state } from 'lit/decorators.js';
import { sanitizeUrl } from '@mimas-ui/core';
import { defaultTrueBooleanConverter } from '../internal/converters.js';

export type MiConversationRole = 'user' | 'assistant' | 'system';
export type MiToolCallStatus = 'running' | 'done' | 'error';

export interface MiConversationToolCall {
  id: string;
  name: string;
  status: MiToolCallStatus;
  summary?: string;
}

export interface MiConversationMessage {
  id: string;
  role: MiConversationRole;
  author?: string;
  avatarSrc?: string;
  content: string;
  timestamp?: string;
  streaming?: boolean;
  toolCalls?: MiConversationToolCall[];
}

export interface MiConversationActionDetail {
  action: 'copy' | 'like' | 'dislike' | 'retry';
  message: MiConversationMessage;
}

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'AI';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Tokenizes inline markdown (`**bold**`, `` `code` ``, `[label](url)`) strictly into
 * Lit TemplateResults — ZERO `innerHTML`, ZERO XSS risk, `sanitizeUrl()` on all links.
 */
function renderInlineTokens(text: string): Array<string | TemplateResult> {
  const out: Array<string | TemplateResult> = [];
  const regex = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIdx) {
      out.push(text.slice(lastIdx, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      out.push(html`<strong>${token.slice(2, -2)}</strong>`);
    } else if (token.startsWith('`') && token.endsWith('`')) {
      out.push(html`<code class="mi-inline-code">${token.slice(1, -1)}</code>`);
    } else if (token.startsWith('[')) {
      const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (m) {
        const safeHref = sanitizeUrl(m[2]);
        if (safeHref) {
          out.push(
            html`<a class="mi-msg-link" href=${safeHref} target="_blank" rel="noopener noreferrer">${m[1]}</a>`
          );
        } else {
          out.push(m[1]);
        }
      }
    }
    lastIdx = match.index + token.length;
  }

  if (lastIdx < text.length) out.push(text.slice(lastIdx));
  return out;
}

/**
 * Splits message content into fenced code blocks and safe text paragraphs with zero `innerHTML`.
 */
function renderSafeContent(rawContent: string | undefined | null): TemplateResult[] {
  const content = typeof rawContent === 'string' ? rawContent : '';
  const blocks: TemplateResult[] = [];
  const fenceRe = /```([a-zA-Z0-9_-]*)\r?\n([\s\S]*?)```/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null;

  const pushText = (chunk: string) => {
    const paragraphs = chunk.split(/\r?\n\s*\r?\n/).filter((p) => p.trim().length > 0);
    for (const para of paragraphs) {
      const lines = para.split(/\r?\n/);
      blocks.push(
        html`<p class="mi-msg-p">
          ${lines.map((line, i) => html`${i > 0 ? html`<br />` : nothing}${renderInlineTokens(line)}`)}
        </p>`
      );
    }
  };

  while ((match = fenceRe.exec(content)) !== null) {
    if (match.index > lastIdx) pushText(content.slice(lastIdx, match.index));
    const lang = match[1] || 'code';
    const code = match[2].replace(/\n$/, '');
    blocks.push(
      html`
        <div class="mi-code-wrap">
          <div class="mi-code-head"><span>${lang}</span></div>
          <pre class="mi-code-pre"><code>${code}</code></pre>
        </div>
      `
    );
    lastIdx = match.index + match[0].length;
  }

  if (lastIdx < content.length) pushText(content.slice(lastIdx));
  return blocks;
}

/**
 * Mimas UI Conversation Feed (`<mi-conversation>`)
 *
 * XSS-safe streaming AI chat stream with zero `innerHTML`, safe tokenized markdown/code rendering,
 * inline tool-call status pills, message copy/feedback actions, smart stick-to-bottom auto-scroll,
 * and a floating `"Jump to latest"` pill when scrolled up.
 */
export class MiConversationElement extends LitElement {
  static override styles = css`
    :host {
      display: block;
      min-width: 0;
      max-width: 100%;
      font-family: var(--mi-font-family, 'Inter', system-ui, sans-serif);
      color: var(--mi-text, #0F172A);
    }

    .mi-conv-shell {
      position: relative;
      display: flex;
      flex-direction: column;
      border-radius: var(--mi-radius-xl, 16px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      overflow: hidden;
    }

    .mi-feed {
      overflow-y: auto;
      overscroll-behavior: contain;
      -webkit-overflow-scrolling: touch;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 14px;
      box-sizing: border-box;
    }

    .mi-empty {
      padding: 32px 16px;
      text-align: center;
      font-size: 0.88rem;
      color: var(--mi-text-muted, #475569);
    }

    .mi-msg {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      max-width: 100%;
    }

    .mi-msg--user {
      flex-direction: row-reverse;
    }

    .mi-msg--system {
      justify-content: center;
    }

    .mi-avatar {
      width: 30px;
      height: 30px;
      border-radius: 999px;
      background: var(--mi-primary-soft, #EDE9FE);
      color: var(--mi-primary-text, #6D28D9);
      font-size: 0.72rem;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      flex-shrink: 0;
    }

    .mi-avatar--user {
      background: var(--mi-surface-alt, #E2E8F0);
      color: var(--mi-text, #0F172A);
    }

    .mi-avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .mi-bubble-col {
      display: flex;
      flex-direction: column;
      gap: 5px;
      max-width: min(78%, 600px);
      min-width: 0;
    }

    @media (max-width: 640px) {
      .mi-bubble-col {
        max-width: 88%;
      }
    }

    .mi-msg--user .mi-bubble-col {
      align-items: flex-end;
    }

    .mi-meta {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 0.72rem;
      color: var(--mi-text-muted, #475569);
    }

    .mi-author {
      font-weight: 600;
      color: var(--mi-text-secondary, #334155);
    }

    .mi-bubble {
      padding: 10px 14px;
      border-radius: 14px;
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-surface, #F8FAFC);
      color: var(--mi-text, #0F172A);
      font-size: 0.88rem;
      line-height: 1.55;
      word-break: break-word;
      max-width: 100%;
      min-width: 0;
      box-sizing: border-box;
    }

    .mi-msg--user .mi-bubble {
      background: var(--mi-primary, #7C3AED);
      border-color: var(--mi-primary, #7C3AED);
      color: var(--mi-primary-fg, #FFFFFF);
    }

    .mi-system-pill {
      font-size: 0.76rem;
      color: var(--mi-text-muted, #475569);
      padding: 4px 12px;
      border-radius: 999px;
      background: var(--mi-surface-alt, #F1F5F9);
      border: 1px solid var(--mi-border, #E2E8F0);
    }

    .mi-msg-p {
      margin: 0 0 8px;
    }

    .mi-msg-p:last-child {
      margin-bottom: 0;
    }

    .mi-inline-code {
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.8em;
      padding: 1px 5px;
      border-radius: 5px;
      background: color-mix(in srgb, var(--mi-text, #0F172A) 10%, transparent);
    }

    .mi-msg--user .mi-inline-code {
      background: rgba(255, 255, 255, 0.2);
    }

    .mi-msg-link {
      color: var(--mi-primary-text, #6D28D9);
      text-decoration: underline;
    }

    .mi-msg--user .mi-msg-link {
      color: var(--mi-primary-fg, #FFFFFF);
    }

    .mi-code-wrap {
      margin: 8px 0;
      max-width: 100%;
      min-width: 0;
      border-radius: var(--mi-radius-md, 8px);
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      overflow: hidden;
    }

    .mi-code-head {
      padding: 4px 10px;
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.7rem;
      font-weight: 600;
      color: var(--mi-text-muted, #475569);
      background: var(--mi-surface-alt, #F1F5F9);
      border-bottom: 1px solid var(--mi-border, #E2E8F0);
    }

    .mi-code-pre {
      margin: 0;
      padding: 10px 12px;
      overflow-x: auto;
      font-family: var(--mi-font-mono, 'JetBrains Mono', monospace);
      font-size: 0.78rem;
      line-height: 1.45;
      color: var(--mi-text, #0F172A);
    }

    .mi-tools {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-bottom: 6px;
    }

    .mi-tool-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 3px 9px;
      border-radius: 999px;
      font-size: 0.72rem;
      font-weight: 600;
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text-secondary, #334155);
    }

    .mi-tool-dot {
      width: 7px;
      height: 7px;
      border-radius: 999px;
    }

    .mi-tool-dot--running {
      background: var(--mi-primary, #7C3AED);
      animation: mi-conv-pulse 1.1s ease-in-out infinite;
    }

    .mi-tool-dot--done { background: var(--mi-success, #16A34A); }
    .mi-tool-dot--error { background: var(--mi-danger, #DC2626); }

    .mi-cursor {
      display: inline-block;
      width: 7px;
      height: 14px;
      margin-left: 3px;
      vertical-align: -2px;
      border-radius: 2px;
      background: var(--mi-primary, #7C3AED);
      animation: mi-conv-pulse 0.8s ease-in-out infinite;
    }

    @keyframes mi-conv-pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.3; }
    }

    @media (prefers-reduced-motion: reduce) {
      .mi-tool-dot--running,
      .mi-cursor { animation: none; }
      .mi-feed { scroll-behavior: auto; }
    }

    .mi-msg-actions {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    .mi-act-btn {
      padding: 3px 8px;
      border-radius: 6px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--mi-text-muted, #475569);
      font-family: inherit;
      font-size: 0.72rem;
      font-weight: 500;
      cursor: pointer;
    }

    .mi-act-btn:hover {
      background: var(--mi-surface-alt, #F1F5F9);
      border-color: var(--mi-border, #E2E8F0);
      color: var(--mi-text, #0F172A);
    }

    .mi-act-btn:focus-visible,
    .mi-jump-btn:focus-visible {
      outline: 2px solid var(--mi-focus-ring, #A78BFA);
      outline-offset: 2px;
    }

    .mi-jump-btn {
      position: absolute;
      bottom: 14px;
      left: 50%;
      transform: translateX(-50%);
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 14px;
      border-radius: 999px;
      border: 1px solid var(--mi-border, #E2E8F0);
      background: var(--mi-background, #FFFFFF);
      color: var(--mi-text, #0F172A);
      font-family: inherit;
      font-size: 0.78rem;
      font-weight: 600;
      box-shadow: var(--mi-shadow-md, 0 8px 20px rgba(15, 23, 42, 0.16));
      cursor: pointer;
    }

    @media (pointer: coarse) {
      .mi-act-btn,
      .mi-jump-btn {
        min-height: 44px;
      }
    }
  `;

  @property({ attribute: false }) messages: MiConversationMessage[] = [];
  @property({ type: String, attribute: 'max-height' }) maxHeight = '420px';
  @property({ type: String, attribute: 'empty-text' }) emptyText = 'Start a conversation below.';
  @property({ attribute: 'show-actions', converter: defaultTrueBooleanConverter }) showActions = true;
  @property({ attribute: 'auto-scroll', converter: defaultTrueBooleanConverter }) autoScroll = true;

  @state() private stickToBottom = true;
  @state() private copiedId = '';

  private copyTimer: number | null = null;

  override disconnectedCallback(): void {
    if (this.copyTimer !== null) {
      window.clearTimeout(this.copyTimer);
      this.copyTimer = null;
    }
    super.disconnectedCallback();
  }

  override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('messages') && this.autoScroll && this.stickToBottom) {
      this.scrollToBottom();
    }
  }

  public scrollToBottom(smooth = false): void {
    const feed = this.shadowRoot?.querySelector<HTMLElement>('.mi-feed');
    if (feed) {
      if (smooth && typeof feed.scrollTo === 'function') {
        feed.scrollTo({ top: feed.scrollHeight, behavior: 'smooth' });
      } else {
        feed.scrollTop = feed.scrollHeight;
      }
      this.stickToBottom = true;
    }
  }

  private handleScroll = (event: Event): void => {
    const el = event.currentTarget as HTMLElement;
    const distance = el.scrollHeight - el.scrollTop - el.clientHeight;
    this.stickToBottom = distance < 64;
  };

  private handleCopy(msg: MiConversationMessage): void {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(msg.content).catch(() => {});
    }
    this.copiedId = msg.id;
    if (this.copyTimer !== null) window.clearTimeout(this.copyTimer);
    this.copyTimer = window.setTimeout(() => {
      this.copiedId = '';
      this.copyTimer = null;
    }, 1500);
    this.emitAction('copy', msg);
  }

  private emitAction(action: MiConversationActionDetail['action'], message: MiConversationMessage): void {
    this.dispatchEvent(
      new CustomEvent<MiConversationActionDetail>('mi-message-action', {
        bubbles: true,
        composed: true,
        detail: { action, message },
      })
    );
  }

  override render() {
    const list = Array.isArray(this.messages) ? this.messages : [];

    return html`
      <div part="base" class="mi-conv-shell">
        <div
          class="mi-feed"
          role="log"
          aria-live="polite"
          aria-label="Conversation messages"
          style=${this.maxHeight ? `max-height: ${this.maxHeight};` : ''}
          @scroll=${this.handleScroll}
        >
          ${list.length === 0
            ? html`<div class="mi-empty">${this.emptyText}</div>`
            : list.map((msg) => {
                if (msg.role === 'system') {
                  return html`
                    <div class="mi-msg mi-msg--system">
                      <span class="mi-system-pill">${msg.content}</span>
                    </div>
                  `;
                }

                const author = msg.author ?? (msg.role === 'user' ? 'You' : 'Mimas AI');
                const safeAvatar = msg.avatarSrc ? sanitizeUrl(msg.avatarSrc) : '';

                return html`
                  <article class=${`mi-msg mi-msg--${msg.role}`}>
                    <span class=${`mi-avatar ${msg.role === 'user' ? 'mi-avatar--user' : ''}`} aria-hidden="true">
                      ${safeAvatar ? html`<img src=${safeAvatar} alt="" />` : initialsOf(author)}
                    </span>

                    <div class="mi-bubble-col">
                      <div class="mi-meta">
                        <span class="mi-author">${author}</span>
                        ${msg.timestamp ? html`<span>${msg.timestamp}</span>` : nothing}
                      </div>

                      <div class="mi-bubble">
                        ${msg.toolCalls && msg.toolCalls.length > 0
                          ? html`
                              <div class="mi-tools">
                                ${msg.toolCalls.map(
                                  (tc) => html`
                                    <span class="mi-tool-pill" title=${tc.summary ?? tc.name}>
                                      <span class=${`mi-tool-dot mi-tool-dot--${tc.status}`} aria-hidden="true"></span>
                                      <span>${tc.name}</span>
                                    </span>
                                  `
                                )}
                              </div>
                            `
                          : nothing}
                        ${renderSafeContent(msg.content)}
                        ${msg.streaming ? html`<span class="mi-cursor" role="status" aria-label="Streaming response"></span>` : nothing}
                      </div>

                      ${this.showActions && msg.role === 'assistant' && !msg.streaming
                        ? html`
                            <div class="mi-msg-actions">
                              <button type="button" class="mi-act-btn" @click=${() => this.handleCopy(msg)}>
                                ${this.copiedId === msg.id ? 'Copied' : 'Copy'}
                              </button>
                              <button type="button" class="mi-act-btn" @click=${() => this.emitAction('retry', msg)}>
                                Retry
                              </button>
                              <button type="button" class="mi-act-btn" aria-label="Helpful response" @click=${() => this.emitAction('like', msg)}>
                                Helpful
                              </button>
                            </div>
                          `
                        : nothing}
                    </div>
                  </article>
                `;
              })}
        </div>

        ${!this.stickToBottom && list.length > 0
          ? html`
              <button type="button" class="mi-jump-btn" @click=${() => this.scrollToBottom(true)}>
                ↓ Jump to latest
              </button>
            `
          : nothing}
      </div>
    `;
  }
}

export function defineMiConversation(tagName = 'mi-conversation'): void {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, MiConversationElement);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'mi-conversation': MiConversationElement;
  }
}
