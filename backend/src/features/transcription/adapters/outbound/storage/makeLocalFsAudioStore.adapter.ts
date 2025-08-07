import { promises as fs } from 'fs';
import { join, basename } from 'path';
import type {
  AudioStoragePort,
  StorageIdentifier,
} from '../../../ports/AudioStoragePort';

interface LocalFsAudioStoreConfig {
  uploadDir?: string;
  preventOverwrite?: boolean;
}

export const makeLocalFsAudioStore = (
  config: LocalFsAudioStoreConfig = {}
): AudioStoragePort => {
  const targetDirectory =
    config.uploadDir ?? process.env['UPLOAD_DIR'] ?? 'uploads';
  const preventOverwrite = config.preventOverwrite ?? false;

  return {
    saveAudioFile: async (
      upload: Buffer,
      filename: string
    ): Promise<StorageIdentifier> => {
      try {
        await fs.mkdir(targetDirectory, { recursive: true });
        const safeFilename = basename(filename);
        const fullPath = join(targetDirectory, safeFilename);
        const writeFlag = preventOverwrite ? 'wx' : 'w';
        await fs.writeFile(fullPath, upload, { flag: writeFlag });
        return fullPath;
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code === 'EEXIST') {
          throw new Error(
            `File "${filename}" already exists and overwriting is disabled.`
          );
        }
        console.error(`Failed to save audio file: ${filename}`, error);
        throw new Error('Audio storage failed.', { cause: error });
      }
    },

    getAudioBuffer: async (filePath: StorageIdentifier): Promise<Buffer> => {
      try {
        // Use the promises-based `fs.readFile` to get the entire file content as a buffer.
        const buffer = await fs.readFile(filePath);
        return buffer;
      } catch (error) {
        console.error(`Could not read file into buffer: ${filePath}`, error);
        throw new Error(`Storage error: failed to get buffer for ${filePath}.`);
      }
    },
  };
};
