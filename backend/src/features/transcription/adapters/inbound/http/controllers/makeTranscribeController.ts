import { z, ZodError } from 'zod';
import type { Request, Response } from 'express';
import type { Transcript } from '../../../../entities/Transcript';
// import type { makeTranscribeAudio } from '../../../../usecases/makeTranscribeAudio';
// ^ (example) Don't need, we explicitly re-define EVERY DEPENDENCIES!!
/**
 * Defines the shape of the expected JSON request body.
 * The frontend will send a request with a `filePath` property.
 */
const TranscribeRequestSchema = z.object({
  filePath: z.string().min(1, 'filePath cannot be empty.'),
});

/**
 * Defines the contract for the controller's dependency (the use case).
 * It now expects a function that takes a filePath string.
 */
interface Deps {
  transcribe: (filePath: string) => Promise<Transcript>;
}

/**
 * Creates an Express route handler for orchestrating audio transcription.
 *
 * @param {Deps} deps - An object containing the required `transcribe` use case function.
 * @returns An async Express route handler.
 */
export const makeTranscribeController = ({ transcribe }: Deps) => {
  return async function transcribeController(req: Request, res: Response) {
    try {
      // 1. Validate and parse the incoming JSON request body.
      const { filePath } = TranscribeRequestSchema.parse(req.body);

      // 2. Call the use case with the filePath.
      // The controller doesn't know or care where the file is; it just passes the identifier.
      const transcript = await transcribe(filePath);

      // 3. Return the successful result.
      return res.json(transcript);
    } catch (error) {
      if (error instanceof ZodError) {
        // Handle invalid request body errors.
        return res.status(400).json({
          error: 'Invalid request body.',
          issues: error.flatten(), // .flatten() is often more useful for frontends but it's deprecated...  fuck it it'll work.
        });
      }

      // Handle any other unexpected server-side errors.
      console.error('Transcription orchestration failed:', error);
      return res
        .status(500)
        .json({ error: 'An internal server error occurred.' });
    }
  };
};
