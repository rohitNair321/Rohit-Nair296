import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { COOKIE, type UserRole } from '../config/constants';
import { ApiError } from '../utils/ApiError';

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
}

export interface AuthenticatedRequest extends Request {
  user?: AuthUser;
}

export function verifyToken(
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization;
  const bearerToken = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : undefined;
  const cookieToken = req.cookies?.[COOKIE.TOKEN_NAME] as string | undefined;
  const token = bearerToken ?? cookieToken;

  if (!token) {
    next(ApiError.unauthorized('Authentication token required'));
    return;
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    next(new ApiError(500, 'Server auth configuration missing'));
    return;
  }

  try {
    req.user = jwt.verify(token, secret) as AuthUser;
    next();
  } catch {
    next(ApiError.unauthorized('Invalid or expired token'));
  }
}

export function requireAdmin(
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
): void {
  if (req.user?.role !== 'admin') {
    next(ApiError.forbidden('Admin access required'));
    return;
  }
  next();
}
