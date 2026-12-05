// @vitest-environment node
// No DOM needed: runs in Node instead of the jsdom environment set in vitest.config.mts.
import { describe, expect, it } from 'vitest';
import { parseProduct } from './parseProduct';

const validProduct = {
  id: 'ZmGrkLRPXOTpxsU4jjAcv',
  name: 'Orquídea',
  binomialName: 'Ophrys tenthredinifera',
  price: 4.95,
  imgUrl: 'https://dulces-petalos.jakala.es/images/ophrysTenthredinifera.jpeg',
  wateringsPerWeek: 1,
  fertilizerType: 'phosphorus',
  heightInCm: 30,
};

const textFields = ['id', 'name', 'binomialName', 'imgUrl'];
const numberFields = ['price', 'wateringsPerWeek', 'heightInCm'];
const allFields = [...textFields, ...numberFields, 'fertilizerType'];

/** The valid product with one field replaced or added, to test a single change. */
function withField(field: string, value: unknown) {
  return { ...validProduct, [field]: value };
}

/** The valid product without one field, to test a missing value. */
function withoutField(field: string) {
  const data: Record<string, unknown> = { ...validProduct };
  delete data[field];
  return data;
}

describe('parseProduct', () => {
  it('returns the product when the data is valid', () => {
    expect(parseProduct(validProduct)).toEqual(validProduct);
  });

  it.each(['nitrogen', 'phosphorus'])('accepts the fertilizer type "%s"', (fertilizerType) => {
    const data = withField('fertilizerType', fertilizerType);
    expect(parseProduct(data)).toEqual(data);
  });

  it('keeps only the fields of the model', () => {
    expect(parseProduct(withField('stock', 12))).toEqual(validProduct);
  });

  it.each([null, undefined, 'product', 42, []])(
    'throws when the data is not an object: %j',
    (data) => {
      expect(() => parseProduct(data)).toThrow('Invalid product');
    },
  );

  it.each(allFields)('throws when "%s" is missing', (field) => {
    expect(() => parseProduct(withoutField(field))).toThrow(`"${field}"`);
  });

  it.each(textFields)('throws when "%s" is not a string', (field) => {
    expect(() => parseProduct(withField(field, 1))).toThrow(`"${field}"`);
  });

  it.each(textFields)('throws when "%s" is empty', (field) => {
    expect(() => parseProduct(withField(field, '  '))).toThrow(`"${field}"`);
  });

  it.each(numberFields)('throws when "%s" is not a number', (field) => {
    expect(() => parseProduct(withField(field, '4.95'))).toThrow(`"${field}"`);
  });

  it.each(numberFields)('throws when "%s" is negative', (field) => {
    expect(() => parseProduct(withField(field, -1))).toThrow(`"${field}"`);
  });

  it('throws when the fertilizer type is unknown', () => {
    expect(() => parseProduct(withField('fertilizerType', 'potassium'))).toThrow(
      '"fertilizerType"',
    );
  });
});
