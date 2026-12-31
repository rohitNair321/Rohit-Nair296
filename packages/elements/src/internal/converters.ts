/**
 * Shared Lit attribute converters & CSS dimension validators for Mimas UI.
 */

/**
 * Attribute converter for boolean properties whose default value is `true`.
 *
 * Lit's built-in `Boolean` converter treats ANY present attribute (even `attr="false"`)
 * as `true`, making it impossible to disable default-`true` props from vanilla HTML.
 * With this converter:
 * - Attribute omitted (`null`) -> `true` (preserves default)
 * - `attr="false"` or `attr="0"` -> `false`
 * - `attr`, `attr=""`, `attr="true"` -> `true`
 */
export const defaultTrueBooleanConverter = {
  fromAttribute(value: string | null): boolean {
    if (value === null) return true;
    const normalized = value.trim().toLowerCase();
    return normalized !== 'false' && normalized !== '0';
  },
  toAttribute(value: boolean): string {
    return value ? '' : 'false';
  },
};

/**
 * SSR-safe attribute converter for boolean properties whose default value is `false`.
 *
 * Unlike Lit's built-in `Boolean` converter (which treats `attr="false"` from
 * Vue/Nuxt/VitePress SSR as `true`), this converter cleanly parses `"false"` and
 * `"0"` as `false` while omitting the reflected attribute when `false`.
 */
export const defaultFalseBooleanConverter = {
  fromAttribute(value: string | null): boolean {
    if (value === null) return false;
    const normalized = value.trim().toLowerCase();
    return normalized !== 'false' && normalized !== '0';
  },
  toAttribute(value: boolean): string | null {
    return value ? '' : null;
  },
};

const SAFE_CSS_DIMENSION_RE = /^(?:\d+(?:\.\d+)?(?:px|rem|em|%|vw|vh|dvw|dvh|ch)|auto)$/;

/**
 * Validates a CSS width/height token (`320px`, `24rem`, `auto`, etc.) to block
 * CSS injection before assigning to inline styles.
 */
export function sanitizeCssDimension(raw: string | undefined | null, fallback = ''): string {
  const trimmed = (raw ?? '').trim();
  if (!trimmed) return fallback;
  return SAFE_CSS_DIMENSION_RE.test(trimmed) ? trimmed : fallback;
}
