import { Types } from 'mongoose';
import { z } from 'zod';

const objectId = z
  .string()
  .refine((v) => Types.ObjectId.isValid(v), { message: 'Invalid ObjectId' });

export const addToCartSchema = z.object({
  productId: objectId,
  quantity: z.number().int().positive().max(999),
});

export const updateCartItemSchema = z.object({
  productId: objectId,
  quantity: z.number().int().positive().max(999),
});

export const removeFromCartSchema = z.object({
  productId: objectId,
});

export type AddToCartInput = z.infer<typeof addToCartSchema>;
export type UpdateCartItemInput = z.infer<typeof updateCartItemSchema>;
export type RemoveFromCartInput = z.infer<typeof removeFromCartSchema>;
