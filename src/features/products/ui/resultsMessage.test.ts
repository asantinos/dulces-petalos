// @vitest-environment node
// No DOM needed: runs in Node instead of the jsdom environment set in vitest.config.mts.
import { describe, expect, it } from 'vitest';
import { getResultsMessage } from './resultsMessage';

describe('getResultsMessage', () => {
  it('counts the products of a search', () => {
    expect(getResultsMessage(3, 'rosa')).toBe('3 productos para «rosa»');
  });

  it('uses the singular for one product', () => {
    expect(getResultsMessage(1, 'aloe')).toBe('1 producto para «aloe»');
  });

  it('counts all the products when there is no search', () => {
    expect(getResultsMessage(8, '')).toBe('8 productos');
    expect(getResultsMessage(1, '')).toBe('1 producto');
  });

  it('says that no product matches the search', () => {
    expect(getResultsMessage(0, 'xyz')).toBe('No hay productos que coincidan con «xyz».');
  });

  it('says that there are no products when there is no search', () => {
    expect(getResultsMessage(0, '')).toBe('No hay productos.');
  });
});
