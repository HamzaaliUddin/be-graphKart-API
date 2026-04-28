import { Request, Response } from 'express';
import { TokenPayload } from '../utils/jwt';

export type Role = 'USER' | 'ADMIN';

export interface AuthUser {
  id: string;
  role: Role;
}

export interface GraphQLContext {
  req: Request;
  res: Response;
  user: AuthUser | null;
  tokenPayload: TokenPayload | null;
}

export interface SortInput {
  field: string;
  order: 'ASC' | 'DESC';
}
