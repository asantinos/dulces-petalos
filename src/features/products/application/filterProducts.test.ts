// @vitest-environment node
// No DOM needed: runs in Node instead of the jsdom environment set in vitest.config.mts.
import { describe, expect, it } from 'vitest';
import type { Product } from '../domain/product';
import { filterProducts } from './filterProducts';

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
const damaskRose = product('Rosa de damasco', 'Rosa damascena');
const chinaRose = product('Rosa china', 'Rosa chinensis');
const aloe = product('Aloe', 'Aloe vera');
const dogRose = product('Rosa silvestre', 'Rosa canina');
const products = [orchid, damaskRose, chinaRose, aloe, dogRose];

describe('filterProducts', () => {
  it.each(['', '   '])('returns every product when the query is "%s"', (query) => {
    expect(filterProducts(products, query)).toEqual(products);
  });

  it('finds products by name, ignoring case', () => {
    expect(filterProducts(products, 'DAMASCO')).toEqual([damaskRose]);
  });

  it('finds products by scientific name', () => {
    expect(filterProducts(products, 'canina')).toEqual([dogRose]);
  });

  it('keeps the order of the list', () => {
    expect(filterProducts(products, 'rosa')).toEqual([damaskRose, chinaRose, dogRose]);
  });

  it('ignores the accents of the product', () => {
    expect(filterProducts(products, 'orquidea')).toEqual([orchid]);
  });

  it('ignores the accents of the query', () => {
    expect(filterProducts(products, 'áloe')).toEqual([aloe]);
  });

  it('ignores the spaces around the query', () => {
    expect(filterProducts(products, '  aloe  ')).toEqual([aloe]);
  });

  it('returns an empty list when no product matches', () => {
    expect(filterProducts(products, 'cactus')).toEqual([]);
  });
});
