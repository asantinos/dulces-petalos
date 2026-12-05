import type { Product } from '../domain/product';
import type { ProductRepository } from '../domain/productRepository';
import { filterProducts } from './filterProducts';

/** The products of the repository whose name or scientific name contains the query. */
export async function searchProducts(
  repository: ProductRepository,
  query: string,
): Promise<Product[]> {
  return filterProducts(await repository.findAll(), query);
}
