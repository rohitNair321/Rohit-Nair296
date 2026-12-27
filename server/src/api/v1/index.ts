import { Router } from 'express';
import { HTTP_STATUS } from '../../config/constants';
import { demoRouter } from './demo/demo.routes';
import { feedbackRouter } from './feedback/feedback.routes';

export const apiV1Router = Router();

apiV1Router.use('/demo', demoRouter);
apiV1Router.use('/feedback', feedbackRouter);

apiV1Router.get('/health', (_req, res) => {
  res.status(HTTP_STATUS.OK).json({
    success: true,
    statusCode: HTTP_STATUS.OK,
    service: 'mimas-ui-server',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});
