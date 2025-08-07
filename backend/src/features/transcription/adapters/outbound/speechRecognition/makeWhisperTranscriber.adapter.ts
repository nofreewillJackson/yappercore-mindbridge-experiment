/**
 * Adapter: OpenAI Whisper transcription.
 *
 * Converts a Node `Buffer` into a file-like object via `toFile`, then calls
 * the Whisper transcription endpoint. Returns plain text.
 *
 * Errors:
 * - Throws when the API call fails. The use case decides how to surface it.
 */
import OpenAI from 'openai';
import { toFile } from 'openai/uploads';
import type { SpeechRecognitionPort } from '../../../ports/SpeechRecognitionPort';

interface WhisperTranscriberConfig {
  apiKey: string;
}

export const makeWhisperTranscriber = (
  config: WhisperTranscriberConfig
): SpeechRecognitionPort => {
  if (!config.apiKey) {
    throw new Error('WhisperTranscriber requires a valid OpenAI API key.');
  }
  const openai = new OpenAI({ apiKey: config.apiKey });

  return {
    transcribe: async (audioBuffer: Buffer, filename: string): Promise<string> => {
      try {
        const file = await toFile(audioBuffer, filename);
        const response = await openai.audio.transcriptions.create({
          file,
          model: 'whisper-1',
        });
        return response.text;
      } catch (error) {
        console.error('Whisper API request failed.', error);
        throw new Error('Transcription service failed.', { cause: error });
      }
    },
  };
};
