import { sanitizeUrl, trimNonEmpty } from './sanitize.js';

/**
 * Builds a canonical shareable URL for a project case study, article, or root portfolio.
 * Works cleanly across https://, http://, and file:// origins.
 *
 * @param {{ type?: 'project' | 'post' | 'track', slug?: string, baseUrl?: string }} [options]
 * @returns {string}
 */
export function buildShareUrl(options = {}) {
  const { type = 'project', slug = '', baseUrl } = options;
  let base = baseUrl;

  if (!base && typeof globalThis.window !== 'undefined' && globalThis.window.location) {
    const loc = globalThis.window.location;
    if (loc.origin && loc.origin !== 'null') {
      base = `${loc.origin}${loc.pathname || '/'}`;
    } else if (loc.href) {
      base = loc.href.split('?')[0].split('#')[0];
    }
  }

  if (!base) {
    base = 'https://vrittant.portfolio/';
  }

  const cleanBase = base.split('?')[0].split('#')[0];
  const cleanSlug = trimNonEmpty(slug);
  if (!cleanSlug) return cleanBase;

  const paramName = type === 'post' ? 'post' : type === 'track' ? 'track' : 'project';
  return `${cleanBase}?${paramName}=${encodeURIComponent(cleanSlug)}`;
}

/**
 * Copies text to clipboard using Clipboard API with textarea fallback.
 * @param {string} text
 * @returns {Promise<boolean>}
 */
export async function copyTextToClipboard(text) {
  const value = String(text ?? '');
  if (!value) return false;

  if (typeof globalThis.navigator !== 'undefined' && globalThis.navigator.clipboard?.writeText) {
    try {
      await globalThis.navigator.clipboard.writeText(value);
      return true;
    } catch {
      // Fall through to DOM fallback
    }
  }

  if (typeof globalThis.document === 'undefined' || !globalThis.document.body) {
    return false;
  }

  const textarea = globalThis.document.createElement('textarea');
  textarea.value = value;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  textarea.style.pointerEvents = 'none';
  globalThis.document.body.appendChild(textarea);
  textarea.select();

  let copied = false;
  try {
    copied = globalThis.document.execCommand('copy');
  } catch {
    copied = false;
  } finally {
    textarea.remove();
  }
  return copied;
}

/**
 * Triggers native Web Share API when supported.
 * @param {{ title: string, text?: string, url: string }} payload
 * @returns {Promise<{ ok: boolean, cancelled?: boolean, unsupported?: boolean }>}
 */
export async function nativeShare(payload) {
  if (typeof globalThis.navigator === 'undefined' || typeof globalThis.navigator.share !== 'function') {
    return { ok: false, unsupported: true };
  }

  try {
    await globalThis.navigator.share({
      title: payload.title || 'Vrittant Engineering Case Study',
      text: payload.text || '',
      url: payload.url,
    });
    return { ok: true };
  } catch (err) {
    if (err && err.name === 'AbortError') {
      return { ok: false, cancelled: true };
    }
    return { ok: false };
  }
}

/**
 * Builds social sharing intent URLs for LinkedIn, X, WhatsApp, and Email.
 * @param {{ title: string, summary?: string, url: string }} options
 * @returns {{ linkedin: string, x: string, whatsapp: string, email: string }}
 */
function resolveSafeShareUrl(url) {
  const sanitized = sanitizeUrl(url, { allowRelative: false });
  if (sanitized) return sanitized;
  const trimmed = trimNonEmpty(url);
  if (trimmed && !/[\u0000-\u001F\u007F]/.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'file:') {
        return parsed.href;
      }
    } catch {
      // Fall through to canonical default
    }
  }
  return 'https://vrittant.portfolio/';
}

export function buildSocialShareUrls({ title, summary = '', url }) {
  const safeUrl = resolveSafeShareUrl(url);
  const headline = trimNonEmpty(title) || 'Vrittant Engineering Case Study';
  const snippet = trimNonEmpty(summary);
  const shareText = snippet ? `${headline} — ${snippet}` : headline;

  return {
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(safeUrl)}`,
    x: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(safeUrl)}`,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(`${shareText}\n${safeUrl}`)}`,
    email: `mailto:?subject=${encodeURIComponent(headline)}&body=${encodeURIComponent(`${shareText}\n\nRead case study: ${safeUrl}`)}`,
  };
}

/**
 * Exports a project case study into a clean Markdown brief.
 * @param {object} project
 * @param {string} [shareUrl]
 * @returns {string}
 */
export function projectToMarkdown(project, shareUrl = '') {
  if (!project || typeof project !== 'object') return '';

  const lines = [
    `# ${project.title || 'Engineering Case Study'}`,
    '',
    `- **Track**: ${project.track || 'engineering'}`,
    `- **Tech Stack**: ${(project.techStack || []).join(', ') || 'N/A'}`,
  ];

  if (project.readingTime) lines.push(`- **Reading Time**: ${project.readingTime}`);
  if (shareUrl) lines.push(`- **Case Study Link**: ${shareUrl}`);
  if (project.githubUrl) lines.push(`- **Repository**: ${project.githubUrl}`);
  if (project.liveUrl) lines.push(`- **Live Demo**: ${project.liveUrl}`);

  lines.push('', '## Summary', project.summary || '');

  const cs = project.caseStudy || {};
  if (cs.problem) lines.push('', '## Problem Statement', cs.problem);
  if (cs.approach) lines.push('', '## Architecture & Approach', cs.approach);

  if (Array.isArray(cs.decisions) && cs.decisions.length > 0) {
    lines.push('', '## Key Engineering Decisions');
    for (const item of cs.decisions) {
      lines.push(`- **${item.decision}**: Chose *${item.chosen}* (over ${item.rejected})`);
    }
  }

  if (cs.challenges) lines.push('', '## Challenges & Trade-offs', cs.challenges);
  if (cs.outcomes) lines.push('', '## Verified Outcomes', cs.outcomes);
  if (cs.limitations) lines.push('', '## Limitations & Scope Notes', cs.limitations);

  return lines.join('\n').trim() + '\n';
}
