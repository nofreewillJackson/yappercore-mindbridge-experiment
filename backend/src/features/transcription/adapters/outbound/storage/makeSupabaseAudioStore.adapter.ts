import { createClient, SupabaseClient } from '@supabase/supabase-js';
import type {
  AudioStoragePort,
  StorageIdentifier,
} from '../../../ports/AudioStoragePort';

interface SupabaseConfig {
  url: string;
  serviceKey: string; // Use a service key for backend operations
  bucketName: string;
}

export const makeSupabaseAudioStore = (
  config: SupabaseConfig
): AudioStoragePort => {
  const supabase: SupabaseClient = createClient(config.url, config.serviceKey);

  return {
    getAudioBuffer: async (filePath: StorageIdentifier): Promise<Buffer> => {
      try {
        const { data, error } = await supabase.storage
          .from(config.bucketName)
          .download(filePath);

        if (error) {
          throw error;
        }

        // The download returns a Blob. Convert it to a Buffer for Node.js.
        const buffer = Buffer.from(await data.arrayBuffer());
        return buffer;
      } catch (error) {
        console.error(
          `Failed to download file "${filePath}" from Supabase.`,
          error
        );
        throw new Error('Audio storage download failed.', { cause: error });
      }
    },
  };
};
