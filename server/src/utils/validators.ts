import type { NextFunction, Request, Response } from 'express';
import Joi, { type ObjectSchema } from 'joi';
import { ApiError } from './ApiError';

export function validateBody(schema: ObjectSchema) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });
    if (error) {
      const msg = error.details.map((d) => d.message).join('; ');
      next(new ApiError(422, msg));
      return;
    }
    req.body = value;
    next();
  };
}

export const feedbackSchema = Joi.object({
  name: Joi.string().trim().min(2).max(80).required(),
  email: Joi.string().trim().email().max(120).required(),
  category: Joi.string()
    .valid('component-request', 'bug-report', 'pro-inquiry', 'general')
    .default('component-request'),
  framework: Joi.string().valid('angular', 'react', 'vue', 'html', 'other').default('angular'),
  message: Joi.string().trim().min(10).max(2000).required(),
});
