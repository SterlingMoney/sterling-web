/** Frequently asked questions. Answers must stay true of the shipped app. */
export type FaqItem = { question: string; answer: string };

export const faq: FaqItem[] = [
  {
    question: 'When can I use Sterling?',
    answer: 'Sterling is in testing with a small group now. Join the waitlist and we’ll email you when it’s ready for you.',
  },
  {
    question: 'Which banks does Sterling work with?',
    answer: 'Sterling connects through Plaid, which supports most Canadian banks and credit unions.',
  },
  {
    question: 'How does student pricing work?',
    answer: 'Verified post-secondary students pay the student price. You’ll confirm you’re a student when you sign up.',
  },
];
