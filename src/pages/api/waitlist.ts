/**
 * POST /api/waitlist: the thin entry point. It parses the request, hands the service
 * the real repository, and turns the result into an HTTP response.
 */
import type { APIRoute } from 'astro';
import type { WaitlistRepository } from '@domain/waitlist';
import { joinWaitlist } from '@features/waitlist';
import { createSupabaseWaitlistRepository } from '@data/waitlist.repo';

export const prerender = false;

const json = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

// Connect to storage only when a valid entry actually needs saving.
const repo: WaitlistRepository = {
  insert: (entry) => createSupabaseWaitlistRepository().insert(entry),
};

export const POST: APIRoute = async ({ request }) => {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, status: 'invalid', message: 'Send the form as JSON.' }, 400);
  }

  const result = await joinWaitlist(body, repo);
  const status = result.ok ? 200 : result.status === 'invalid' ? 422 : 500;
  return json(result, status);
};
