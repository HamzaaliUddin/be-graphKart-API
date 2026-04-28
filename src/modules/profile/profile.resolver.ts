import { GraphQLContext } from '../../types';
import { requireAuth } from '../../middlewares/auth.middleware';
import { validate } from '../../utils/validate';
import { profileService } from './profile.service';
import { updateProfileSchema } from './profile.validation';

export const profileResolvers = {
  Query: {
    profile: async (_parent: unknown, _args: unknown, ctx: GraphQLContext) => {
      const { user } = requireAuth(ctx);
      return profileService.getProfile(user.id);
    },
  },
  Mutation: {
    updateProfile: async (_parent: unknown, args: { input: unknown }, ctx: GraphQLContext) => {
      const { user } = requireAuth(ctx);
      const input = validate(updateProfileSchema, args.input);
      return profileService.updateProfile(user.id, input);
    },
  },
};
