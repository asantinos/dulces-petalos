// The designs show prices as "€4.95", not in the Spanish format "4,95 €".
const priceFormat = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EUR' });

/** Formats a price in euros the way the designs show it. */
export function formatPrice(price: number): string {
  return priceFormat.format(price);
}
