import { GraphQLContext, Role } from '../types';
import { ForbiddenError, UnauthorizedError } from '../utils/errors';

export const requireAuth = (ctx: GraphQLContext): GraphQLContext & { user: NonNullable<GraphQLContext['user']> } => {
  if (!ctx.user) throw UnauthorizedError();
  return ctx as GraphQLContext & { user: NonNullable<GraphQLContext['user']> };
};

export const requireRole = (ctx: GraphQLContext, ...allowed: Role[]) => {
  const authed = requireAuth(ctx);
  if (!allowed.includes(authed.user.role)) {
    throw ForbiddenError(`Requires role: ${allowed.join(' or ')}`);
  }
  return authed;
};

export const requireAdmin = (ctx: GraphQLContext) => requireRole(ctx, 'ADMIN');
