import type { NextFunction, Request, Response } from 'express';
import { HTTP_STATUS } from '../config/constants';
import { logger } from '../config/logger';
import { ApiError } from '../utils/ApiError';

export function notFound(req: Request, _res: Response, next: NextFunction): void {
  next(ApiError.notFound(`Route not found: ${req.originalUrl}`));
}

export function errorConverter(
  err: unknown,
  _req: Request,
  _res: Response,
  next: NextFunction
): void {
  if (err instanceof ApiError) {
    next(err);
    return;
  }

  const raw = err as { statusCode?: number; message?: string; stack?: string };
  const statusCode = raw?.statusCode ?? HTTP_STATUS.INTERNAL_SERVER_ERROR;
  const message = raw?.message ?? 'Internal Server Error';
  next(new ApiError(statusCode, message, false, raw?.stack ?? ''));
}

export function errorHandler(
  err: ApiError,
  req: Request,
  res: Response,
  _next: NextFunction
): void {
  const statusCode = err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR;
  const isProduction = process.env.NODE_ENV === 'production';

  const logPayload = {
    statusCode,
    message: err.message,
    method: req.method,
    url: req.originalUrl,
    ip: req.ip,
  };

  if (statusCode >= 500) {
    logger.error('Server Error', { ...logPayload, stack: err.stack });
  } else {
    logger.warn('Client Error', logPayload);
  }

  // Mask internal 500 messages in production to prevent secret/stack leakage
  const safeMessage =
    isProduction && statusCode >= 500 ? 'Internal Server Error' : err.message;

  res.status(statusCode).json({
    success: false,
    statusCode,
    message: safeMessage,
    ...(isProduction ? {} : { stack: err.stack }),
    timestamp: new Date().toISOString(),
  });
}
