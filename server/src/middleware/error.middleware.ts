import { Request, Response, NextFunction } from 'express';

export class AppError extends Error {
  constructor(
    public readonly message: string,
    public readonly code: string,
    public readonly statusCode: number = 500
  ) {
    super(message);
    this.name = 'AppError';
  }
}
import { Prisma } from '@prisma/client';
import { errorResponse } from '../utils/apiResponse.js';
import { env } from '../config/env.js';

export const errorMiddleware = (err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('Error:', err);

  // AI-specific errors
  if (err.code === 'AI_GENERATION_FAILED' || err.code === 'AI_REGENERATION_FAILED') {
    return res
      .status(500)
      .json(
        errorResponse(
          err.message || 'AI service temporarily unavailable. Please try again.',
          err.code
        )
      );
  }

  if (err.code === 'INVALID_AI_RESPONSE') {
    return res
      .status(500)
      .json(
        errorResponse(
          'The AI generated an invalid response. Please try again.',
          'INVALID_AI_RESPONSE'
        )
      );
  }

  // Prisma errors
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    switch (err.code) {
      case 'P2002':
        return res
          .status(409)
          .json(errorResponse('A record with this value already exists', 'DUPLICATE_ERROR'));
      case 'P2025':
        return res.status(404).json(errorResponse('Record not found', 'NOT_FOUND'));
      default:
        return res.status(500).json(errorResponse('Database error', 'DATABASE_ERROR'));
    }
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    return res.status(401).json(errorResponse('Invalid or expired token', 'INVALID_TOKEN'));
  }

  // Custom errors
  if (err.statusCode) {
    return res.status(err.statusCode).json(errorResponse(err.message, err.code || 'ERROR'));
  }

  // Default error
  const message =
    env.nodeEnv === 'production' ? 'Internal server error' : err.message || 'Internal server error';

  return res.status(500).json(errorResponse(message, 'INTERNAL_ERROR'));
};
