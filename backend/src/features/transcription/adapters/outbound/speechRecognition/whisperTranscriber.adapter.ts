import fs from 'fs';
import OpenAI from 'openai';
import { SpeechToTextPort } from '../../features/transcription/ports/SpeechRecognitionPort';

export const whisperTranscriber: SpeechToTextPort = {
  async transcribe(path) {
    const openai = new OpenAI();

    const res = await openai.audio.transcriptions.create({
      file: fs.createReadStream(path),
      model: 'whisper-1',
    });

    return res.text;
  },
};

/* pls ignore - Jackson
export const whisperTranscriber: SpeechToTextPort = {
  async transcribe(path) {
    const openai = new OpenAI();          
    const res = await openai.audio.transcriptions.create({
      file: await OpenAI.File.fromPath(path), // outdated ai slop boilerplate
      model: "whisper-1"
    });
    return res.text;
  }
};

*/
