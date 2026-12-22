/**
 * Security, sanitization, string normalization, and cryptographic helpers.
 * Zero external dependencies. Safe in both browser and Node.js ESM.
 */

const HTML_ESCAPE_MAP = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
  '`': '&#96;',
};

const SAFE_DATA_IMAGE_REGEX = /^data:image\/(?:png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/i;
const SAFE_MAILTO_REGEX = /^mailto:[^\s@<>?#]+@[^\s@<>?#]+\.[^\s@<>?#]+(?:\?[^\r\n]*)?$/i;

/**
 * Escapes HTML metacharacters to prevent DOM/attribute XSS.
 * @param {unknown} value
 * @returns {string}
 */
export function escapeHtml(value) {
  if (value === null || value === undefined) return '';
  return String(value).replace(/[&<>"'`]/g, (ch) => HTML_ESCAPE_MAP[ch]);
}

/**
 * Trims a string and returns '' if empty or whitespace-only.
 * @param {unknown} value
 * @returns {string}
 */
export function trimNonEmpty(value) {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : '';
}

/**
 * Produces a URL-safe kebab-case slug.
 * @param {unknown} value
 * @returns {string}
 */
export function slugify(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Validates and sanitizes URLs against strict scheme allowlists.
 * Rejects javascript:, vbscript:, data:text/html, data:image/svg+xml,
 * control characters, and malformed URLs.
 *
 * @param {unknown} rawUrl
 * @param {{ allowMailto?: boolean, allowDataImage?: boolean, allowRelative?: boolean }} [options]
 * @returns {string}
 */
export function sanitizeUrl(rawUrl, options = {}) {
  const { allowMailto = false, allowDataImage = false, allowRelative = false } = options;
  if (typeof rawUrl !== 'string') return '';

  // Reject any ASCII control characters (prevents obfuscated "java\nscript:" tricks)
  if (/[\u0000-\u001F\u007F]/.test(rawUrl)) return '';

  const trimmed = rawUrl.trim();
  if (!trimmed) return '';

  const lower = trimmed.toLowerCase();

  // Explicit dangerous scheme rejection
  if (
    lower.startsWith('javascript:') ||
    lower.startsWith('vbscript:') ||
    lower.startsWith('data:text/') ||
    lower.startsWith('data:application/') ||
    lower.startsWith('data:image/svg+xml')
  ) {
    return '';
  }

  // Safe raster data:image URIs (only when explicitly allowed)
  if (lower.startsWith('data:')) {
    if (!allowDataImage) return '';
    return SAFE_DATA_IMAGE_REGEX.test(trimmed) ? trimmed : '';
  }

  // Mailto links (only when explicitly allowed)
  if (lower.startsWith('mailto:')) {
    if (!allowMailto) return '';
    return SAFE_MAILTO_REGEX.test(trimmed) ? trimmed : '';
  }

  // Optional safe relative URLs (disallowing protocol-relative "//")
  if (
    allowRelative &&
    (trimmed.startsWith('./') ||
      trimmed.startsWith('../') ||
      (trimmed.startsWith('/') && !trimmed.startsWith('//')) ||
      trimmed.startsWith('?') ||
      trimmed.startsWith('#'))
  ) {
    return trimmed;
  }

  // Standard http / https URL validation
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.href;
    }
    return '';
  } catch {
    return '';
  }
}

/**
 * Pure-JS SHA-256 fallback for insecure browser contexts where crypto.subtle is unavailable.
 * @param {string} message
 * @returns {string}
 */
function sha256FallbackHex(message) {
  const bytes = new TextEncoder().encode(message);
  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ];
  const H = [
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ];

  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  const w = new Uint32Array(64);
  const rotr = (n, x) => (x >>> n) | (x << (32 - n));

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i += 1) {
      w[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i += 1) {
      const s0 = rotr(7, w[i - 15]) ^ rotr(18, w[i - 15]) ^ (w[i - 15] >>> 3);
      const s1 = rotr(17, w[i - 2]) ^ rotr(19, w[i - 2]) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }

    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i += 1) {
      const S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
      const S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    H[0] = (H[0] + a) >>> 0;
    H[1] = (H[1] + b) >>> 0;
    H[2] = (H[2] + c) >>> 0;
    H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0;
    H[5] = (H[5] + f) >>> 0;
    H[6] = (H[6] + g) >>> 0;
    H[7] = (H[7] + h) >>> 0;
  }

  return H.map((val) => val.toString(16).padStart(8, '0')).join('');
}

/**
 * Computes lowercase hexadecimal SHA-256 digest of input text.
 * Uses Web Crypto `crypto.subtle.digest` with a pure-JS fallback.
 * @param {string} input
 * @returns {Promise<string>}
 */
export async function sha256Hex(input) {
  const normalized = String(input ?? '');
  if (globalThis.crypto && globalThis.crypto.subtle && typeof globalThis.crypto.subtle.digest === 'function') {
    const encoded = new TextEncoder().encode(normalized);
    const buffer = await globalThis.crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(buffer))
      .map((byte) => byte.toString(16).padStart(2, '0'))
      .join('');
  }
  return sha256FallbackHex(normalized);
}
