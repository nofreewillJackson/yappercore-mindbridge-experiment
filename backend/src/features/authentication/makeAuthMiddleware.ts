import type { Request, Response, NextFunction } from 'express';

export type VerifyToken = (token: string) => Promise<{ userId: string } | null>;

interface Deps {
  verifyToken: VerifyToken;
}

/**
 * Auth middleware (factory)
 * - Keeps infra out of the middleware.
 * - Composition root provides the verifier.
 * Layer: adapter (inbound middleware)
 * Responsibilities:
 * - Extract Bearer token, verify with provided `verifyToken`.
 * - Attach `req.user` and continue on success; 401 on failure.
 *
 * Inputs:
 * - verifyToken: (token) => { userId } | null
 * Outputs:
 * - Express RequestHandler
 * 
 *  * Why a factory?
 * - Keeps infrastructure (Supabase, etc.) out of the middleware
 * - Composition root provides the `verifyToken` implementation
 */
 

export const makeAuthMiddleware = ({ verifyToken }: Deps) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const auth = req.headers.authorization;
    if (!auth?.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    const token = auth.split(' ')[1];
    const user = await verifyToken(token);
    if (!user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    // Side-effect: attach decoded identity so downstream handlers can use it.

    req.user = user;
    next();
  };
};
