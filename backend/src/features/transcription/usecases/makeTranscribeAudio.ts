import { SpeechToTextPort } from '../ports/SpeechRecognitionPort';
import { AudioStorePort } from '../ports/AudioStoragePort';
import { Transcript } from '../entities/Transcript';

interface Deps {
  stt: SpeechToTextPort;
  store: AudioStorePort;
}

export const makeTranscribeAudio = ({ stt, store }: Deps) =>
  async function transcribe(
    upload: Buffer,
    filename: string
  ): Promise<Transcript> {
    const storedPath = await store.save(upload, filename);
    const text = await stt.transcribe(storedPath);

    return {
      id: crypto.randomUUID(),
      filename,
      text,
      createdAt: new Date(),
    };
  };
