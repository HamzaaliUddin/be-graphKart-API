import { Types } from 'mongoose';
import { CartModel, ICart } from './cart.model';
import { ProductModel } from '../product/product.model';
import { BadRequestError, NotFoundError } from '../../utils/errors';
import { AddToCartInput, RemoveFromCartInput, UpdateCartItemInput } from './cart.validation';

class CartService {
  private async getOrCreateCart(userId: string): Promise<ICart> {
    const userObjId = new Types.ObjectId(userId);
    let cart = await CartModel.findOne({ user: userObjId });
    if (!cart) cart = await CartModel.create({ user: userObjId, items: [] });
    return cart;
  }

  private async populated(cart: ICart): Promise<ICart> {
    return cart.populate({ path: 'items.product' });
  }

  async getCart(userId: string): Promise<ICart> {
    const cart = await this.getOrCreateCart(userId);
    return this.populated(cart);
  }

  async addItem(userId: string, input: AddToCartInput): Promise<ICart> {
    const product = await ProductModel.findById(input.productId);
    if (!product) throw NotFoundError('Product not found');
    if (!product.isActive) throw BadRequestError('Product is not available');
    if (product.stock < input.quantity) throw BadRequestError('Insufficient stock');

    const cart = await this.getOrCreateCart(userId);
    const existing = cart.items.find((i) => i.product.toString() === input.productId);

    if (existing) {
      const newQty = existing.quantity + input.quantity;
      if (product.stock < newQty) throw BadRequestError('Insufficient stock for combined quantity');
      existing.quantity = newQty;
    } else {
      cart.items.push({
        product: new Types.ObjectId(input.productId),
        quantity: input.quantity,
        priceAtAdd: product.price,
        addedAt: new Date(),
      } as ICart['items'][number]);
    }

    await cart.save();
    return this.populated(cart);
  }

  async updateItem(userId: string, input: UpdateCartItemInput): Promise<ICart> {
    const cart = await this.getOrCreateCart(userId);
    const item = cart.items.find((i) => i.product.toString() === input.productId);
    if (!item) throw NotFoundError('Item not in cart');

    const product = await ProductModel.findById(input.productId);
    if (!product) throw NotFoundError('Product not found');
    if (product.stock < input.quantity) throw BadRequestError('Insufficient stock');

    item.quantity = input.quantity;
    await cart.save();
    return this.populated(cart);
  }

  async removeItem(userId: string, input: RemoveFromCartInput): Promise<ICart> {
    const cart = await this.getOrCreateCart(userId);
    const before = cart.items.length;
    cart.items = cart.items.filter((i) => i.product.toString() !== input.productId) as ICart['items'];
    if (cart.items.length === before) throw NotFoundError('Item not in cart');
    await cart.save();
    return this.populated(cart);
  }

  async clearCart(userId: string): Promise<ICart> {
    const cart = await this.getOrCreateCart(userId);
    cart.items.splice(0, cart.items.length);
    await cart.save();
    return this.populated(cart);
  }
}

export const cartService = new CartService();
