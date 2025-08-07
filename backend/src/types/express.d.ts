/**
 * Express Request augmentation
 *
 * Adds a minimal `user` identity to `Request`, so code can do `req.user?.userId`
 * without resorting to `any` casts. Set by the auth middleware on success.
 */

import 'express-serve-static-core';

declare module 'express-serve-static-core' {
  interface Request {
    user?: { userId: string };
  }
}

/* so req.user is real, not `any` */
