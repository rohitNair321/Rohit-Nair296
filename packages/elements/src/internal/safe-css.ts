/**
 * Strict CSS color & gradient sanitizers for untrusted component props.
 * Rejects `;`, `{`, `}`, `url(`, `expression(`, quotes, and backslashes to prevent
 * CSS rule injection or outbound tracking requests inside Shadow DOM inline styles.
 */

const UNSAFE_CSS_RE = /[;{}'"\\<>]|url\s*\(|expression\s*\(|@import/i;
const SAFE_COLOR_RE =
  /^(?:#[0-9a-fA-F]{3,8}|(?:rgba?|hsla?|oklch|oklab|color-mix)\([0-9a-zA-Z%.,/\s+-]+\)|var\(--[a-zA-Z0-9_-]+(?:\s*,\s*#[0-9a-fA-F]{3,8})?\)|[a-zA-Z]{3,20})$/;
const SAFE_GRADIENT_RE =
  /^(?:linear|radial)-gradient\([0-9a-zA-Z#%.,/\s+-]+\)$/;

export function sanitizeCssColor(raw: string | null | undefined, fallback: string): string {
  if (!raw || typeof raw !== 'string') return fallback;
  const trimmed = raw.trim();
  if (!trimmed || UNSAFE_CSS_RE.test(trimmed)) return fallback;
  return SAFE_COLOR_RE.test(trimmed) ? trimmed : fallback;
}

export function sanitizeCssBackground(raw: string | null | undefined, fallback = ''): string {
  if (!raw || typeof raw !== 'string') return fallback;
  const trimmed = raw.trim();
  if (!trimmed || UNSAFE_CSS_RE.test(trimmed)) return fallback;
  if (SAFE_COLOR_RE.test(trimmed) || SAFE_GRADIENT_RE.test(trimmed)) {
    return trimmed;
  }
  return fallback;
}
