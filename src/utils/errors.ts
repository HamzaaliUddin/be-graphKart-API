import { GraphQLError, GraphQLErrorOptions } from 'graphql';

type ErrorCode =
  | 'BAD_USER_INPUT'
  | 'UNAUTHENTICATED'
  | 'FORBIDDEN'
  | 'NOT_FOUND'
  | 'CONFLICT'
  | 'INTERNAL_SERVER_ERROR';

const buildOptions = (code: ErrorCode, status: number, extras?: Record<string, unknown>): GraphQLErrorOptions => ({
  extensions: { code, http: { status }, ...extras },
});

export class AppError extends GraphQLError {
  constructor(message: string, code: ErrorCode = 'INTERNAL_SERVER_ERROR', status = 500, extras?: Record<string, unknown>) {
    super(message, buildOptions(code, status, extras));
  }
}

export const BadRequestError = (msg = 'Bad request', extras?: Record<string, unknown>) =>
  new AppError(msg, 'BAD_USER_INPUT', 400, extras);

export const UnauthorizedError = (msg = 'Authentication required') =>
  new AppError(msg, 'UNAUTHENTICATED', 401);

export const ForbiddenError = (msg = 'Forbidden') => new AppError(msg, 'FORBIDDEN', 403);

export const NotFoundError = (msg = 'Resource not found') => new AppError(msg, 'NOT_FOUND', 404);

export const ConflictError = (msg = 'Conflict') => new AppError(msg, 'CONFLICT', 409);
