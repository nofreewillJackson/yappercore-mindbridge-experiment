// /home/temp/dev/repos/NoteNino/backend/src/features/transcription/ports/AudioStoragePort.ts
export type StorageIdentifier = string;

export interface AudioStoragePort {
  // This is the key method for our cloud-native use case.
  getAudioBuffer(id: StorageIdentifier): Promise<Buffer>;

  // This method is for our cleanup step. Make it optional.
  deleteAudioFile?(id: StorageIdentifier): Promise<void>;

  // This method is for the legacy local flow. Make it optional.
  saveAudioFile?(upload: Buffer, filename: string): Promise<StorageIdentifier>;
}