/** Creates the server-side Supabase client. The only file that knows how to reach Supabase. */
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { getServerEnv } from '@lib/env';

let client: SupabaseClient | undefined;

export function getSupabase(): SupabaseClient {
  if (client) return client;
  const env = getServerEnv();
  client = createClient(env.SUPABASE_URL, env.SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return client;
}
