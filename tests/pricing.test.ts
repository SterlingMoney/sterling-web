import { describe, expect, it } from 'vitest';
import { annualSavings, getPlan, lowestMonthlyPrice, plans, priceLabel } from '@domain/pricing';
import { formatCad } from '@domain/money';

describe('pricing', () => {
  it('matches the agreed plans', () => {
    expect(plans.map((p) => [p.id, p.price, p.period])).toEqual([
      ['student-monthly', 499, 'month'],
      ['core-monthly', 1299, 'month'],
      ['core-annual', 11999, 'year'],
    ]);
  });

  it('formats Canadian dollars', () => {
    expect(formatCad(499)).toBe('$4.99');
    expect(formatCad(11999)).toBe('$119.99');
    expect(formatCad(124050)).toBe('$1,240.50');
  });

  it('labels a price with its period', () => {
    expect(priceLabel(getPlan('student-monthly'))).toBe('$4.99/month');
  });

  it('works out the annual saving', () => {
    expect(annualSavings(getPlan('core-monthly'), getPlan('core-annual'))).toBe(3589);
  });

  it('finds the lowest monthly price', () => {
    expect(lowestMonthlyPrice()).toBe(499);
  });

  it('rejects swapped plans', () => {
    expect(() => annualSavings(getPlan('core-annual'), getPlan('core-monthly'))).toThrow();
  });
});
