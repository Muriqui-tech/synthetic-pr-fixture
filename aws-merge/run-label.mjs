/**
 * Format a run label as "run:<label>".
 *
 * The label is trimmed and lowercased. A label that is not a string, or that
 * is blank after trimming, is rejected with a TypeError or RangeError.
 *
 * @param {string} label
 * @returns {string}
 */
export function formatRunLabel(label) {
  if (typeof label !== 'string') {
    throw new TypeError('run label must be a string');
  }
  const normalized = label.trim().toLowerCase();
  if (normalized.length === 0) {
    throw new RangeError('run label must not be blank');
  }
  return `run:${normalized}`;
}
