import { Router, type Request, type Response } from 'express';
import { HTTP_STATUS } from '../../../config/constants';
import { logger } from '../../../config/logger';
import { sendSuccess } from '../../../utils/ApiResponse';
import { feedbackSchema, validateBody } from '../../../utils/validators';

export const feedbackRouter = Router();

feedbackRouter.post('/', validateBody(feedbackSchema), (req: Request, res: Response) => {
  const payload = req.body as {
    name: string;
    email: string;
    category: string;
    framework: string;
    message: string;
  };

  logger.info('Mimas UI feedback received', {
    category: payload.category,
    framework: payload.framework,
  });

  sendSuccess(
    res,
    {
      receivedAt: new Date().toISOString(),
      category: payload.category,
      framework: payload.framework,
    },
    'Feedback submitted successfully. Thank you for helping shape Mimas UI!',
    HTTP_STATUS.CREATED
  );
});
