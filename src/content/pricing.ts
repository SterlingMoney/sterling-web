/**
 * Pricing section copy. Prices themselves come from src/domain/pricing.ts.
 * Sterling explains and drafts. Describe it that way here too.
 */
export const pricingCopy = {
  label: 'Pricing',
  title: 'Try every feature free for 7 days.',
  lede: 'One app, no locked features. Students pay half. Prices in CAD.',
  billingLabel: 'Billing period',
  monthly: 'Monthly',
  annual: 'Annual',
  cta: 'Start free trial',
  billedMonthly: 'Billed monthly.',
  /** {amount} is replaced with the annual saving, e.g. "$35.89". */
  annualSaving: 'Save {amount} a year',
  annualTag: 'Most flexible',
  finePrint: '7-day free trial on all plans. Plus applicable taxes. Student status verified in the app.',
  featuresTitle: 'Every plan includes',
} as const;

export const planCards = {
  student: { name: 'Student', audience: 'For verified post-secondary students in Canada.' },
  core: { name: 'Core', audience: 'For everyone else.' },
} as const;

/** Shared by every plan, so it is listed once under the cards. */
export const planFeatures: string[] = [
  'Read-only access, Sterling can’t move money',
  'Tracking, Categories, Budgeting, and Goal Setting',
  'Recurrences, Bills, and Subscriptions',
  'Reminders & Notifications',
  'Personalizable Dashboards, Widgets and Insights',
  'AI Assistant to ask questions, and draft changes',
];
