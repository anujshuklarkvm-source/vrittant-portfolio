import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STORAGE_KEYS,
  createStore,
  normalizeProject,
  safeJsonParse,
} from '../../src/state/store.js';

function createMockStorage(initial = {}, { throwOnSet = false } = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem: (k) => (data.has(k) ? data.get(k) : null),
    setItem: (k, v) => {
      if (throwOnSet) {
        const err = new Error('Quota exceeded');
        err.name = 'QuotaExceededError';
        throw err;
      }
      data.set(k, String(v));
    },
    removeItem: (k) => data.delete(k),
  };
}

test('safeJsonParse recovers gracefully from corrupted JSON', () => {
  assert.deepEqual(safeJsonParse('{broken_json', { ok: true }), { ok: true });
  assert.deepEqual(safeJsonParse('', []), []);
  assert.deepEqual(safeJsonParse('{"a":1}', {}), { a: 1 });
});

test('createStore recovers from corrupted localStorage and repairs missing nested fields', () => {
  const storage = createMockStorage({
    [STORAGE_KEYS.PROJECTS]: '{corrupted_json',
    [STORAGE_KEYS.PROFILE]: '{"name":"Anuj Shukla","github":"javascript:alert(1)","avatar":"x\\" onerror=\\"alert(1)"}',
    [STORAGE_KEYS.MESSAGES]: 'not_json',
  });

  const store = createStore(storage);
  const state = store.getState();

  assert.equal(state.projects.length, 11);
  assert.equal(state.articles.length, 5);
  assert.equal(state.profile.github, '');
  assert.equal(state.profile.avatar, '');
  assert.deepEqual(state.messages, []);
});

test('normalizeProject repairs missing nested caseStudy/architecture and strips unsafe URLs', () => {
  const repaired = normalizeProject({
    title: 'Sample System',
    githubUrl: 'javascript:alert(1)',
    liveUrl: 'https://example.com/demo',
  });
  assert.equal(repaired.slug, 'sample-system');
  assert.equal(repaired.githubUrl, '');
  assert.equal(repaired.liveUrl, 'https://example.com/demo');
  assert.deepEqual(repaired.techStack, []);
  assert.deepEqual(repaired.architecture.nodes, []);
  assert.equal(repaired.caseStudy.problem, '');
});

test('store filters by track, contentType, search query, and activeTag', () => {
  const store = createStore(createMockStorage());

  store.setTrack('backend');
  assert.equal(store.getFilteredProjects().length, 1);
  assert.equal(store.getFilteredProjects()[0].slug, 'chhal-bhedak');

  store.setTrack('blog');
  assert.equal(store.getFilteredProjects().length, 0);
  assert.equal(store.getFilteredArticles().length, 5);

  store.resetFilters();
  store.setSearchQuery('SHAP');
  assert.ok(store.getFilteredProjects().some((p) => p.slug === 'ayur-ganit'));
  assert.ok(store.getFilteredArticles().some((a) => a.slug === 'explainable-clinical-risk-xgboost-shap'));

  store.resetFilters();
  store.setActiveTag('Apache Kafka');
  assert.equal(store.getFilteredProjects().length, 1);
  assert.equal(store.getFilteredProjects()[0].slug, 'saas-analytics-engine');
});

test('store rejects whitespace-only contact messages and supports CRUD + JSON export/import', async () => {
  const storage = createMockStorage();
  const store = createStore(storage);

  const blankRes = store.addMessage({
    name: '   ',
    email: 'a@b.com',
    subject: 'Hi',
    message: '   ',
  });
  assert.equal(blankRes.ok, false);
  assert.equal(store.getState().messages.length, 0);

  const validRes = store.addMessage({
    name: 'Recruiter',
    email: 'recruiter@example.com',
    subject: 'ML Role',
    message: 'Interested in Ayur-Ganit case study.',
  });
  assert.equal(validRes.ok, true);
  assert.equal(store.getState().messages.length, 1);

  assert.equal(store.toggleBookmark('ayur-ganit'), true);
  assert.equal(store.isBookmarked('ayur-ganit'), true);

  assert.equal(await store.verifyStudioPasscode('wrong'), false);
  assert.equal(await store.verifyStudioPasscode('1234'), true);

  const exported = store.exportPortfolioJson();
  const upserted = store.upsertProject({ title: 'New ML Pipeline', track: 'ml-ai' });
  assert.equal(upserted.ok, true);
  assert.equal(store.getState().projects.length, 12);

  const imported = store.importPortfolioJson(exported);
  assert.equal(imported.ok, true);
  assert.equal(store.getState().projects.length, 11);
});

test('store preserves consistent state when storage throws QuotaExceededError', () => {
  const storage = createMockStorage({}, { throwOnSet: true });
  const store = createStore(storage);

  const res = store.updateProfile({ name: 'Should Rollback' });
  assert.equal(res.ok, false);
  assert.equal(store.getState().profile.name, 'Anuj Shukla');
});
