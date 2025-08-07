/* import type { Readable } from 'stream'; */
// just found out openAI SDK has toFile which negates the spooling method

export interface SpeechRecognitionPort {
  // Change 'audioStream: Readable' to 'audioBuffer: Buffer'
  transcribe(audioBuffer: Buffer, filename: string): Promise<string>;
}
