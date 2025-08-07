import dotenv from 'dotenv';
import path from 'path';
import { z } from 'zod';

/**
 * Load ../.env relative to the compiled file
 * __dirname is always available in CommonJS output,
 * so no import.meta gymnastics are needed.
 */
dotenv.config({ path: path.join(__dirname, '..', '.env') });

/* ------------------------------------------------------------------ */
/* Zod schema                                                          */
/* ------------------------------------------------------------------ */

const envSchema = z.object({
  PORT: z.string().regex(/^\d+$/, 'PORT must be a number'),
  OPENAI_API_KEY: z.string().min(1, 'OPENAI_API_KEY is required'),

  SUPABASE_URL: z.string().url('SUPABASE_URL must be a valid URL'),
  SUPABASE_SERVICE_KEY: z.string().min(1, 'SUPABASE_SERVICE_KEY is required'),
  SUPABASE_BUCKET_NAME: z.string().min(1, 'SUPABASE_BUCKET_NAME is required'),

  FRONTEND_URL: z.string().url('FRONTEND_URL must be a valid URL'),
});

/* ------------------------------------------------------------------ */
/* Parse & export strongly-typed env vars                              */
/* ------------------------------------------------------------------ */

const env = envSchema.parse(process.env);

export const PORT                = Number(env.PORT);
export const OPENAI_API_KEY      = env.OPENAI_API_KEY;

export const SUPABASE_URL        = env.SUPABASE_URL;
export const SUPABASE_SERVICE_KEY= env.SUPABASE_SERVICE_KEY;
export const SUPABASE_BUCKET_NAME= env.SUPABASE_BUCKET_NAME;

export const FRONTEND_URL        = env.FRONTEND_URL;
