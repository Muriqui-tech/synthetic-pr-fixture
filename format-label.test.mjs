import test from 'node:test';
import assert from 'node:assert/strict';
import { formatLabel } from './format-label.mjs';

test('prefixes plain text', () => {
  assert.equal(formatLabel('hello'), 'fixture: hello');
});

test('trims surrounding whitespace before prefixing', () => {
  assert.equal(formatLabel('  hello world\n'), 'fixture: hello world');
});

test('returns an empty string for blank input', () => {
  assert.equal(formatLabel(' \t\n '), '');
});
