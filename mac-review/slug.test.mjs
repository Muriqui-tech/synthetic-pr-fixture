import test from 'node:test';
import assert from 'node:assert/strict';
import { formatSlug } from './slug.mjs';

test('converts a label to a lowercase hyphenated slug', () => {
  assert.equal(formatSlug('Hello World'), 'hello-world');
});

test('trims surrounding whitespace and lowercases the result', () => {
  assert.equal(formatSlug('  HeLLo WoRLD  '), 'hello-world');
});

test('throws for whitespace-only input', () => {
  assert.throws(() => formatSlug('   '), {
    name: 'RangeError',
    message: 'A slug needs a label',
  });
});

test('collapses runs of non-ASCII alphanumeric characters and trims edge hyphens', () => {
  assert.equal(formatSlug('  Ship it -- now!  '), 'ship-it-now');
  assert.equal(formatSlug(' --Ship it-- '), 'ship-it');
  assert.equal(formatSlug('Crème brûlée'), 'cr-me-br-l-e');
});
