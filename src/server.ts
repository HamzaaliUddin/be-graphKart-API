import { createApp } from './app';
import { connectDatabase, disconnectDatabase } from './config/database';
import { env } from './config/env';
import { logger } from './utils/logger';

const bootstrap = async (): Promise<void> => {
  await connectDatabase();
  const { httpServer } = await createApp();

  await new Promise<void>((resolve) => httpServer.listen({ port: env.PORT }, resolve));
  logger.info(`🚀 GraphKart API ready at http://localhost:${env.PORT}${env.GRAPHQL_PATH}`);
  logger.info(`💚 Health check at http://localhost:${env.PORT}/health`);

  const shutdown = async (signal: string) => {
    logger.info(`Received ${signal}, shutting down gracefully...`);
    httpServer.close(() => logger.info('HTTP server closed'));
    await disconnectDatabase();
    process.exit(0);
  };

  process.on('SIGINT', () => void shutdown('SIGINT'));
  process.on('SIGTERM', () => void shutdown('SIGTERM'));
};

bootstrap().catch((err) => {
  logger.error('Fatal startup error', err);
  process.exit(1);
});
