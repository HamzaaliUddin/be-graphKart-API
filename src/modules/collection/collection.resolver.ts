import { GraphQLContext } from '../../types';
import { requireAdmin } from '../../middlewares/auth.middleware';
import { validate } from '../../utils/validate';
import { collectionService } from './collection.service';
import { collectionFilterSchema, createCollectionSchema, updateCollectionSchema } from './collection.validation';
import { PaginationInput } from '../../utils/pagination';

export const collectionResolvers = {
  Query: {
    collection: (_p: unknown, { id }: { id: string }) => collectionService.findById(id),
    collections: (_p: unknown, args: { filter?: unknown; pagination?: PaginationInput | null }) => {
      const filter = args.filter ? validate(collectionFilterSchema, args.filter) : undefined;
      return collectionService.findAll(filter, args.pagination);
    },
    collectionCount: (_p: unknown, args: { filter?: unknown }) => {
      const filter = args.filter ? validate(collectionFilterSchema, args.filter) : undefined;
      return collectionService.count(filter);
    },
  },
  Mutation: {
    createCollection: (_p: unknown, args: { input: unknown }, ctx: GraphQLContext) => {
      requireAdmin(ctx);
      return collectionService.create(validate(createCollectionSchema, args.input));
    },
    updateCollection: (_p: unknown, args: { id: string; input: unknown }, ctx: GraphQLContext) => {
      requireAdmin(ctx);
      return collectionService.update(args.id, validate(updateCollectionSchema, args.input));
    },
    deleteCollection: (_p: unknown, args: { id: string }, ctx: GraphQLContext) => {
      requireAdmin(ctx);
      return collectionService.delete(args.id);
    },
  },
};
