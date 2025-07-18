import OpenAI from "openai";
import { SpeechToTextPort } from "../../features/transcription/ports/SpeechToTextPort";

export const whisperTranscriber: SpeechToTextPort = {
  async transcribe(path) {
    const openai = new OpenAI();          // read key from env
    const res = await openai.audio.transcriptions.create({
      file: await OpenAI.File.fromPath(path),
      model: "whisper-1"
    });
    return res.text;
  }
};
// placeholder for debugging purposes

// placeholder for debugging purposes