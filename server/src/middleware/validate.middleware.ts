import type { Request, Response, NextFunction } from 'express';
import type { ZodSchema } from 'zod';
import { errorResponse } from '../utils/apiResponse.js';
import { AppError } from './error.middleware.js';

export function validateBody(schema: ZodSchema) {
  return (req: Request, _res: Response, next: NextFunction) => {
    try {
      const validated = schema.parse(req.body);
      req.body = validated;
      next();
    } catch (error: unknown) {
      if (error instanceof Error && 'errors' in error) {
        const errors = (error as { errors: Array<{ message: string }> }).errors;
        const message = errors[0]?.message || 'Validation failed';
        throw new AppError(message, 'VALIDATION_ERROR', 422);
      }
      throw new AppError('Validation failed', 'VALIDATION_ERROR', 422);
    }
  };
}
