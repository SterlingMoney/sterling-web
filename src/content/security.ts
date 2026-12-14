/**
 * Security claims shown on the site. Every line here must be true of the shipped app.
 * Items marked CONFIRM need sign-off from the technical lead before launch.
 */
export type SecurityPoint = { title: string; body: string };

export const securityPoints: SecurityPoint[] = [
  {
    title: 'Bank linking through Plaid',
    body: 'You connect your bank through Plaid. Sterling never sees or stores your banking password.',
  },
  {
    title: 'Encrypted in transit',
    body: 'Everything travelling between your phone and Sterling is encrypted with TLS.',
  },
  {
    title: 'Two-step sign-in',
    // CONFIRM: matches the MFA enforcement migration in the app; check wording with the tech lead.
    body: 'Sign-in uses multi-factor authentication, so a stolen password alone can’t open your account.',
  },
  {
    title: 'You stay in control',
    // CONFIRM: true only while Sterling has read-only bank access (brand guide: approvals don't move money).
    body: 'Sterling suggests and you decide. Nothing changes until you approve it, and Sterling never moves your money.',
  },
  {
    title: 'Your data isn’t for sale',
    body: 'We don’t sell your personal or financial information, and we don’t use it for advertising.',
  },
];
