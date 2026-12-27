export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
} as const;

export const RATE_LIMIT = {
  API_WINDOW_MINUTES: 15,
  API_MAX_REQUESTS: 120,
  AUTH_WINDOW_MINUTES: 15,
  AUTH_MAX_REQUESTS: 10,
  AI_WINDOW_MINUTES: 1,
  AI_MAX_REQUESTS: 10,
} as const;

export const USER_ROLES = {
  ADMIN: 'admin',
  PRO: 'pro',
  GUEST: 'guest',
} as const;

export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES];

export const COOKIE = {
  TOKEN_NAME: 'mimas_token',
  MAX_AGE_MS: 24 * 60 * 60 * 1000,
} as const;
