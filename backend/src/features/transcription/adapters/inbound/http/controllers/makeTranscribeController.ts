/**
 * HTTP controller: JSON `{ filePath }` → `Transcript`.
 *
 * Responsibilities:
 * - Validate the request body (Zod)
 * - Invoke the use case
 * - Map domain errors to HTTP responses
 *
 * Status codes:
 * - 200: Success
 * - 400: Bad request (validation error)
 * - 500: Unexpected server error
 */
import { z, ZodError } from 'zod';
import type { Request, Response } from 'express';
import type { Transcript } from '../../../../entities/Transcript';

export interface TranscribeRequestDTO { filePath: string; }
export type TranscribeResponseDTO = Transcript;

const TranscribeRequestSchema = z.object({
  filePath: z.string().min(1, 'filePath cannot be empty.'),
});

interface Deps {
  transcribeUseCase: {
    transcribe(filePath: string): Promise<Transcript>;
  };
}

export const makeTranscribeController = ({ transcribeUseCase }: Deps) => {
  return async function transcribeController(req: Request, res: Response) {
    try {
      const { filePath } = TranscribeRequestSchema.parse(req.body);
      const result = await transcribeUseCase.transcribe(filePath);
      const response: TranscribeResponseDTO = result;
      return res.json(response);
    } catch (err) {
      if (err instanceof ZodError) {
        return res
          .status(400)
          .json({ error: 'Invalid request body.', issues: err.flatten() });
      }
      console.error('Transcription orchestration failed:', err);
      return res.status(500).json({ error: 'Internal server error.' });
    }
  };
};
