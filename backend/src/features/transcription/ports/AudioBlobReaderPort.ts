/**
 * Port: read raw audio bytes from storage.
 *
 * Implementations:
 * - Supabase Storage (cloud)
 * - Local filesystem (dev)
 *
 * `StorageIdentifier` is an opaque key for the storage provider
 * (e.g., "userId/123-file.m4a" in Supabase).
 */
export type StorageIdentifier = string;

export interface AudioBlobReaderPort {
  getAudioBuffer(id: StorageIdentifier): Promise<Buffer>;
}
