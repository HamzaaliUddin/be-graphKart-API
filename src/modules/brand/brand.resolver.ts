import { GraphQLContext } from '../../types';
import { requireAdmin } from '../../middlewares/auth.middleware';
import { validate } from '../../utils/validate';
import { brandService } from './brand.service';
import { brandFilterSchema, createBrandSchema, updateBrandSchema } from './brand.validation';
import { PaginationInput } from '../../utils/pagination';

export const brandResolvers = {
  Query: {
    brand: (_p: unknown, { id }: { id: string }) => brandService.findById(id),
    brands: (_p: unknown, args: { filter?: unknown; pagination?: PaginationInput | null }) => {
      const filter = args.filter ? validate(brandFilterSchema, args.filter) : undefined;
      return brandService.findAll(filter, args.pagination);
    },
    brandCount: (_p: unknown, args: { filter?: unknown }) => {
      const filter = args.filter ? validate(brandFilterSchema, args.filter) : undefined;
      return brandService.count(filter);
    },
  },
  Mutation: {
    createBrand: (_p: unknown, args: { input: unknown }, ctx: GraphQLContext) => {
      requireAdmin(ctx);
      return brandService.create(validate(createBrandSchema, args.input));
    },
    updateBrand: (_p: unknown, args: { id: string; input: unknown }, ctx: GraphQLContext) => {
      requireAdmin(ctx);
      return brandService.update(args.id, validate(updateBrandSchema, args.input));
    },
    deleteBrand: (_p: unknown, args: { id: string }, ctx: GraphQLContext) => {
      requireAdmin(ctx);
      return brandService.delete(args.id);
    },
  },
};
