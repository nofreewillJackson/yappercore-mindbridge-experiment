/**
 * Summary — Route shim that maps /home to the Transcription feature screen.
 *
 * Layer: app
 * Responsibilities:
 * - Keep routing declarative by re-exporting the feature screen.
 *
 * Inputs:
 * - HomeScreen component from features/transcription.
 * Outputs:
 * - A concrete screen in the tab navigator.
 * Throws:
 * - None.
 * Notes:
 * - Keep zero logic here to preserve clean routing boundaries.
 */
import { HomeScreen } from '@/features/transcription/routes/Home';
export default HomeScreen;
