import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatRunLabel } from './run-label.mjs';

test('formats a normal lowercase label', () => {
  assert.equal(formatRunLabel('nightly'), 'run:nightly');
});

test('trims padding and lowercases mixed-case input', () => {
  assert.equal(formatRunLabel('  Release-2026.12 \t'), 'run:release-2026.12');
});

test('rejects a blank label', () => {
  assert.throws(() => formatRunLabel(''), RangeError);
  assert.throws(() => formatRunLabel('   \t\n'), RangeError);
});

test('rejects a non-string label', () => {
  assert.throws(() => formatRunLabel(undefined), TypeError);
  assert.throws(() => formatRunLabel(42), TypeError);
});
