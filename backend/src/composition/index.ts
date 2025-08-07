import {
  OPENAI_API_KEY,
  SUPABASE_URL,
  SUPABASE_SERVICE_KEY,
  SUPABASE_BUCKET_NAME,
} from '../env'; // env.ts, NOT ../..`.env`
import { buildTranscriptionRouter } from '../features/transcription/adapters/inbound/http/routers/buildTranscriptionRouter';
import { makeTranscribeController } from '../features/transcription/adapters/inbound/http/controllers/makeTranscribeController';
import { makeTranscribeAudio } from '../features/transcription/usecases/makeTranscribeAudio';
import { makeWhisperTranscriber } from '../features/transcription/adapters/outbound/speechRecognition/makeWhisperTranscriber.adapter';
import { makeSupabaseAudioStore } from '../features/transcription/adapters/outbound/storage/makeSupabaseAudioStore.adapter';
import type { AudioStoragePort } from '../features/transcription/ports/AudioStoragePort';
/* import { makeLocalFsAudioStore } from '../features/transcription/adapters/outbound/storage/makeLocalFsAudioStore.adapter'; */

//  Instantiate adapters
const whisperTranscriber = makeWhisperTranscriber({
  apiKey: OPENAI_API_KEY,
});

/* const localFsAudioStore = makeLocalFsAudioStore({
  uploadDir: 'uploads',
  preventOverwrite: true,
}); */

// Replace the local FS store with the Supabase store
const supabaseAudioStore: AudioStoragePort = makeSupabaseAudioStore({
  // Use the clean, validated variables. No more errors!
  url: SUPABASE_URL,
  serviceKey: SUPABASE_SERVICE_KEY,
  bucketName: SUPABASE_BUCKET_NAME,
});

// Dependency injection
const transcribeUseCase = makeTranscribeAudio({
  speechRecognition: whisperTranscriber,
  store: supabaseAudioStore, // Inject the new adapter
});

// The controller factory now needs to be updated to match the new use case signature
const transcribeController = makeTranscribeController({
  transcribe: transcribeUseCase,
});

//  Router
export const transcriptionRouter = buildTranscriptionRouter({
  transcribeController,
});
