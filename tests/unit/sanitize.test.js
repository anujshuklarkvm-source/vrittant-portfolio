import test from 'node:test';
import assert from 'node:assert/strict';
import {
  escapeHtml,
  sanitizeUrl,
  sha256Hex,
  slugify,
  trimNonEmpty,
} from '../../src/utils/sanitize.js';

test('escapeHtml escapes HTML metacharacters and handles nullish inputs', () => {
  assert.equal(escapeHtml(null), '');
  assert.equal(escapeHtml(undefined), '');
  assert.equal(
    escapeHtml(`<img src="x" onerror='alert(1)' data-x=\`y\`>&`),
    '&lt;img src=&quot;x&quot; onerror=&#39;alert(1)&#39; data-x=&#96;y&#96;&gt;&amp;'
  );
});

test('sanitizeUrl allows https/http and blocks dangerous schemes', () => {
  assert.equal(sanitizeUrl('https://github.com/example/repo'), 'https://github.com/example/repo');
  assert.equal(sanitizeUrl('http://localhost:5000/api/contact'), 'http://localhost:5000/api/contact');

  // Dangerous schemes must be rejected
  assert.equal(sanitizeUrl('javascript:alert(1)'), '');
  assert.equal(sanitizeUrl('  JAVASCRIPT:alert(document.cookie) '), '');
  assert.equal(sanitizeUrl('java\nscript:alert(1)'), '');
  assert.equal(sanitizeUrl('vbscript:msgbox(1)'), '');
  assert.equal(sanitizeUrl('data:text/html,<script>alert(1)</script>'), '');
  assert.equal(sanitizeUrl('data:image/svg+xml,<svg onload=alert(1)>'), '');
  assert.equal(sanitizeUrl('ftp://example.com/file'), '');
  assert.equal(sanitizeUrl('not a valid url'), '');
  assert.equal(sanitizeUrl('x" onerror="window.__xss=1'), '');
});

test('sanitizeUrl honors allowMailto and allowDataImage flags strictly', () => {
  assert.equal(sanitizeUrl('mailto:anujshukla1235@gmail.com'), '');
  assert.equal(
    sanitizeUrl('mailto:anujshukla1235@gmail.com', { allowMailto: true }),
    'mailto:anujshukla1235@gmail.com'
  );
  assert.equal(
    sanitizeUrl('mailto:bad\nheader@example.com', { allowMailto: true }),
    ''
  );

  const validPng = 'data:image/png;base64,iVBORw0KGgo=';
  assert.equal(sanitizeUrl(validPng), '');
  assert.equal(sanitizeUrl(validPng, { allowDataImage: true }), validPng);
  assert.equal(
    sanitizeUrl('data:image/svg+xml;base64,PHN2Zz4=', { allowDataImage: true }),
    ''
  );
});

test('trimNonEmpty rejects whitespace-only strings and preserves trimmed text', () => {
  assert.equal(trimNonEmpty('   \t\n  '), '');
  assert.equal(trimNonEmpty(null), '');
  assert.equal(trimNonEmpty('  FastAPI + XGBoost  '), 'FastAPI + XGBoost');
});

test('slugify creates clean URL-safe kebab-case slugs', () => {
  assert.equal(slugify('Ayur-Ganit — Healthcare ML (Readmission Risk)'), 'ayur-ganit-healthcare-ml-readmission-risk');
  assert.equal(slugify('  Multi-Tenant B2B SaaS! '), 'multi-tenant-b2b-saas');
});

test('sha256Hex matches standard SHA-256 digest', async () => {
  const digest = await sha256Hex('vrittant-test');
  assert.match(digest, /^[a-f0-9]{64}$/);
  assert.equal(digest, await sha256Hex('vrittant-test'));
  assert.notEqual(digest, await sha256Hex('other-input'));
});
