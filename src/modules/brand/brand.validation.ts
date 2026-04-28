import { z } from 'zod';

export const createBrandSchema = z.object({
  name: z.string().min(1).max(120),
  slug: z.string().min(1).max(140).regex(/^[a-z0-9-]+$/i, 'Slug must be alphanumeric with dashes'),
  description: z.string().max(2000).optional(),
  logo: z.string().url().optional(),
  isActive: z.boolean().optional(),
});

export const updateBrandSchema = createBrandSchema.partial();

export const brandFilterSchema = z.object({
  search: z.string().trim().min(1).optional(),
  isActive: z.boolean().optional(),
});

export type CreateBrandInput = z.infer<typeof createBrandSchema>;
export type UpdateBrandInput = z.infer<typeof updateBrandSchema>;
export type BrandFilter = z.infer<typeof brandFilterSchema>;
