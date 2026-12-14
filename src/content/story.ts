/**
 * "How it works": Connect, then Ask, then Draft changes. Copy lives here, not in components.
 * `screen` picks which app screen the phone shows while that step is in view.
 * Lines marked CONFIRM need sign-off before launch.
 */
export type ScreenKey = 'connect' | 'ask' | 'draft';

export type StoryBeat = {
  id: ScreenKey;
  name: string;
  title: string;
  body: string;
  points: [string, string];
  screenLabel: string;
};

export const howItWorks = {
  label: 'How it works',
  title: 'Connect, ask, and stay a step ahead',
  lede: 'Sterling reads your accounts, does the math and tells you what it means for this week, in plain words.',
} as const;

export const storyBeats: StoryBeat[] = [
  {
    id: 'connect',
    name: 'Connect',
    title: 'Bring every account into one place.',
    body: 'Link your chequing, savings and credit cards through Plaid in a few minutes. Sterling reads your balances and transactions so every answer starts from your real numbers.',
    // CONFIRM: true only while bank access is read-only and disconnecting is in the app.
    points: ['Read-only access, Sterling can’t move money', 'Disconnect an account any time'],
    screenLabel: 'Three connected accounts, chequing, savings and a Visa, linked read-only through Plaid',
  },
  {
    id: 'ask',
    name: 'Ask',
    title: 'Ask anything about your money.',
    body: 'Can I afford the trip? Where did December go? You get the answer first, then the numbers it’s based on, worked out from your own spending.',
    points: ['Answers in plain words', 'Shows what each answer is based on'],
    screenLabel: 'Sterling answering whether saving $1,500 for a trip by April is doable',
  },
  {
    id: 'draft',
    name: 'Draft changes',
    title: 'Sterling drafts the change. You decide.',
    body: 'When an answer means a new goal or a budget change, Sterling drafts it for you. Approve it, edit the numbers, or leave it for later.',
    points: ['Nothing changes until you approve', 'Edit any number before you say yes'],
    screenLabel: 'A drafted Halifax trip goal of $150 each payday, waiting for approval',
  },
];
