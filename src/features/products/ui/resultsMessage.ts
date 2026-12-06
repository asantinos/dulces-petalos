/** What a search found, in a sentence: screen readers announce it, and NoResults shows it. */
export function getResultsMessage(count: number, query: string): string {
  if (count === 0) {
    return query ? `No hay productos que coincidan con «${query}».` : 'No hay productos.';
  }

  const products = `${count} ${count === 1 ? 'producto' : 'productos'}`;
  return query ? `${products} para «${query}»` : products;
}
