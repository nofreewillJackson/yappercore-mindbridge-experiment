import { buildTranscriptionRouter } from '../features/transcription/routes/buildTranscriptionRouter.js';
import { makeTranscribeController } from '../features/transcription/controllers/makeTranscribeController.js';
import { makeTranscribeAudio } from '../features/transcription/usecases/makeTranscribeAudio.js';
import { whisperTranscriber } from '../adapters/ai/whisperTranscriber.adapter.js';
import { localFsAudioStore } from '../adapters/ai/storage/localFsAudioStore.adapter.js';
// ^^ create the adapters(low lvl dep)


// create use case , inject adapters
const transcribeUseCase = makeTranscribeAudio({
  stt: whisperTranscriber,
  store: localFsAudioStore,
});

// create the controller and inject the use case
const transcribeController = makeTranscribeController(transcribeUseCase);

// create the router and inject the controller
export const transcriptionRouter = buildTranscriptionRouter({
  transcribeController,
});



// used by main.ts