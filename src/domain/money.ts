/**
 * Money helpers. Pure functions only: no framework, network or DOM.
 * Amounts are stored as integer cents to avoid floating-point errors.
 */
export type Cents = number;

const cad = new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD', currencyDisplay: 'narrowSymbol' });

/** Formats cents as Canadian dollars, e.g. 499 -> "$4.99". */
export function formatCad(amount: Cents): string {
  return cad.format(amount / 100);
}
