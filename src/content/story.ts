/**
 * "How it works": Connect, Ask, stay a step ahead. Copy lives here, not in components.
 * `screen` picks which app screen the phone shows while that step is in view.
 */
export type ScreenKey = 'connect' | 'ask' | 'stay a step ahead';

export type StoryBeat = {
  id: ScreenKey;
  name: string;
  title: string;
  body: string;
  points: [string, string, string];
  screenLabel: string;
};

export const howItWorks = {
  title: 'Connect, ask, and stay a step ahead',
} as const;

export const storyBeats: StoryBeat[] = [
  {
    id: 'connect',
    name: 'Connect',
    title: 'Bring every account into one place.',
    body: 'Connect your accounts and Sterling categorizes and analyzes everything. From there, you can track, budget, and set goals',
    points: ['Read-only access, Sterling can’t move money', 'Tracking, Budgeting, and Goal Setting', 'Disconnect an account any time'],
    screenLabel: 'Three connected accounts, chequing, savings and a Visa, linked read-only through Plaid',
  },
  {
    id: 'ask',
    name: 'Ask',
    title: 'Ask anything about your finances, or draft a change.',
    body: 'Sterling answers your questions in plain words, and drafts changes to your budgets or goals when asked. You can approve, edit, or leave them for later.',
    points: ['Answers in plain words', 'Drafts changes when asked', 'Approve, edit, or leave for later'],
    screenLabel: 'Sterling answering whether saving $1,500 for a trip by April is doable',
  },
  {
    id: 'stay a step ahead',
    name: 'Stay a step ahead',
    title: 'Personalizable dashboards, widgets, and reminders.',
    body: 'With many ways to understand your finances, you decide what you want to see and how you want to see it. Sterling keeps you a step ahead with reminders, notifications, and insights.',
    points: ['Stay on top of Recurrences, Bills, and Subscriptions', 'Reminders & Notifications', 'Personalizable Dashboards, Widgets and Insights'],
    screenLabel: 'A drafted Halifax trip goal of $150 each payday, waiting for approval',
  },
];
