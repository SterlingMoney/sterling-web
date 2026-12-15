/**
 * Home page copy (hero, proof strip, closing call to action).
 * Every claim here must be true of the shipped product. Lines marked CONFIRM need sign-off.
 */

export const hero = {
  announcement: 'Now in private beta',
  titleLead: 'Your Hyperintelligent',
  titleTail: 'Financial Assistant',
  body: 'The future of money management is here.',
  secondaryCta: 'See how it works',
  screenLabel: 'Sterling’s home screen: $286.40 free until your pay on Friday',
} as const;

/** The scrolling strip under the hero. Keep each item short and provable. */
export const propositions: string[] = [
  'TLS encrypted 🔒',
  'Proudly Canadian 🍁',
  '10,000+ Supported Banks',
  'Your data is never sold',
];

export const closing = {
  label: 'Get early access',
  title: 'Be first in line for Sterling',
  lede: 'Join the waitlist and we’ll email you when Sterling is ready.',
} as const;

export const footerTagline = 'Helping you gain clarity and control over your money.';
