import { GraphQLContext } from '../../types';
import { requireAuth } from '../../middlewares/auth.middleware';
import { validate } from '../../utils/validate';
import { cartService } from './cart.service';
import { addToCartSchema, removeFromCartSchema, updateCartItemSchema } from './cart.validation';
import { ICartItem } from './cart.model';

export const cartResolvers = {
  CartItem: {
    lineTotal: (parent: ICartItem) => parent.quantity * parent.priceAtAdd,
  },
  Cart: {
    subtotal: (parent: { items: ICartItem[] }) =>
      parent.items.reduce((sum, i) => sum + i.priceAtAdd * i.quantity, 0),
    totalQuantity: (parent: { items: ICartItem[] }) =>
      parent.items.reduce((sum, i) => sum + i.quantity, 0),
  },
  Query: {
    cart: (_p: unknown, _a: unknown, ctx: GraphQLContext) => {
      const { user } = requireAuth(ctx);
      return cartService.getCart(user.id);
    },
  },
  Mutation: {
    addToCart: (_p: unknown, args: { input: unknown }, ctx: GraphQLContext) => {
      const { user } = requireAuth(ctx);
      return cartService.addItem(user.id, validate(addToCartSchema, args.input));
    },
    updateCartItem: (_p: unknown, args: { input: unknown }, ctx: GraphQLContext) => {
      const { user } = requireAuth(ctx);
      return cartService.updateItem(user.id, validate(updateCartItemSchema, args.input));
    },
    removeFromCart: (_p: unknown, args: { input: unknown }, ctx: GraphQLContext) => {
      const { user } = requireAuth(ctx);
      return cartService.removeItem(user.id, validate(removeFromCartSchema, args.input));
    },
    clearCart: (_p: unknown, _a: unknown, ctx: GraphQLContext) => {
      const { user } = requireAuth(ctx);
      return cartService.clearCart(user.id);
    },
  },
};
