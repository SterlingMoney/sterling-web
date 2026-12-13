import { describe, expect, it, vi } from 'vitest';
import { joinWaitlist, normalizeEmail } from '@features/waitlist';
import type { NewWaitlistEntry, WaitlistRepository } from '@domain/waitlist';

function fakeRepo(existing: string[] = []): WaitlistRepository & { saved: NewWaitlistEntry[] } {
  const saved: NewWaitlistEntry[] = [];
  return {
    saved,
    async insert(entry) {
      if (existing.includes(entry.email) || saved.some((s) => s.email === entry.email)) return 'duplicate';
      saved.push(entry);
      return 'created';
    },
  };
}

describe('joinWaitlist', () => {
  it('saves a valid, normalised email', async () => {
    const repo = fakeRepo();
    const result = await joinWaitlist({ email: '  Sam@Example.ca ', isStudent: true }, repo);
    expect(result).toEqual({ ok: true, status: 'joined' });
    expect(repo.saved).toEqual([{ email: 'sam@example.ca', isStudent: true, source: 'website' }]);
  });

  it('reports a duplicate kindly', async () => {
    const result = await joinWaitlist({ email: 'sam@example.ca' }, fakeRepo(['sam@example.ca']));
    expect(result).toEqual({ ok: true, status: 'already-joined' });
  });

  it('rejects an invalid email with a helpful message', async () => {
    const result = await joinWaitlist({ email: 'not-an-email' }, fakeRepo());
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.status).toBe('invalid');
  });

  it('rejects a missing email', async () => {
    const result = await joinWaitlist({}, fakeRepo());
    expect(result).toMatchObject({ ok: false, status: 'invalid', message: 'Enter your email address.' });
  });

  it('silently drops bots that fill the honeypot', async () => {
    const repo = fakeRepo();
    const result = await joinWaitlist({ email: 'bot@spam.com', website: 'http://spam' }, repo);
    expect(result).toEqual({ ok: true, status: 'joined' });
    expect(repo.saved).toHaveLength(0);
  });

  it('turns a storage failure into a friendly error', async () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const repo: WaitlistRepository = { insert: async () => { throw new Error('db down'); } };
    const result = await joinWaitlist({ email: 'sam@example.ca' }, repo);
    expect(result).toMatchObject({ ok: false, status: 'error' });
    spy.mockRestore();
  });

  it('normalises emails', () => {
    expect(normalizeEmail(' A@B.CA ')).toBe('a@b.ca');
  });
});
