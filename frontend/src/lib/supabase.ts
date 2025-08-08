/**
 * Summary — Singleton Supabase client configured for this app.
 *
 * Layer: composition
 * Responsibilities:
 * - Create a single client with sensible auth settings.
 *
 * Inputs:
 * - Env.SUPABASE_URL, Env.SUPABASE_ANON_KEY.
 * Outputs:
 * - Supabase client instance for queries/auth/storage.
 * Throws:
 * - None at runtime (construction-time only).
 * Notes:
 * - Do not recreate per render; this module exports a stable instance.
 */
import { createClient } from '@supabase/supabase-js';
import { Env } from '@/config/env';

export const supabase = createClient(Env.SUPABASE_URL, Env.SUPABASE_ANON_KEY, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
  },
});
