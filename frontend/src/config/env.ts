import { z } from 'zod';

const EnvSchema = z.object({
  API_BASE: z.string().url().default('http://localhost:3000'),
  SUPABASE_URL: z.string().url('A valid Supabase URL is required'),
  SUPABASE_ANON_KEY: z.string().min(1, 'A valid Supabase anon key is required'),
});

// Directly use process.env, which Expo makes available.
export const Env = EnvSchema.parse({
  API_BASE: process.env.EXPO_PUBLIC_API_BASE,
  SUPABASE_URL: process.env.EXPO_PUBLIC_SUPABASE_URL,
  SUPABASE_ANON_KEY: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
});
