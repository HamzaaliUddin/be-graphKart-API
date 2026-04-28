import { z } from 'zod';

export const bannerPositionEnum = z.enum(['HOME_TOP', 'HOME_MIDDLE', 'CATEGORY', 'SIDEBAR', 'FOOTER']);

export const createBannerSchema = z.object({
  title: z.string().min(1).max(150),
  subtitle: z.string().max(300).optional(),
  image: z.string().url(),
  link: z.string().url().optional(),
  position: bannerPositionEnum.optional(),
  order: z.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
  startsAt: z.coerce.date().optional(),
  endsAt: z.coerce.date().optional(),
});

export const updateBannerSchema = createBannerSchema.partial();

export const bannerFilterSchema = z.object({
  search: z.string().trim().min(1).optional(),
  position: bannerPositionEnum.optional(),
  isActive: z.boolean().optional(),
});

export type CreateBannerInput = z.infer<typeof createBannerSchema>;
export type UpdateBannerInput = z.infer<typeof updateBannerSchema>;
export type BannerFilter = z.infer<typeof bannerFilterSchema>;
