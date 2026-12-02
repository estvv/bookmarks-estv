import type { NextFunction, Request, Response } from 'express';
import { requireSso, sso } from '../auth/sso.js';

export interface AuthRequest extends Request {
  userId?: string;
}

// Sign-in is the estv single sign-on (auth-estv): the browser sends the
// estv_session cookie, auth-estv says whose it is and whether it may open
// bookmarks. The data has a single owner: every allowed account sees it.
const check = sso('bookmarks');

export function authMiddleware(req: AuthRequest, res: Response, next: NextFunction) {
  check(req, res, (err?: unknown) => {
    if (err) return next(err);
    requireSso(req, res, () => {
      req.userId = 'user';
      next();
    });
  });
}
