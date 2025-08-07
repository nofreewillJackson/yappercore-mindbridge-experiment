/**
 * Composition root (a.k.a. application wiring).
 *
 * Responsibilities:
 * - Build infrastructure clients (Supabase, OpenAI)
 * - Instantiate adapters (inbound/outbound), use cases, and controllers
 * - Export ready-to-mount Express routers and middlewares
 * - Define global policies like CORS
 *
 * This module contains **no business logic**. It only connects parts together.
 */
import {
  OPENAI_API_KEY,
  SUPABASE_URL,
  SUPABASE_SERVICE_KEY,
  SUPABASE_BUCKET_NAME,
  FRONTEND_URL,
} from '../env';
import type { VerifyToken } from '../features/authentication/makeAuthMiddleware';
import { makeAuthMiddleware } from '../features/authentication/makeAuthMiddleware';

import { buildTranscriptionRouter } from '../features/transcription/adapters/inbound/http/routers/buildTranscriptionRouter';
import { makeTranscribeController } from '../features/transcription/adapters/inbound/http/controllers/makeTranscribeController';
import { makeTranscribeAudio } from '../features/transcription/usecases/makeTranscribeAudio';

import { makeWhisperTranscriber } from '../features/transcription/adapters/outbound/speechRecognition/makeWhisperTranscriber.adapter';
import { makeSupabaseAudioBlobReader } from '../features/transcription/adapters/outbound/storage/makeSupabaseAudioBlobReader.adapter';

import { createClient } from '@supabase/supabase-js';
import type { CorsOptions } from 'cors';

/* ----------------------------- Adapters (out) ----------------------------- */
const whisperTranscriber = makeWhisperTranscriber({ apiKey: OPENAI_API_KEY });
const supabaseReader = makeSupabaseAudioBlobReader({
  url: SUPABASE_URL,
  serviceKey: SUPABASE_SERVICE_KEY,
  bucketName: SUPABASE_BUCKET_NAME,
});

/* -------------------------------- Use case -------------------------------- */
const transcribeUseCase = makeTranscribeAudio({
  speechRecognition: whisperTranscriber,
  audioReader: supabaseReader,
});

/* -------------------------- Controller + Router --------------------------- */
const transcribeController = makeTranscribeController({ transcribeUseCase });
export const transcriptionRouter = buildTranscriptionRouter({
  transcribeController,
});

/* ----------------------------- Auth middleware ---------------------------- */
const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY);

/**
 * Verifies a bearer token via Supabase and returns a minimal user identity.
 * Returns `null` when the token is invalid or no user exists for it.
 */
const verifyToken: VerifyToken = async (token) => {
  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data.user) return null;
  return { userId: data.user.id };
};

export const authMiddleware = makeAuthMiddleware({ verifyToken });

/* --------------------------------- CORS ---------------------------------- */
/**
 * CORS policy for browsers. Allows the deployed frontend and a localhost dev URL.
 * Non-browser clients (no `Origin` header) are allowed.
 */
const whitelist = [FRONTEND_URL, 'http://localhost:8081'];
export const corsOptions: CorsOptions = {
  origin: (origin, cb) => {
    if (!origin || whitelist.includes(origin)) cb(null, true);
    else cb(new Error('This origin is blocked by the CORS policy.'));
  },
};
