/**
 * Sterling's plans: the single source of truth for every price shown on the site.
 * Pure data and rules; no UI.
 */
import { formatCad, type Cents } from './money';

export type BillingPeriod = 'month' | 'year';

export type Plan = {
  id: 'student-monthly' | 'core-monthly' | 'core-annual';
  name: string;
  price: Cents;
  period: BillingPeriod;
  audience: string;
  requiresStudentVerification: boolean;
};

export const plans: readonly Plan[] = [
  {
    id: 'student-monthly',
    name: 'Student',
    price: 499,
    period: 'month',
    audience: 'For verified post-secondary students',
    requiresStudentVerification: true,
  },
  {
    id: 'core-monthly',
    name: 'Core monthly',
    price: 1299,
    period: 'month',
    audience: 'Everything in Sterling, billed monthly',
    requiresStudentVerification: false,
  },
  {
    id: 'core-annual',
    name: 'Core annual',
    price: 11999,
    period: 'year',
    audience: 'Everything in Sterling, billed once a year',
    requiresStudentVerification: false,
  },
] as const;

export function getPlan(id: Plan['id']): Plan {
  const plan = plans.find((p) => p.id === id);
  if (!plan) throw new Error(`Unknown plan: ${id}`);
  return plan;
}

/** "$4.99/month" style label. */
export function priceLabel(plan: Plan): string {
  return `${formatCad(plan.price)}/${plan.period}`;
}

/** How much the annual plan saves against 12 months of the monthly plan, in cents. */
export function annualSavings(monthly: Plan, annual: Plan): Cents {
  if (monthly.period !== 'month' || annual.period !== 'year') {
    throw new Error('annualSavings expects a monthly plan and an annual plan');
  }
  return Math.max(0, monthly.price * 12 - annual.price);
}

/** The lowest monthly price, used in headlines ("from $4.99 a month"). */
export function lowestMonthlyPrice(): Cents {
  return Math.min(...plans.filter((p) => p.period === 'month').map((p) => p.price));
}
