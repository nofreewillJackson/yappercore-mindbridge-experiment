import { Router } from 'express';
// No longer need multer!
import type { RequestHandler } from 'express';

interface Deps {
  transcribeController: RequestHandler;
}

export const buildTranscriptionRouter = ({ transcribeController }: Deps) => {
  const router = Router();
  // The route no longer uses multer. It's a standard JSON endpoint.
  router.post('/transcribe', transcribeController);
  return router;
};
