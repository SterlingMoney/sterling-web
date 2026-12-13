/**
 * Copy for the account deletion page. Must stay consistent with section 10 of the privacy policy
 * (src/content/legal/privacy.md).
 */
export const accountDeletion = {
  title: 'Delete your Sterling account',
  intro:
    'You can ask us to delete your Sterling account and the data linked to it at any time. Send the request from the email address you use to sign in to Sterling, so we can confirm it’s you.',
  emailSubject: 'Delete my Sterling account',
  emailBody:
    'Please delete my Sterling account and its associated data.\n\nI am sending this from the email address I use to sign in to Sterling.',
  whatHappens: [
    'You lose access to your Sterling account.',
    'Your budgets, wallets, transactions, goals and related records are deleted or anonymized.',
    'Sterling stops accessing new data from any bank accounts you linked through Plaid.',
    'Data already imported from linked accounts is deleted or anonymized, unless the law requires us to keep it.',
    'Some information may stay in backups or logs for a limited time before it is deleted on our normal schedule.',
  ],
  plaidNote:
    'You can also revoke Sterling’s access to your bank accounts through Plaid or your bank.',
  contactEmail: 'team@sterlingmoney.ca',
} as const;
