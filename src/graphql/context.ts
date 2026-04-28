import { Request, Response } from 'express';
import { GraphQLContext } from '../types';
import { extractBearer, verifyToken } from '../utils/jwt';

export const buildContext = async ({ req, res }: { req: Request; res: Response }): Promise<GraphQLContext> => {
  const token = extractBearer(req.headers.authorization);
  if (!token) {
    return { req, res, user: null, tokenPayload: null };
  }
  try {
    const payload = verifyToken(token);
    return {
      req,
      res,
      tokenPayload: payload,
      user: { id: payload.sub, role: payload.role },
    };
  } catch {
    // Invalid token → treat as anonymous; protected resolvers will reject.
    return { req, res, user: null, tokenPayload: null };
  }
};
