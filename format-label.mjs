export function formatLabel(value) {
  const trimmed = value.trim();
  return trimmed ? `fixture: ${trimmed}` : '';
}
