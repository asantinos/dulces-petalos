import type { Product } from '../domain/product';

/** The products whose name or scientific name contains the query, ignoring case and accents. */
export function filterProducts(products: Product[], query: string): Product[] {
  const search = normalize(query.trim());

  if (search === '') {
    return products;
  }

  return products.filter(
    (product) =>
      normalize(product.name).includes(search) || normalize(product.binomialName).includes(search),
  );
}

/** Lowercase and without accents, so "Orquídea" and "orquidea" are the same text. */
function normalize(text: string): string {
  // normalize('NFD') splits each accented letter into the letter and a loose accent. The codes
  // \u0300 to \u036f are those loose accents in Unicode (the combining diacritical marks).
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}
