import { GraphQLContext } from '../../types';
import { requireAdmin } from '../../middlewares/auth.middleware';
import { validate } from '../../utils/validate';
import { productService } from './product.service';
import {
  createProductSchema,
  productFilterSchema,
  productSortSchema,
  updateProductSchema,
} from './product.validation';
import { PaginationInput } from '../../utils/pagination';

export const productResolvers = {
  Query: {
    product: (_p: unknown, { id }: { id: string }) => productService.findById(id),
    productBySlug: (_p: unknown, { slug }: { slug: string }) => productService.findBySlug(slug),
    products: (
      _p: unknown,
      args: { filter?: unknown; pagination?: PaginationInput | null; sort?: unknown },
    ) => {
      const filter = args.filter ? validate(productFilterSchema, args.filter) : undefined;
      const sort = args.sort ? validate(productSortSchema, args.sort) : undefined;
      return productService.findAll(filter, args.pagination, sort);
    },
    productCount: (_p: unknown, args: { filter?: unknown }) => {
      const filter = args.filter ? validate(productFilterSchema, args.filter) : undefined;
      return productService.count(filter);
    },
  },
  Mutation: {
    createProduct: (_p: unknown, args: { input: unknown }, ctx: GraphQLContext) => {
      requireAdmin(ctx);
      return productService.create(validate(createProductSchema, args.input));
    },
    updateProduct: (_p: unknown, args: { id: string; input: unknown }, ctx: GraphQLContext) => {
      requireAdmin(ctx);
      return productService.update(args.id, validate(updateProductSchema, args.input));
    },
    deleteProduct: (_p: unknown, args: { id: string }, ctx: GraphQLContext) => {
      requireAdmin(ctx);
      return productService.delete(args.id);
    },
  },
};
