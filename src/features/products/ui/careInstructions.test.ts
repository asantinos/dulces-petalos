// @vitest-environment node
// No DOM needed: runs in Node instead of the jsdom environment set in vitest.config.mts.
import { describe, expect, it } from 'vitest';
import { getCareInstructions } from './careInstructions';

describe('getCareInstructions', () => {
  it('returns the watering and the fertilizer, in the order of the design', () => {
    expect(getCareInstructions({ wateringsPerWeek: 1, fertilizerType: 'phosphorus' })).toEqual([
      'Regar 1 vez por semana',
      'Fertilizar con fósforo',
    ]);
  });

  it.each([2, 3])('uses the plural for %s waterings', (wateringsPerWeek) => {
    const [watering] = getCareInstructions({ wateringsPerWeek, fertilizerType: 'phosphorus' });
    expect(watering).toBe(`Regar ${wateringsPerWeek} veces por semana`);
  });

  it.each([
    ['phosphorus', 'Fertilizar con fósforo'],
    ['nitrogen', 'Fertilizar con nitrógeno'],
  ] as const)('names the fertilizer type "%s"', (fertilizerType, expected) => {
    const [, fertilizer] = getCareInstructions({ wateringsPerWeek: 1, fertilizerType });
    expect(fertilizer).toBe(expected);
  });
});
