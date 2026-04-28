import { rootTypeDefs, rootResolvers } from './root.schema';
import { authTypeDefs } from '../modules/auth/auth.schema';
import { authResolvers } from '../modules/auth/auth.resolver';
import { profileTypeDefs } from '../modules/profile/profile.schema';
import { profileResolvers } from '../modules/profile/profile.resolver';
import { brandTypeDefs } from '../modules/brand/brand.schema';
import { brandResolvers } from '../modules/brand/brand.resolver';
import { collectionTypeDefs } from '../modules/collection/collection.schema';
import { collectionResolvers } from '../modules/collection/collection.resolver';
import { bannerTypeDefs } from '../modules/banner/banner.schema';
import { bannerResolvers } from '../modules/banner/banner.resolver';
import { productTypeDefs } from '../modules/product/product.schema';
import { productResolvers } from '../modules/product/product.resolver';
import { cartTypeDefs } from '../modules/cart/cart.schema';
import { cartResolvers } from '../modules/cart/cart.resolver';

export const typeDefs = [
  rootTypeDefs,
  authTypeDefs,
  profileTypeDefs,
  brandTypeDefs,
  collectionTypeDefs,
  bannerTypeDefs,
  productTypeDefs,
  cartTypeDefs,
];

const mergeResolvers = (...sources: Array<Record<string, unknown>>) => {
  const merged: Record<string, Record<string, unknown>> = {};
  for (const src of sources) {
    for (const [type, fields] of Object.entries(src)) {
      if (typeof fields !== 'object' || fields === null) continue;
      merged[type] = { ...(merged[type] ?? {}), ...(fields as Record<string, unknown>) };
    }
  }
  return merged;
};

export const resolvers = mergeResolvers(
  rootResolvers,
  authResolvers,
  profileResolvers,
  brandResolvers,
  collectionResolvers,
  bannerResolvers,
  productResolvers,
  cartResolvers,
);
