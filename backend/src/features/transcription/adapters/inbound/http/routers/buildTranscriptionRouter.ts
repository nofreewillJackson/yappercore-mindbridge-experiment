/**
 * Router builder for the transcription HTTP endpoints.
 *
 * Keeps the router testable and decoupled from global state.
 * The controller is injected, so it can be mocked in tests.
 */
import { Router } from 'express';
import type { RequestHandler } from 'express';

interface Deps {
  transcribeController: RequestHandler;
}

export const buildTranscriptionRouter = ({ transcribeController }: Deps) => {
  const router = Router();

  /** POST /api/transcription/transcribe — start a transcription job */
  router.post('/transcribe', transcribeController);

  return router;
};
