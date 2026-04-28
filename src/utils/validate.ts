import { ZodSchema } from 'zod';
import { BadRequestError } from './errors';

export const validate = <T>(schema: ZodSchema<T>, data: unknown): T => {
  const result = schema.safeParse(data);
  if (!result.success) {
    const fieldErrors = result.error.flatten().fieldErrors;
    throw BadRequestError('Validation failed', { fieldErrors });
  }
  return result.data;
};
