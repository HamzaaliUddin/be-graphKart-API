import { GraphQLContext } from '../../types';
import { requireAuth } from '../../middlewares/auth.middleware';
import { validate } from '../../utils/validate';
import { authService } from './auth.service';
import { signInSchema, signUpSchema } from './auth.validation';

export const authResolvers = {
  Query: {
    me: async (_parent: unknown, _args: unknown, ctx: GraphQLContext) => {
      const { user } = requireAuth(ctx);
      return authService.findById(user.id);
    },
  },
  Mutation: {
    signUp: async (_parent: unknown, args: { input: unknown }) => {
      const input = validate(signUpSchema, args.input);
      return authService.signUp(input);
    },
    signIn: async (_parent: unknown, args: { input: unknown }) => {
      const input = validate(signInSchema, args.input);
      return authService.signIn(input);
    },
  },
};
