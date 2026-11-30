/**
 * Formats a price the way the shop writes it: formatPrice(2.5) => "2.5$", formatPrice(3) => "3$".
 */
export function formatPrice(value) {
  const amount = Number(value) || 0;
  return `${Number(amount.toFixed(2))}$`;
}
