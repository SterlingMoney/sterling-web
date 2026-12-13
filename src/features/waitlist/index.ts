/** Public entry point of the waitlist feature. Import from here, never from its inner files. */
export { joinWaitlist, normalizeEmail, WAITLIST_SOURCE } from './service';
export { waitlistInputSchema, type WaitlistInput } from './schema';
export type { JoinResult } from './types';
export { default as WaitlistForm } from './components/WaitlistForm.astro';
