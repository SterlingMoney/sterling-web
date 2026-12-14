/**
 * Home page copy (hero, proof strip, closing call to action).
 * Every claim here must be true of the shipped product. Lines marked CONFIRM need sign-off.
 */

export const hero = {
  announcement: 'Now in private beta',
  titleLead: 'Your Hyperintelligent',
  titleTail: 'Financial Assistant',
  body: 'All your accounts together, tracks how you really spend, and speaks up before a bill catches you out.',
  secondaryCta: 'See how it works',
  screenLabel: 'Sterling’s home screen: $286.40 free until your pay on Friday',
} as const;

/** The scrolling strip under the hero. Keep each item short and provable. */
export const propositions: string[] = [
  'TLS encrypted 🔒',
  'Proudly Canadian 🍁',
  // CONFIRM: Plaid's 10,000+ figure is worldwide. Check the Canadian number before launch.
  '10,000+ Supported Banks',
  'You approve any changes',
  'Your data is never sold',
];

export const closing = {
  label: 'Get early access',
  title: 'Be first in line for Sterling',
  lede: 'Join the waitlist and we’ll email you when Sterling is ready.',
} as const;

export const footerTagline = 'Gain clarity of your finances.';
