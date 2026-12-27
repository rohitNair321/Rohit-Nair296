export interface SanitizeUrlOptions {
  /** Allow `data:image/*` URLs (useful for avatar/cover previews). Default: false. */
  allowDataImage?: boolean;
  /** Fallback returned when a URL is rejected. Default: ''. */
  fallback?: string;
}

const SAFE_PROTOCOLS = new Set(['http:', 'https:', 'mailto:', 'tel:']);
const SAFE_DATA_IMAGE_RE = /^data:image\/(?:png|jpeg|jpg|gif|webp|avif);base64,[a-z0-9+/=\s]+$/i;

/**
 * Sanitizes untrusted href/src strings to prevent `javascript:`, `vbscript:`,
 * and unsafe `data:` XSS payloads. Permits relative URLs (`/`, `./`, `../`, `#`).
 */
export function sanitizeUrl(raw: string | null | undefined, options: SanitizeUrlOptions = {}): string {
  const fallback = options.fallback ?? '';
  if (!raw) return fallback;

  // Strip ASCII control characters and leading/trailing whitespace used to bypass scheme checks
  const cleaned = raw.replace(/[\u0000-\u001F\u007F]/g, '').trim();
  if (!cleaned) return fallback;

  // Reject protocol-relative (`//evil.com`) and backslash-normalized (`/\evil.com`, `\\evil.com`) URLs
  if (cleaned.startsWith('//') || cleaned.startsWith('/\\') || cleaned.startsWith('\\')) {
    return fallback;
  }

  // Allow safe relative paths and same-page fragments
  if (
    cleaned.startsWith('#') ||
    cleaned.startsWith('/') ||
    cleaned.startsWith('./') ||
    cleaned.startsWith('../')
  ) {
    return cleaned;
  }

  if (options.allowDataImage && SAFE_DATA_IMAGE_RE.test(cleaned)) {
    return cleaned;
  }

  try {
    const parsed = new URL(cleaned, 'https://mimas.local');
    if (SAFE_PROTOCOLS.has(parsed.protocol)) {
      return cleaned;
    }
  } catch {
    return fallback;
  }

  return fallback;
}
