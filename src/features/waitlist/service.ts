/**
 * Waitlist business rules. No HTTP, no database: it receives a repository,
 * so it can be tested with a fake one.
 */
import { waitlistInputSchema } from './schema';
import type { WaitlistRepository } from '@domain/waitlist';
import type { JoinResult } from './types';

export const WAITLIST_SOURCE = 'website';

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export async function joinWaitlist(raw: unknown, repo: WaitlistRepository): Promise<JoinResult> {
  const parsed = waitlistInputSchema.safeParse(raw);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return { ok: false, status: 'invalid', message: issue?.message ?? 'Check your details and try again.', field: 'email' };
  }

  // A filled honeypot means a bot. Pretend it worked so it learns nothing.
  if (parsed.data.website) return { ok: true, status: 'joined' };

  try {
    const result = await repo.insert({
      email: normalizeEmail(parsed.data.email),
      isStudent: parsed.data.isStudent,
      source: WAITLIST_SOURCE,
    });
    // Same friendly answer either way, so the form can't be used to check who signed up.
    return { ok: true, status: result === 'created' ? 'joined' : 'already-joined' };
  } catch (err) {
    console.error('[waitlist] insert failed', err);
    return { ok: false, status: 'error', message: 'Something went wrong on our side. Try again in a minute.' };
  }
}
