import type { Product } from './product';

export interface ProductRepository {
  findAll(): Promise<Product[]>;
  /** Resolves to null when no product has this id. */
  findById(id: string): Promise<Product | null>;
}
