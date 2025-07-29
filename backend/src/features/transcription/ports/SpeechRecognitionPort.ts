import { StorageIdentifier } from "./AudioStoragePort"; 
/**
 * Imported custom type StorageIdentifier that is much more intuitive for future uses.
 */
export interface SpeechRecognitionPort{

	transcribeFromStorage(id: StorageIdentifier): Promise<string>;
}

