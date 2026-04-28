import { Types } from 'mongoose';
import { z } from 'zod';

const objectId = z
  .string()
  .refine((v) => Types.ObjectId.isValid(v), { message: 'Invalid ObjectId' });

export const createProductSchema = z.object({
  title: z.string().min(1).max(200),
  slug: z.string().min(1).max(220).regex(/^[a-z0-9-]+$/i),
  description: z.string().max(5000).optional(),
  price: z.number().nonnegative(),
  compareAtPrice: z.number().nonnegative().optional(),
  currency: z.string().length(3).optional(),
  sku: z.string().max(80).optional(),
  stock: z.number().int().nonnegative().optional(),
  images: z.array(z.string().url()).optional(),
  brand: objectId.optional(),
  collections: z.array(objectId).optional(),
  tags: z.array(z.string().min(1).max(40)).optional(),
  isActive: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
});

export const updateProductSchema = createProductSchema.partial();

export const productSortField = z.enum(['createdAt', 'price', 'title', 'rating', 'stock']);

export const productFilterSchema = z.object({
  search: z.string().trim().min(1).optional(),
  brand: objectId.optional(),
  collection: objectId.optional(),
  tag: z.string().min(1).optional(),
  minPrice: z.number().nonnegative().optional(),
  maxPrice: z.number().nonnegative().optional(),
  inStock: z.boolean().optional(),
  isActive: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
});

export const productSortSchema = z.object({
  field: productSortField.default('createdAt'),
  order: z.enum(['ASC', 'DESC']).default('DESC'),
});

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
export type ProductFilter = z.infer<typeof productFilterSchema>;
export type ProductSort = z.infer<typeof productSortSchema>;
