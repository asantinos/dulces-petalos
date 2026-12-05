// @vitest-environment node
// No DOM needed: runs in Node instead of the jsdom environment set in vitest.config.mts.
import { describe, expect, it } from 'vitest';
import type { Product } from '../domain/product';
import type { ProductRepository } from '../domain/productRepository';
import { searchProducts } from './searchProducts';

/** A product with the given names. The other fields don't matter to the search. */
function product(name: string, binomialName: string): Product {
  return {
    id: name,
    name,
    binomialName,
    price: 1,
    imgUrl: 'https://dulces-petalos.jakala.es/images/product.jpeg',
    wateringsPerWeek: 1,
    fertilizerType: 'phosphorus',
    heightInCm: 10,
  };
}

const orchid = product('Orquídea', 'Ophrys tenthredinifera');
const dogRose = product('Rosa silvestre', 'Rosa canina');

// A repository in memory, instead of the API.
const repository: ProductRepository = {
  findAll: async () => [orchid, dogRose],
  findById: async () => null,
};

describe('searchProducts', () => {
  it('returns the products that match the query', async () => {
    await expect(searchProducts(repository, 'canina')).resolves.toEqual([dogRose]);
  });

  it('returns every product when the query is empty', async () => {
    await expect(searchProducts(repository, '')).resolves.toEqual([orchid, dogRose]);
  });
});
