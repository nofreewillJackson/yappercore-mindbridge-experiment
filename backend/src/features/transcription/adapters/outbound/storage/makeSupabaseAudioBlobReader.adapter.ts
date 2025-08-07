/**
 * Adapter: Supabase Storage (read-only).
 *
 * Downloads an object by key from the configured bucket and returns its bytes
 * as a Node `Buffer`. Used by the cloud-reader flow (client uploads → server reads).
 */

import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type {
  AudioBlobReaderPort,
  StorageIdentifier,
} from '../../../ports/AudioBlobReaderPort';


interface SupabaseConfig {
  url: string;
  serviceKey: string;
  bucketName: string;
}

/**
 * Supabase reader: downloads audio to Buffer.
 */
export const makeSupabaseAudioBlobReader = (
  config: SupabaseConfig
): AudioBlobReaderPort => {
  const supabase: SupabaseClient = createClient(config.url, config.serviceKey);

  return {
    getAudioBuffer: async (filePath: StorageIdentifier): Promise<Buffer> => {
      const { data, error } = await supabase.storage
        .from(config.bucketName)
        .download(filePath);
      if (error)
        throw new Error(
          `Supabase download failed for "${filePath}": ${error.message}`
        );
      return Buffer.from(await data.arrayBuffer());
    },
  };
};
