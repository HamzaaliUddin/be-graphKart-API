import { GraphQLContext } from '../../types';
import { requireAdmin } from '../../middlewares/auth.middleware';
import { validate } from '../../utils/validate';
import { bannerService } from './banner.service';
import { bannerFilterSchema, createBannerSchema, updateBannerSchema } from './banner.validation';
import { PaginationInput } from '../../utils/pagination';

export const bannerResolvers = {
  Query: {
    banner: (_p: unknown, { id }: { id: string }) => bannerService.findById(id),
    banners: (_p: unknown, args: { filter?: unknown; pagination?: PaginationInput | null }) => {
      const filter = args.filter ? validate(bannerFilterSchema, args.filter) : undefined;
      return bannerService.findAll(filter, args.pagination);
    },
    bannerCount: (_p: unknown, args: { filter?: unknown }) => {
      const filter = args.filter ? validate(bannerFilterSchema, args.filter) : undefined;
      return bannerService.count(filter);
    },
  },
  Mutation: {
    createBanner: (_p: unknown, args: { input: unknown }, ctx: GraphQLContext) => {
      requireAdmin(ctx);
      return bannerService.create(validate(createBannerSchema, args.input));
    },
    updateBanner: (_p: unknown, args: { id: string; input: unknown }, ctx: GraphQLContext) => {
      requireAdmin(ctx);
      return bannerService.update(args.id, validate(updateBannerSchema, args.input));
    },
    deleteBanner: (_p: unknown, args: { id: string }, ctx: GraphQLContext) => {
      requireAdmin(ctx);
      return bannerService.delete(args.id);
    },
  },
};
