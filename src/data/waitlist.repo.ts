/**
 * Waitlist storage in Supabase. Implements the WaitlistRepository contract from the domain,
 * so the storage can change later without touching the waitlist logic.
 */
import type { WaitlistRepository, NewWaitlistEntry, InsertResult } from '@domain/waitlist';
import { getSupabase } from './supabase';

const UNIQUE_VIOLATION = '23505';

/** Throws straight away if Supabase isn't configured, so callers can report it. */
export function createSupabaseWaitlistRepository(): WaitlistRepository {
  const supabase = getSupabase();
  return {
    async insert(entry: NewWaitlistEntry): Promise<InsertResult> {
      const { error } = await supabase.from('waitlist').insert({
        email: entry.email,
        is_student: entry.isStudent,
        source: entry.source,
      });
      if (!error) return 'created';
      if (error.code === UNIQUE_VIOLATION) return 'duplicate';
      throw new Error(`Waitlist insert failed: ${error.message}`);
    },
  };
}
