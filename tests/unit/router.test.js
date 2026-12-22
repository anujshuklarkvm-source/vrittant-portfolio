import test from 'node:test';
import assert from 'node:assert/strict';
import { parseRoute } from '../../src/state/router.js';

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
