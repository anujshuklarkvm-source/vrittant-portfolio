import test from 'node:test';
import assert from 'node:assert/strict';
import { svgIcon } from '../../src/utils/icons.js';

const CODE_ICON_PATH = '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>';

test('svgIcon guards ICON_PATHS lookup against Object.prototype keys', () => {
  for (const key of ['constructor', 'toString', 'valueOf', '__proto__', 'hasOwnProperty', 'unknown-icon']) {
    const markup = svgIcon(key);
    assert.ok(markup.includes(CODE_ICON_PATH), `Expected fallback code icon for "${key}"`);
    assert.equal(markup.includes('function Object'), false, `Prototype leak for "${key}"`);
    assert.equal(markup.includes('undefined'), false, `Unexpected undefined in SVG for "${key}"`);
  }
});

test('svgIcon renders known icons with escaped accessibility attributes', () => {
  const hiddenIcon = svgIcon('search', { size: 16 });
  assert.ok(hiddenIcon.includes('width="16"'));
  assert.ok(hiddenIcon.includes('aria-hidden="true"'));
  assert.ok(hiddenIcon.includes('<circle cx="11" cy="11" r="7"/>'));

  const labeledIcon = svgIcon('lock', { size: 14, label: 'Locked <Studio>' });
  assert.ok(labeledIcon.includes('role="img" aria-label="Locked &lt;Studio&gt;"'));
});
