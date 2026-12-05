import type { FertilizerType, Product } from '../domain/product';

// A Record, so TypeScript fails here if a fertilizer type is added to the model without a name.
const FERTILIZER_NAMES: Record<FertilizerType, string> = {
  nitrogen: 'nitrógeno',
  phosphorus: 'fósforo',
};

/** The care texts of the detail page, in the order of the design. */
export function getCareInstructions({
  wateringsPerWeek,
  fertilizerType,
}: Pick<Product, 'wateringsPerWeek' | 'fertilizerType'>): string[] {
  const times = wateringsPerWeek === 1 ? 'vez' : 'veces';

  return [
    `Regar ${wateringsPerWeek} ${times} por semana`,
    `Fertilizar con ${FERTILIZER_NAMES[fertilizerType]}`,
  ];
}
