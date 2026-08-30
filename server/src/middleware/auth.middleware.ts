import type { Request, Response, NextFunction } from 'express';
import { extractTokenFromHeader, verifyToken } from '../utils/jwt.js';
import { errorResponse } from '../utils/apiResponse.js';

declare global {
  namespace Express {
    interface Request {
      user?: {
        userId: string;
      };
    }
  }
}

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
  try {
    const token = extractTokenFromHeader(req.headers.authorization);

    if (!token) {
      return res.status(401).json(errorResponse('Unauthorized', 'UNAUTHORIZED'));
    }

    const payload = verifyToken(token);
    req.user = { userId: payload.userId };
    next();
  } catch (_error) {
    return res.status(401).json(errorResponse('Invalid or expired token', 'INVALID_TOKEN'));
  }
}
