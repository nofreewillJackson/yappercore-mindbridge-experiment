export interface SpeechToTextPort {
  transcribe(filePath: string): Promise<string>; // returns plain text
}
