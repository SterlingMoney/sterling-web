/**
 * The scroll story: one beat per feature. Copy lives here, not in components.
 * `screen` is the image shown on the phone during the beat. It is null for now,
 * which renders a blank screen; add a path under /public/screens/ later.
 */
export type StoryBeat = {
  id: string;
  step: string;
  title: string;
  body: string;
  screen: { src: string; alt: string } | null;
};

export const openingLine = {
  lead: 'Sterling makes money',
  highlight: 'make sense.',
} as const;

export const storyBeats: StoryBeat[] = [
  {
    id: 'ask',
    step: '1',
    title: 'Ask before you spend.',
    body: 'Sterling checks your balances, upcoming bills and budgets, then gives you a straight answer about what you can afford.',
    screen: null,
  },
  {
    id: 'budgets',
    step: '2',
    title: 'Budgets that adjust.',
    body: 'When a big expense lands, Sterling shows what it means for the rest of your month and where you have room to move.',
    screen: null,
  },
  {
    id: 'goals',
    step: '3',
    title: 'Goals that keep up.',
    body: 'Set a goal and Sterling tells you what to put aside each week to reach it on time.',
    screen: null,
  },
];

export const hero = {
  title: 'See every dollar, clearly.',
  body: 'Every account, transaction, budget and goal in one place,',
} as const;
