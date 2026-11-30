import { NextFunction, Request, Response } from 'express';

export class AppError extends Error {
  statusCode: number;

  constructor(message: string, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
  }
}

interface PgError extends Error {
  code?: string;
}

export function notFoundHandler(req: Request, res: Response): void {
  res.status(404).json({
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ message: err.message });
    return;
  }

  const pgErr = err as PgError;
  if (pgErr.code === '22P02') {
    res.status(400).json({ message: 'Invalid ID or input format.' });
    return;
  }

  if (pgErr.code === '23502' || pgErr.code === '23514') {
    res.status(400).json({ message: 'Input violates database constraints.' });
    return;
  }

  if (pgErr.code === '23505') {
    res.status(409).json({ message: 'Duplicate record.' });
    return;
  }

  console.error(err);
  res.status(500).json({ message: 'Internal server error.' });
}
