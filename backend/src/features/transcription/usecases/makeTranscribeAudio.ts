import crypto from 'crypto';
import type { SpeechRecognitionPort } from '../ports/SpeechRecognitionPort';
import type { AudioStoragePort } from '../ports/AudioStoragePort';
import type { Transcript } from '../entities/Transcript';

interface Deps {
  speechRecognition: SpeechRecognitionPort;
  store: AudioStoragePort;
}

export const makeTranscribeAudio = ({ speechRecognition, store }: Deps) => {
  // The function signature changes to accept the file path
  return async (filePath: string): Promise<Transcript> => {
    // 1. Extract filename from the path (e.g., "public/audio.m4a" -> "audio.m4a")
    const fileName = filePath.split('/').pop() ?? 'unknown-file';

    // 2. Fetch the audio file's data from the storage provider (Supabase)
    const audioBuffer = await store.getAudioBuffer(filePath);

    // 3. Pass the buffer to the Whisper adapter (which is already fixed!)
    const transcriptionText = await speechRecognition.transcribe(
      audioBuffer,
      fileName
    );

    return {
      uuid: crypto.randomUUID(),
      fileName,
      transcriptText: transcriptionText,
      creationDate: new Date(),
    };
  };
};
