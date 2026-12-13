/**
 * Site-wide settings: names, URLs and link lists.
 * Edit links here, not inside components.
 */
export const site = {
  name: 'Sterling',
  url: 'https://sterlingmoney.ca',
  description:
    'Sterling is a personal finance assistant for Canadians. Gain clarity over your finances, ask AI for answers and edits.',
  contactEmail: 'team@sterlingmoney.ca',
  location: 'Calgary, Canada',
} as const;

export type NavLink = { label: string; href: string };

/** Section anchors on the home page. Keep in sync with the section ids in src/pages/index.astro. */
export const anchors = {
  howItWorks: 'how-it-works',
  waitlist: 'waitlist',
  pricing: 'pricing',
  security: 'security',
  faq: 'faq',
} as const;

export const primaryNav: NavLink[] = [
  { label: 'How it works', href: `/#${anchors.howItWorks}` },
  { label: 'Pricing', href: `/#${anchors.pricing}` },
  { label: 'Security', href: `/#${anchors.security}` },
];

export const waitlistCta: NavLink = { label: 'Join the waitlist', href: `/#${anchors.waitlist}` };

export const footerGroups: { title: string; links: NavLink[] }[] = [
  {
    title: 'Product',
    links: [...primaryNav, { label: 'FAQ', href: `/#${anchors.faq}` }],
  },
  {
    title: 'Company',
    links: [{ label: 'Contact', href: `mailto:${site.contactEmail}` }],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
      { label: 'Delete your account', href: '/delete-account' },
    ],
  },
];

/**
 * Social profiles. Add the real URLs when the accounts exist;
 * an empty list hides the icons in the footer.
 */
export const socials: { label: 'Instagram' | 'LinkedIn' | 'TikTok'; href: string }[] = [];
