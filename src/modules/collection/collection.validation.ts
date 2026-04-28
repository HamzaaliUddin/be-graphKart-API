import { z } from 'zod';

export const createCollectionSchema = z.object({
  title: z.string().min(1).max(150),
  slug: z.string().min(1).max(160).regex(/^[a-z0-9-]+$/i),
  description: z.string().max(2000).optional(),
  image: z.string().url().optional(),
  isFeatured: z.boolean().optional(),
  isActive: z.boolean().optional(),
});

export const updateCollectionSchema = createCollectionSchema.partial();

export const collectionFilterSchema = z.object({
  search: z.string().trim().min(1).optional(),
  isFeatured: z.boolean().optional(),
  isActive: z.boolean().optional(),
});

export type CreateCollectionInput = z.infer<typeof createCollectionSchema>;
export type UpdateCollectionInput = z.infer<typeof updateCollectionSchema>;
export type CollectionFilter = z.infer<typeof collectionFilterSchema>;
