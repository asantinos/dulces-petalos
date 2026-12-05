import type { FertilizerType, Product } from '../domain/product';

// A Record, so TypeScript fails here if a fertilizer type is added to the model and not to this list.
const FERTILIZER_TYPES: Record<FertilizerType, true> = {
  nitrogen: true,
  phosphorus: true,
};

type ApiData = Record<string, unknown>;

/** Checks that data from the API is a valid product and keeps only the fields of the model. */
export function parseProduct(data: unknown): Product {
  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    throw new Error('Invalid product: expected an object');
  }

  const record = data as ApiData;

  return {
    id: readText(record, 'id'),
    name: readText(record, 'name'),
    binomialName: readText(record, 'binomialName'),
    price: readAmount(record, 'price'),
    imgUrl: readText(record, 'imgUrl'),
    wateringsPerWeek: readAmount(record, 'wateringsPerWeek'),
    fertilizerType: readFertilizerType(record),
    heightInCm: readAmount(record, 'heightInCm'),
  };
}

function readText(record: ApiData, field: string): string {
  const value = record[field];

  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(`Invalid product: "${field}" must be a non-empty string`);
  }

  return value;
}

function readAmount(record: ApiData, field: string): number {
  const value = record[field];

  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    throw new Error(`Invalid product: "${field}" must be a non-negative number`);
  }

  return value;
}

function readFertilizerType(record: ApiData): FertilizerType {
  const value = record.fertilizerType;

  if (!isFertilizerType(value)) {
    const validTypes = Object.keys(FERTILIZER_TYPES).join(', ');
    throw new Error(`Invalid product: "fertilizerType" must be one of ${validTypes}`);
  }

  return value;
}

function isFertilizerType(value: unknown): value is FertilizerType {
  return typeof value === 'string' && Object.hasOwn(FERTILIZER_TYPES, value);
}
