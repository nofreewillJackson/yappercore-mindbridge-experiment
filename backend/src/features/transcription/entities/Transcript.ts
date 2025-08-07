/**
 * Domain entity: a speech transcription.
 *
 * Represents the result of turning an audio file into text.
 * Invariants:
 * - `uuid` is a unique identifier for this transcription event
 * - `fileName` is the original display name (not a storage key)
 * - `creationDate` is when the transcription was produced
 */
export interface Transcript {
  uuid: string;
  fileName: string;
  transcriptText: string;
  creationDate: Date;
}
