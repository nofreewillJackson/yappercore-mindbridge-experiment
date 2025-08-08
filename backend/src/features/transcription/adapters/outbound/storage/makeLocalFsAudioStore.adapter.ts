/**
 * Adapter: Local filesystem store (read/write).
 *
 * Useful for local/dev setups where you want to write files to disk.
 * Implements both reader and writer ports.
 *
 * Notes:
 * - No `process.env` usage here; pass config explicitly from composition.
 * - `saveAudioFile` respects `preventOverwrite` by using the 'wx' flag.
 */
import { promises as fs } from 'fs';
import { join, basename } from 'path';
import type {
  AudioBlobReaderPort,
  StorageIdentifier,
} from '../../../ports/AudioBlobReaderPort';
import type { AudioBlobWriterPort } from '../../../ports/AudioBlobWriterPort';

interface LocalFsAudioStoreConfig {
  uploadDir?: string; // default 'uploads' folderr
  preventOverwrite?: boolean;
}

export const makeLocalFsAudioStore = (
  config: LocalFsAudioStoreConfig = {}
): AudioBlobReaderPort & AudioBlobWriterPort => {
  const targetDirectory = config.uploadDir ?? 'uploads';
  const preventOverwrite = config.preventOverwrite ?? false;

  return {
    async saveAudioFile(upload: Buffer, filename: string): Promise<StorageIdentifier> {
      await fs.mkdir(targetDirectory, { recursive: true });
      const safeFilename = basename(filename);
      const fullPath = join(targetDirectory, safeFilename);
      const flag = preventOverwrite ? 'wx' : 'w';
      await fs.writeFile(fullPath, upload, { flag });
      return fullPath;
    },

    async getAudioBuffer(storageKey: StorageIdentifier): Promise<Buffer> {
      return fs.readFile(storageKey);
    },

    async deleteAudioFile(storageKey: StorageIdentifier): Promise<void> {
      await fs.unlink(storageKey);
    },
  };
};
