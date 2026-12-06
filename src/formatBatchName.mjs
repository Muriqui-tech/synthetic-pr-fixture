/**
 * Formats a batch label as a normalized batch name.
 *
 * The label is trimmed and lowercased, and the result is prefixed with "batch:".
 *
 * @param {string} label
 * @returns {string}
 * @throws {Error} If the label is blank after trimming.
 */
export function formatBatchName(label) {
  const normalized = String(label).trim().toLowerCase();
  if (normalized === "") {
    throw new Error("batch label must not be blank");
  }
  return `batch:${normalized}`;
}
