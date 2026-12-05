import 'server-only';

import type { ProductRepository } from '../domain/productRepository';
import { parseProduct } from './parseProduct';

const REVALIDATE_SECONDS = 3600; // 1 hour

export function createApiProductRepository(baseUrl: string): ProductRepository {
  function get(path: string): Promise<Response> {
    return fetch(`${baseUrl}${path}`, { next: { revalidate: REVALIDATE_SECONDS } });
  }

  return {
    async findAll() {
      const path = '/product';
      const response = await get(path);

      if (!response.ok) {
        throw new Error(`Product API responded with ${response.status} to GET ${path}`);
      }

      const data: unknown = await response.json();

      if (!Array.isArray(data)) {
        throw new Error(`Product API response to GET ${path} is not a list`);
      }

      return data.flatMap((item) => {
        try {
          return [parseProduct(item)];
        } catch (error) {
          console.error('Discarding an invalid product from the product API.', error);
          return [];
        }
      });
    },

    async findById(id) {
      const path = `/product/${encodeURIComponent(id)}`;
      const response = await get(path);

      if (response.status === 404) {
        return null;
      }

      if (!response.ok) {
        throw new Error(`Product API responded with ${response.status} to GET ${path}`);
      }

      return parseProduct(await response.json());
    },
  };
}
