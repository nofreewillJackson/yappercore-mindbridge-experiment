/**
 * Use case: Transcribe audio from a storage key.
 *
 * Steps:
 * 1) Read bytes for `filePath` from the storage reader
 * 2) Send the bytes to the speech recognition port
 * 3) Return a typed `Transcript` entity
 *
 * Notes:
 * - `filePath` is a storage identifier (e.g., a Supabase object key)
 * - `fileName` is derived for display; if you prefer explicitness,
 *   pass an `originalFileName` from the client instead
 */
import crypto from 'crypto';
import type { SpeechRecognitionPort } from '../ports/SpeechRecognitionPort';
import type { AudioBlobReaderPort } from '../ports/AudioBlobReaderPort';
import type { Transcript } from '../entities/Transcript';

interface Deps {
  speechRecognition: SpeechRecognitionPort;
  audioReader: AudioBlobReaderPort;
}

export const makeTranscribeAudio = ({
  speechRecognition,
  audioReader,
}: Deps) => {
  return {
    /**
     * Orchestrates the transcription for a stored audio object.
     *
     * @param filePath - storage key or path (e.g., "user/ts/clip.m4a")
     * @returns a `Transcript` representing the recognized text
     * @throws Error when storage download or recognition fails
     */
    transcribe: async (filePath: string): Promise<Transcript> => {
      const fileName = filePath.split('/').pop() ?? 'unknown-file';
      const audioBuffer = await audioReader.getAudioBuffer(filePath);
      const transcriptText = await speechRecognition.transcribe(
        audioBuffer,
        fileName
      );

      return {
        uuid: crypto.randomUUID(),
        fileName,
        transcriptText,
        creationDate: new Date(),
      };
    },
  };
};
