// /home/temp/dev/repos/NoteNino/backend/src/app.ts

import express from 'express';
import cors from 'cors';
import { transcriptionRouter } from './composition/index.js';
import { authMiddleware } from './features/authentication/auth.middleware.js';
import { FRONTEND_URL } from './env.js';

const app = express();

// === 1. GLOBAL MIDDLEWARE SETUP ===

// THIS IS THE FIX: The `origin` function now has explicit TypeScript types
// for its parameters, which resolves the 'implicitly has an any type' error.
const corsOptions: cors.CorsOptions = {
  origin: (
    origin: string | undefined,
    callback: (err: Error | null, allow?: boolean) => void
  ) => {
    // The `whitelist` array holds the specific WEB ADDRESSES that are allowed to talk to your backend.
    const whitelist = [
      FRONTEND_URL,           // For your deployed website
      'http://localhost:8081' // For local web browser testing
    ];

    // This logic allows requests to pass if:
    // 1. They have NO origin (like from a mobile app or a tool like Postman/curl).
    // 2. Their origin IS present in the whitelist.
    if (!origin || whitelist.indexOf(origin) !== -1) {
      callback(null, true); // Success: No error, allow the request.
    } else {
      // If the origin exists but is NOT in the whitelist, reject it.
      callback(new Error('This origin is blocked by the CORS policy.'));
    }
  },
};

app.use(cors(corsOptions));

// Body parsers to read JSON from requests.
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// === 2. ROUTE DEFINITIONS ===

// Protect the transcription route with the authentication middleware.
app.use('/api/transcription', authMiddleware, transcriptionRouter);

export { app };