import { slugify, trimNonEmpty } from '../utils/sanitize.js';

export const DEFAULT_TITLE = 'Vrittant (वृत्तान्त) — Anuj Shukla | Full-Stack & ML Engineer';

const VALID_TRACKS = new Set(['all', 'full-stack', 'ml-ai', 'mlops-data', 'backend', 'blog']);

let lastLocationSnapshot = null;

function snapshotLocation(loc) {
  return {
    pathname: String(loc?.pathname || '/'),
    search: String(loc?.search || ''),
    hash: String(loc?.hash || ''),
  };
}

function parseSnapshotFromUrl(rawUrl) {
  if (!rawUrl) return null;
  try {
    const parsed = new URL(rawUrl, 'http://localhost');
    return {
      pathname: parsed.pathname || '/',
      search: parsed.search || '',
      hash: parsed.hash || '',
    };
  } catch {
    return null;
  }
}

export function isRouteHash(hash) {
  const clean = String(hash || '').replace(/^#/, '');
  if (!clean) return false;
  if (clean === 'studio') return true;
  if (clean.startsWith('project/') && Boolean(slugify(clean.slice('project/'.length)))) return true;
  if (clean.startsWith('post/') && Boolean(slugify(clean.slice('post/'.length)))) return true;
  if (clean.startsWith('track/')) {
    const hashTrack = trimNonEmpty(clean.slice('track/'.length)).toLowerCase();
    return VALID_TRACKS.has(hashTrack);
  }
  return false;
}

export function isInPageAnchorHash(hash) {
  const clean = String(hash || '').replace(/^#/, '');
  return Boolean(clean) && !isRouteHash(clean);
}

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
      lastLocationSnapshot = snapshotLocation(globalThis.window.location);
      return;
    }
  } catch {
    // Fall back to hash routing in restricted contexts
  }

  globalThis.window.location.hash = hashFallback;
  lastLocationSnapshot = snapshotLocation(globalThis.window.location);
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

export function replaceRoute(route = {}) {
  const track = trimNonEmpty(route.track || '').toLowerCase();
  if (track && track !== 'all' && VALID_TRACKS.has(track)) {
    navigateToTrack(track, { replace: true });
    return;
  }
  clearRoute({ replace: true });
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

export function initRouter(onRouteChange, win = globalThis.window) {
  if (typeof win === 'undefined' || !win || typeof onRouteChange !== 'function') {
    return () => {};
  }

  lastLocationSnapshot = snapshotLocation(win.location);

  const handler = (event) => {
    const current = snapshotLocation(win.location);
    const prev =
      (event?.type === 'hashchange' ? parseSnapshotFromUrl(event.oldURL) : null) ||
      lastLocationSnapshot ||
      current;

    lastLocationSnapshot = current;

    const sameBase = prev.pathname === current.pathname && prev.search === current.search;
    if (sameBase && !isRouteHash(prev.hash)) {
      if (isInPageAnchorHash(current.hash)) {
        return;
      }
      if (event?.type === 'hashchange' && !isRouteHash(current.hash)) {
        return;
      }
    }

    onRouteChange(parseRoute(win.location));
  };

  win.addEventListener('popstate', handler);
  win.addEventListener('hashchange', handler);

  return () => {
    win.removeEventListener('popstate', handler);
    win.removeEventListener('hashchange', handler);
  };
}
