import express, { Application } from 'express';
import http from 'http';
import cors from 'cors';
import helmet from 'helmet';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';
import { ApolloServerPluginLandingPageLocalDefault } from '@apollo/server/plugin/landingPage/default';
import { ApolloServerPluginLandingPageDisabled } from '@apollo/server/plugin/disabled';
import { typeDefs, resolvers } from './graphql/schema';
import { buildContext } from './graphql/context';
import { GraphQLContext } from './types';
import { env } from './config/env';
import { apiRateLimiter } from './middlewares/rateLimit.middleware';
import { expressErrorHandler, formatGraphQLError, notFoundHandler } from './middlewares/error.middleware';

export interface CreatedApp {
  app: Application;
  httpServer: http.Server;
  apolloServer: ApolloServer<GraphQLContext>;
}

export const createApp = async (): Promise<CreatedApp> => {
  const app = express();
  const httpServer = http.createServer(app);

  app.use(
    helmet({
      contentSecurityPolicy: env.NODE_ENV === 'production' ? undefined : false,
      crossOriginEmbedderPolicy: false,
    }),
  );
  app.use(cors({ origin: env.CORS_ORIGIN === '*' ? true : env.CORS_ORIGIN.split(',').map((s) => s.trim()) }));
  app.use(express.json({ limit: '1mb' }));
  app.use(apiRateLimiter);

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok', service: 'graphkart-api', env: env.NODE_ENV });
  });

  const apolloServer = new ApolloServer<GraphQLContext>({
    typeDefs,
    resolvers,
    introspection: env.GRAPHQL_INTROSPECTION,
    formatError: formatGraphQLError,
    plugins: [
      ApolloServerPluginDrainHttpServer({ httpServer }),
      env.NODE_ENV === 'production'
        ? ApolloServerPluginLandingPageDisabled()
        : ApolloServerPluginLandingPageLocalDefault({ embed: true }),
    ],
  });

  await apolloServer.start();

  app.use(
    env.GRAPHQL_PATH,
    expressMiddleware(apolloServer, {
      context: async ({ req, res }) => buildContext({ req, res }),
    }),
  );

  app.use(notFoundHandler);
  app.use(expressErrorHandler);

  return { app, httpServer, apolloServer };
};
