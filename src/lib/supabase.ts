import { createClient, type SupabaseClient } from '@supabase/supabase-js';

let cachedClient: SupabaseClient | null = null;

/**
 * Returns a configured Supabase client if environment variables are set,
 * or null in local preview mode before Supabase keys are added.
 */
export function getSupabaseClient(): SupabaseClient | null {
  if (cachedClient) return cachedClient;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey || url.includes('YOUR_PROJECT_ID')) {
    return null;
  }

  cachedClient = createClient(url, anonKey);
  return cachedClient;
}
