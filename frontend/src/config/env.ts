import { z } from 'zod';

const EnvSchema = z.object({
  API_BASE: z.string().url().default('http://localhost:3000'),
  SUPABASE_URL: z.string().url('A valid Supabase URL is required'),
  SUPABASE_ANON_KEY: z.string().min(1, 'A valid Supabase anon key is required'),
});

/**
 * Summary — Parse/validate Expo public env and expose a typed config.
 *
 * Layer: app
 * Responsibilities:
 * - Enforce presence and shape of EXPO_PUBLIC_* values.
 * - Provide a single, validated Env object.
 *
 * Inputs:
 * - process.env injected by Expo.
 * Outputs:
 * - Env { API_BASE, SUPABASE_URL, SUPABASE_ANON_KEY }.
 * Throws:
 * - ZodError on missing/invalid configuration.
 * Notes:
 * - All consumers should import from here; never read process.env directly.
 */
export const Env = EnvSchema.parse({
  API_BASE: process.env.EXPO_PUBLIC_API_BASE,
  SUPABASE_URL: process.env.EXPO_PUBLIC_SUPABASE_URL,
  SUPABASE_ANON_KEY: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
});
