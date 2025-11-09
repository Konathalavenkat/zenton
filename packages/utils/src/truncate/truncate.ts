// utils/truncate.ts
/**
 * Truncate with ellipsis; preserves words when possible.
 */
export function truncate(text: string, max = 100, { ellipsis = "…" } = {}) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - ellipsis.length);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 0 ? cut.slice(0, lastSpace) : cut) + ellipsis;
}
