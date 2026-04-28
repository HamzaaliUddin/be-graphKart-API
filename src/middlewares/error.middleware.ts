import { ErrorRequestHandler, RequestHandler } from 'express';
import { GraphQLFormattedError } from 'graphql';
import { logger } from '../utils/logger';
import { AppError } from '../utils/errors';

export const notFoundHandler: RequestHandler = (req, res) => {
  res.status(404).json({ error: 'Not Found', path: req.originalUrl });
};

export const expressErrorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  logger.error('Express error: %s', err?.message || err);
  if (err instanceof AppError) {
    const status = (err.extensions?.http as { status?: number })?.status ?? 500;
    res.status(status).json({ error: err.message, code: err.extensions?.code });
    return;
  }
  res.status(500).json({ error: 'Internal Server Error' });
};

export const formatGraphQLError = (formatted: GraphQLFormattedError): GraphQLFormattedError => {
  logger.error('GraphQL error: %s', formatted.message);
  if (process.env.NODE_ENV !== 'production') return formatted;
  const extensions = { ...(formatted.extensions ?? {}) };
  delete (extensions as Record<string, unknown>).stacktrace;
  return { ...formatted, extensions };
};
