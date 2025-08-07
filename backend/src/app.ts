/**
 * Express application bootstrap.
 *
 * Responsibilities:
 * - Attach global middleware (CORS policy, JSON/urlencoded parsers)
 * - Mount feature routers
 * - Export the configured `app` so tests and `src/main.ts` can start it
 *
 * This file contains **no business logic** and **no wiring** of dependencies.
 * All wiring happens in the composition root (`src/composition/index.ts`).
 */
import express from 'express';
import cors from 'cors';
import {
  transcriptionRouter,
  authMiddleware,
  corsOptions,
} from './composition';

const app = express();

/** Global middleware shared by all routes */
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/**
 * Feature routes
 *
 * - `/api/transcription/*` — transcription feature
 * - Protected by `authMiddleware` to ensure requests carry a valid user token
 */
app.use('/api/transcription', authMiddleware, transcriptionRouter);

export { app };
