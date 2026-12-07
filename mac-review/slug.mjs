export function formatSlug(label) {
  const trimmedLabel = label.trim();
  if (!trimmedLabel) {
    throw new RangeError('A slug needs a label');
  }

  return trimmedLabel
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
