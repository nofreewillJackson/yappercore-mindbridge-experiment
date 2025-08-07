// REMOVE all 'fs' and 'path' imports
import OpenAI from 'openai';
import { toFile } from 'openai/uploads'; //  <-- ADD this import
import type { SpeechRecognitionPort } from '../../../ports/SpeechRecognitionPort';

interface WhisperTranscriberConfig {
  apiKey: string;
}

// DELETE the entire 'toFsReadStream' helper function

export const makeWhisperTranscriber = (
  config: WhisperTranscriberConfig
): SpeechRecognitionPort => {
  if (!config.apiKey) {
    throw new Error('WhisperTranscriber requires a valid OpenAI API key.');
  }

  const openai = new OpenAI({ apiKey: config.apiKey });

  return {
    // UPDATE the method signature to accept a Buffer
    transcribe: async (
      audioBuffer: Buffer,
      filename: string
    ): Promise<string> => {
      try {
        // Use the 'toFile' utility to prepare the buffer for upload
        const file = await toFile(audioBuffer, filename);

        const response = await openai.audio.transcriptions.create({
          file: file, //  <-- Pass the prepared file object
          model: 'whisper-1',
        });

        return response.text;
      } catch (error) {
        console.error('Whisper API request failed.', error);
        throw new Error('Transcription service failed.', { cause: error });
      }
      // The 'finally' block for deleting the temp file is no longer needed
    },
  };
};
