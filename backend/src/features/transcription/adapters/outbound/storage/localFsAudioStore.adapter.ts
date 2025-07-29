import { promises as fs } from 'fs';
import { join } from 'path';
import { AudioStorePort } from '../../../features/transcription/ports/AudioStoragePort';

export const localFsAudioStore: AudioStorePort = {
  async save(buf, filename) {
    const dir = process.env['UPLOAD_DIR'] ?? 'uploads';
    await fs.mkdir(dir, { recursive: true });
    const full = join(dir, filename);
    await fs.writeFile(full, buf);
    return full;
  },
};
