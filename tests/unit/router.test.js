import test from 'node:test';
import assert from 'node:assert/strict';
import {
  initRouter,
  isInPageAnchorHash,
  isRouteHash,
  parseRoute,
  replaceRoute,
} from '../../src/state/router.js';

function createMockWindow({ pathname = '/index.html', search = '', hash = '' } = {}) {
  const listeners = new Map();
  const replaceCalls = [];
  const pushCalls = [];
  const location = {
    protocol: 'http:',
    pathname,
    search,
    hash,
  };
  const win = {
    location,
    history: {
      replaceState(_state, _title, url) {
        replaceCalls.push(url);
        const parsed = new URL(url, 'http://localhost');
        location.pathname = parsed.pathname;
        location.search = parsed.search;
        location.hash = parsed.hash;
      },
      pushState(_state, _title, url) {
        pushCalls.push(url);
        const parsed = new URL(url, 'http://localhost');
        location.pathname = parsed.pathname;
        location.search = parsed.search;
        location.hash = parsed.hash;
      },
    },
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, new Set());
      listeners.get(type).add(fn);
    },
    removeEventListener(type, fn) {
      listeners.get(type)?.delete(fn);
    },
    dispatch(type, event = {}) {
      for (const fn of listeners.get(type) || []) {
        fn({ type, ...event });
      }
    },
    replaceCalls,
    pushCalls,
  };
  return win;
}

test('parseRoute parses query-parameter project, post, track, and studio routes', () => {
  assert.deepEqual(parseRoute({ search: '?project=ayur-ganit', hash: '' }), {
    type: 'project',
    slug: 'ayur-ganit',
    track: 'all',
    studio: false,
  });

  assert.deepEqual(parseRoute({ search: '?post=detecting-silent-model-decay-ks-psi', hash: '' }), {
    type: 'post',
    slug: 'detecting-silent-model-decay-ks-psi',
    track: 'all',
    studio: false,
  });

  assert.deepEqual(parseRoute({ search: '?track=ml-ai', hash: '' }), {
    type: 'track',
    slug: '',
    track: 'ml-ai',
    studio: false,
  });

  assert.deepEqual(parseRoute({ search: '?studio=1', hash: '' }), {
    type: 'home',
    slug: '',
    track: 'all',
    studio: true,
  });
});

test('parseRoute supports hash fallback routes (#project/, #post/, #track/, #studio)', () => {
  assert.deepEqual(parseRoute({ search: '', hash: '#project/shastrarth' }), {
    type: 'project',
    slug: 'shastrarth',
    track: 'all',
    studio: false,
  });

  assert.deepEqual(parseRoute({ search: '', hash: '#post/multi-tenant-rls-fastapi-postgresql' }), {
    type: 'post',
    slug: 'multi-tenant-rls-fastapi-postgresql',
    track: 'all',
    studio: false,
  });

  assert.deepEqual(parseRoute({ search: '', hash: '#track/mlops-data' }), {
    type: 'track',
    slug: '',
    track: 'mlops-data',
    studio: false,
  });

  assert.deepEqual(parseRoute({ search: '', hash: '#studio' }), {
    type: 'home',
    slug: '',
    track: 'all',
    studio: true,
  });
});

test('parseRoute ignores invalid tracks and defaults cleanly to home', () => {
  assert.deepEqual(parseRoute({ search: '?track=unknown-track', hash: '' }), {
    type: 'home',
    slug: '',
    track: 'all',
    studio: false,
  });
});

test('isRouteHash and isInPageAnchorHash distinguish route hashes from section anchors', () => {
  assert.equal(isRouteHash('#project/ayur-ganit'), true);
  assert.equal(isRouteHash('#post/multi-tenant-rls-fastapi-postgresql'), true);
  assert.equal(isRouteHash('#track/full-stack'), true);
  assert.equal(isRouteHash('#studio'), true);
  assert.equal(isRouteHash('#main-content'), false);
  assert.equal(isRouteHash(''), false);

  assert.equal(isInPageAnchorHash('#main-content'), true);
  assert.equal(isInPageAnchorHash('#chronicles'), true);
  assert.equal(isInPageAnchorHash('#contact'), true);
  assert.equal(isInPageAnchorHash('#project/ayur-ganit'), false);
  assert.equal(isInPageAnchorHash(''), false);
});

test('initRouter ignores in-page anchor hashchange and fragment popstate events', () => {
  const win = createMockWindow({ pathname: '/index.html', search: '', hash: '' });
  const received = [];
  const cleanup = initRouter((route) => received.push(route), win);

  // Simulate clicking <a href="#main-content"> from home
  win.location.hash = '#main-content';
  win.dispatch('hashchange', {
    oldURL: 'http://localhost/index.html',
    newURL: 'http://localhost/index.html#main-content',
  });
  win.dispatch('popstate');
  assert.equal(received.length, 0);

  // Also ignore in-page section jump while a track filter query is active
  win.location.search = '?track=full-stack';
  win.location.hash = '';
  cleanup();

  const cleanup2 = initRouter((route) => received.push(route), win);
  win.location.hash = '#chronicles';
  win.dispatch('hashchange', {
    oldURL: 'http://localhost/index.html?track=full-stack',
    newURL: 'http://localhost/index.html?track=full-stack#chronicles',
  });
  assert.equal(received.length, 0);

  // Navigating to a real route hash DOES notify
  win.location.search = '';
  win.location.hash = '#project/ayur-ganit';
  win.dispatch('hashchange', {
    oldURL: 'http://localhost/index.html?track=full-stack#chronicles',
    newURL: 'http://localhost/index.html#project/ayur-ganit',
  });
  assert.equal(received.length, 1);
  assert.equal(received[0].type, 'project');
  assert.equal(received[0].slug, 'ayur-ganit');

  // Backing out from a route hash (#project/...) back to home / #main-content DOES notify
  win.location.hash = '#main-content';
  win.dispatch('hashchange', {
    oldURL: 'http://localhost/index.html#project/ayur-ganit',
    newURL: 'http://localhost/index.html#main-content',
  });
  assert.equal(received.length, 2);
  assert.equal(received[1].type, 'home');

  // Backing out via popstate on search change (?project=... -> ?track=full-stack) DOES notify
  win.location.search = '?track=full-stack';
  win.location.hash = '';
  win.dispatch('popstate');
  assert.equal(received.length, 3);
  assert.equal(received[2].type, 'track');
  assert.equal(received[2].track, 'full-stack');

  // Backing out via popstate from ?track=full-stack to /index.html notifies with home/all (BUG-T5-07)
  win.location.search = '';
  win.location.hash = '';
  win.dispatch('popstate');
  assert.equal(received.length, 4);
  assert.equal(received[3].type, 'home');
  assert.equal(received[3].track, 'all');

  cleanup2();
});

test('replaceRoute preserves active track filter or clears to base pathname', () => {
  const prevWindow = globalThis.window;
  const win = createMockWindow({ pathname: '/index.html', search: '?project=ayur-ganit', hash: '' });
  globalThis.window = win;
  try {
    replaceRoute({ track: 'full-stack' });
    assert.deepEqual(win.replaceCalls, ['/index.html?track=full-stack']);
    assert.equal(win.location.search, '?track=full-stack');

    replaceRoute({ track: 'all' });
    assert.deepEqual(win.replaceCalls, ['/index.html?track=full-stack', '/index.html']);
    assert.equal(win.location.search, '');
  } finally {
    globalThis.window = prevWindow;
  }
});
