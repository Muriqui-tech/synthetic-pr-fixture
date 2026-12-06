/**
 * Turn a human label into a URL slug.
 * Trims surrounding whitespace, lowercases, collapses each run of characters
 * outside [a-z0-9] into a single '-', and strips leading/trailing '-'.
 *
 * @param {string} label
 * @returns {string}
 */
export function formatSlug(label) {
  const trimmed = label.trim();
  if (trimmed === '') {
    throw new RangeError('A slug needs a label');
  }
  return trimmed
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
