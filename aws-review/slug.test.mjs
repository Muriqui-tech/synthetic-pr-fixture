import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatSlug } from './slug.mjs';

test('criterion 1: converts "Hello World" to "hello-world"', () => {
  assert.equal(formatSlug('Hello World'), 'hello-world');
});

test('criterion 2: trims surrounding whitespace and lowercases', () => {
  assert.equal(formatSlug('   MIXED Case Label   '), 'mixed-case-label');
  assert.equal(formatSlug('\tTabbed\n'), 'tabbed');
});

test('criterion 3: collapses runs of non-alphanumerics to one "-"', () => {
  assert.equal(formatSlug('a    b'), 'a-b');
  assert.equal(formatSlug('a!@#$%^&*()b'), 'a-b');
});

test('criterion 3: strips leading and trailing "-"', () => {
  assert.equal(formatSlug('--leading and trailing--'), 'leading-and-trailing');
  assert.equal(formatSlug('!!!wrapped???'), 'wrapped');
});

test('criterion 3: "  Ship it -- now!  " becomes "ship-it-now"', () => {
  assert.equal(formatSlug('  Ship it -- now!  '), 'ship-it-now');
});

test('criterion 5: whitespace-only input throws RangeError "A slug needs a label"', () => {
  assert.throws(() => formatSlug('   '), { name: 'RangeError', message: 'A slug needs a label' });
});
