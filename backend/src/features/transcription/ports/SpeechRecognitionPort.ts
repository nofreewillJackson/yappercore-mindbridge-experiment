/* import type { Readable } from 'stream'; */
// just found out openAI SDK has toFile which negates the spooling method( Readable stream )

/**
 * Port: speech recognition engine.
 *
 * Contract:
 * - Accepts a whole audio file as a Node `Buffer` and an associated filename
 * - Returns the recognized text
 *
 * Implementations:
 * - OpenAI Whisper via the official SDK
 */
export interface SpeechRecognitionPort {
  transcribe(audioBuffer: Buffer, filename: string): Promise<string>;
}
