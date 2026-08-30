import type { Request, Response } from 'express';
import { errorResponse } from '../utils/apiResponse.js';

export function notFoundMiddleware(_req: Request, res: Response) {
  return res.status(404).json(errorResponse('Route not found', 'NOT_FOUND'));
}
