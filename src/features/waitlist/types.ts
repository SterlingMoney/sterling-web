/** What the waitlist service returns to its callers. */
export type JoinResult =
  | { ok: true; status: 'joined' | 'already-joined' }
  | { ok: false; status: 'invalid'; message: string; field?: 'email' }
  | { ok: false; status: 'error'; message: string };
