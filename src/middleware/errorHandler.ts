import { Request, Response, NextFunction } from 'express';

export interface HttpError extends Error {
  status?: number;
  details?: unknown;
}

export function notFoundHandler(req: Request, res: Response, next: NextFunction) {
  const error: HttpError = new Error(`Not found: ${req.method} ${req.originalUrl}`);
  error.status = 404;
  next(error);
}

export function errorHandler(err: HttpError, req: Request, res: Response, next: NextFunction) {
  const status = err.status && Number.isInteger(err.status) ? err.status : 500;
  const response: Record<string, unknown> = {
    success: false,
    message: err.message || 'Internal Server Error',
  };

  if (err.details) {
    response.details = err.details;
  }

  if (process.env.NODE_ENV !== 'production' && err.stack) {
    response.stack = err.stack;
  }

  res.status(status).json(response);
}
