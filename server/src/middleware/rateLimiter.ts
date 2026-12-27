import rateLimit from 'express-rate-limit';
import { RATE_LIMIT } from '../config/constants';

export const apiLimiter = rateLimit({
  windowMs: RATE_LIMIT.API_WINDOW_MINUTES * 60 * 1000,
  max: RATE_LIMIT.API_MAX_REQUESTS,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    statusCode: 429,
    message: `Too many requests. Please try again after ${RATE_LIMIT.API_WINDOW_MINUTES} minutes.`,
  },
});

export const authLimiter = rateLimit({
  windowMs: RATE_LIMIT.AUTH_WINDOW_MINUTES * 60 * 1000,
  max: RATE_LIMIT.AUTH_MAX_REQUESTS,
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    statusCode: 429,
    message: 'Too many authentication attempts. Please try again later.',
  },
});
