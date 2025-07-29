export type StorageIdentifier = string;

/**
 * Refactored the audio storage interface for clarity and stronger typing
 *
 * - Renamed `AudioStorePort` -> `AudioStoragePort` for better describe its purpose
 * - Renamed method `save` -> `saveAudioFile` to better describe its action
 * - introduced `StorageIdentifier` type alias for the returned stored path
 */
export interface AudioStoragePort {
	saveAudioFile(upload: Buffer, filename: string): Promise<StorageIdentifier>;
}
