/** What the waitlist form may send. Checked on the server; the browser check is only a convenience. */
import { z } from 'zod';

export const waitlistInputSchema = z.object({
  email: z
    .string({ error: 'Enter your email address.' })
    .trim()
    .min(1, 'Enter your email address.')
    .max(254, 'That email address is too long.')
    .pipe(z.email('Enter a valid email address, like name@example.com.')),
  isStudent: z.boolean().default(false),
  /** Honeypot: hidden from people, filled in by bots. */
  website: z.string().max(200).optional(),
});

export type WaitlistInput = z.input<typeof waitlistInputSchema>;
