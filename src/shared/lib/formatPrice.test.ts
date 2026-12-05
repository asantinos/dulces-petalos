// @vitest-environment node
// No DOM needed: runs in Node instead of the jsdom environment set in vitest.config.mts.
import { describe, expect, it } from 'vitest';
import { formatPrice } from './formatPrice';

describe('formatPrice', () => {
  it.each([
    [4.95, '€4.95'],
    [10.5, '€10.50'],
    [3, '€3.00'],
    [1234.5, '€1,234.50'],
  ])('formats %s as %s', (price, expected) => {
    expect(formatPrice(price)).toBe(expected);
  });
});
