/**
 * Port: write/delete audio blobs in storage.
 *
 * Only required in flows that accept uploads directly.
 * The current cloud-reader flow uses read-only storage.
 */
import type { StorageIdentifier } from './AudioBlobReaderPort';

export interface AudioBlobWriterPort {
  saveAudioFile(upload: Buffer, filename: string): Promise<StorageIdentifier>;
  deleteAudioFile(id: StorageIdentifier): Promise<void>;
}
