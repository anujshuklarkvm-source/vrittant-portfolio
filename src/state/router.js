import { slugify, trimNonEmpty } from '../utils/sanitize.js';

export const DEFAULT_TITLE = 'Vrittant (वृत्तान्त) — Anuj Shukla | Full-Stack & ML Engineer';

const VALID_TRACKS = new Set(['all', 'full-stack', 'ml-ai', 'mlops-data', 'backend', 'blog']);

/**
 * Parses query params (?project=, ?post=, ?track=, ?studio=1) and hash routes (#project/, #post/).
 * @param {{ search?: string, hash?: string }} [locationLike]
 * @returns {{ type: 'project' | 'post' | 'track' | 'home', slug: string, track: string, studio: boolean }}
 */
export function parseRoute(locationLike = globalThis.window?.location) {
  const loc = locationLike || { search: '', hash: '' };
  const params = new URLSearchParams(loc.search || '');
  const hash = String(loc.hash || '').replace(/^#/, '');

  const studioParam = trimNonEmpty(params.get('studio') || params.get('admin') || '').toLowerCase();
  const studio = studioParam === '1' || studioParam === 'true' || hash === 'studio';

  const queryProject = slugify(params.get('project') || '');
  if (queryProject) {
    return { type: 'project', slug: queryProject, track: 'all', studio };
  }

  const queryPost = slugify(params.get('post') || '');
  if (queryPost) {
    return { type: 'post', slug: queryPost, track: 'all', studio };
  }

  const queryTrack = trimNonEmpty(params.get('track') || '').toLowerCase();
  if (queryTrack && VALID_TRACKS.has(queryTrack)) {
    return { type: 'track', slug: '', track: queryTrack, studio };
  }

  if (hash.startsWith('project/')) {
    const hashProject = slugify(hash.slice('project/'.length));
    if (hashProject) {
      return { type: 'project', slug: hashProject, track: 'all', studio };
    }
  }

  if (hash.startsWith('post/')) {
    const hashPost = slugify(hash.slice('post/'.length));
    if (hashPost) {
      return { type: 'post', slug: hashPost, track: 'all', studio };
    }
  }

  if (hash.startsWith('track/')) {
    const hashTrack = trimNonEmpty(hash.slice('track/'.length)).toLowerCase();
    if (VALID_TRACKS.has(hashTrack)) {
      return { type: 'track', slug: '', track: hashTrack, studio };
    }
  }

  return { type: 'home', slug: '', track: 'all', studio };
}

function updateBrowserUrl(queryString, hashFallback, { replace = false } = {}) {
  if (typeof globalThis.window === 'undefined' || !globalThis.window.location) return;

  const { pathname, protocol } = globalThis.window.location;
  const targetUrl = queryString ? `${pathname || '/'}?${queryString}` : pathname || '/';

  try {
    if (protocol !== 'file:' && globalThis.window.history) {
      const fn = replace ? 'replaceState' : 'pushState';
      globalThis.window.history[fn]({ url: targetUrl }, '', targetUrl);
      return;
    }
  } catch {
    // Fall back to hash routing in restricted contexts
  }

  globalThis.window.location.hash = hashFallback;
}

export function navigateToProject(slug, options = {}) {
  const clean = slugify(slug);
  if (!clean) return;
  updateBrowserUrl(`project=${encodeURIComponent(clean)}`, `project/${clean}`, options);
}

export function navigateToPost(slug, options = {}) {
  const clean = slugify(slug);
  if (!clean) return;
  updateBrowserUrl(`post=${encodeURIComponent(clean)}`, `post/${clean}`, options);
}

export function navigateToTrack(track, options = {}) {
  const clean = trimNonEmpty(track).toLowerCase();
  if (!clean || clean === 'all' || !VALID_TRACKS.has(clean)) {
    clearRoute(options);
    return;
  }
  updateBrowserUrl(`track=${encodeURIComponent(clean)}`, `track/${clean}`, options);
}

export function clearRoute(options = {}) {
  updateBrowserUrl('', '', options);
}

export function updateDocumentTitle(item, kind = 'home') {
  if (typeof globalThis.document === 'undefined') return;
  if (item && item.title) {
    const suffix = kind === 'post' ? 'Chronicle' : 'Case Study';
    globalThis.document.title = `${item.title} — ${suffix} | Vrittant (Anuj Shukla)`;
    return;
  }
  globalThis.document.title = DEFAULT_TITLE;
}

export function initRouter(onRouteChange) {
  if (typeof globalThis.window === 'undefined' || typeof onRouteChange !== 'function') {
    return () => {};
  }

  const handler = () => {
    onRouteChange(parseRoute(globalThis.window.location));
  };

  globalThis.window.addEventListener('popstate', handler);
  globalThis.window.addEventListener('hashchange', handler);

  return () => {
    globalThis.window.removeEventListener('popstate', handler);
    globalThis.window.removeEventListener('hashchange', handler);
  };
}
