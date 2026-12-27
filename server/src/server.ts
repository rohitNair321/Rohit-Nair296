import 'dotenv/config';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express, { type Express } from 'express';
import helmet from 'helmet';
import { apiV1Router } from './api/v1';
import { HTTP_STATUS } from './config/constants';
import { logger } from './config/logger';
import { errorConverter, errorHandler, notFound } from './middleware/errorHandler';
import { apiLimiter } from './middleware/rateLimiter';
import { requestLogger } from './middleware/requestLogger';

const IS_DEMO = process.env.DEMO_MODE !== 'false';
const PORT = Number.parseInt(process.env.PORT ?? '3000', 10);

export const app: Express = express();

// Security & Reverse Proxy (Render-ready)
app.use(helmet());
app.set('trust proxy', 1);

const allowedOrigins = (process.env.CORS_ORIGINS ?? '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean)
  .concat([
    'http://localhost:5173',
    'http://localhost:5174',
    'http://localhost:4200',
    'http://localhost:4201',
    'https://rohitnair321.github.io',
  ]);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || IS_DEMO || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      logger.warn('CORS blocked origin', { origin });
      callback(new Error('Not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  })
);

app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded({ extended: true, limit: '16kb' }));
app.use(cookieParser());

if (process.env.NODE_ENV !== 'test') {
  app.use(requestLogger);
}

// Render Health Check (non-rate-limited)
app.get('/health', (_req, res) => {
  res.status(HTTP_STATUS.OK).json({
    success: true,
    statusCode: HTTP_STATUS.OK,
    service: 'mimas-ui-server',
    demo: IS_DEMO,
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// Versioned API
app.use('/api/v1', apiLimiter, apiV1Router);

// Error Pipeline
app.use(notFound);
app.use(errorConverter);
app.use(errorHandler);

if (require.main === module) {
  const server = app.listen(PORT, '0.0.0.0', () => {
    logger.info(`Mimas UI TS Server listening on port ${PORT} (demo=${IS_DEMO})`);
  });

  const shutdown = (signal: string) => {
    logger.info(`${signal} received — shutting down HTTP server`);
    server.close(() => process.exit(0));
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}
