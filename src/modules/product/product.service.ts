import { FilterQuery, SortOrder, Types } from 'mongoose';
import { ProductModel, IProduct } from './product.model';
import { ConflictError, NotFoundError } from '../../utils/errors';
import { buildPagedResult, escapeRegex, normalizePagination, PaginatedResult, PaginationInput } from '../../utils/pagination';
import {
  CreateProductInput,
  ProductFilter,
  ProductSort,
  UpdateProductInput,
} from './product.validation';

class ProductService {
  async create(input: CreateProductInput): Promise<IProduct> {
    const slug = input.slug.toLowerCase();
    const conflict = await ProductModel.findOne({ $or: [{ slug }, ...(input.sku ? [{ sku: input.sku }] : [])] });
    if (conflict) throw ConflictError('Product with same slug or SKU already exists');
    return ProductModel.create({ ...input, slug });
  }

  private buildFilter(filter?: ProductFilter | null): FilterQuery<IProduct> {
    const q: FilterQuery<IProduct> = {};
    if (filter?.brand) q.brand = new Types.ObjectId(filter.brand);
    if (filter?.collection) q.collections = new Types.ObjectId(filter.collection);
    if (filter?.tag) q.tags = filter.tag;
    if (filter?.isActive !== undefined) q.isActive = filter.isActive;
    if (filter?.isFeatured !== undefined) q.isFeatured = filter.isFeatured;
    if (filter?.inStock !== undefined) q.stock = filter.inStock ? { $gt: 0 } : { $lte: 0 };
    if (filter?.minPrice !== undefined || filter?.maxPrice !== undefined) {
      q.price = {};
      if (filter?.minPrice !== undefined) (q.price as Record<string, number>).$gte = filter.minPrice;
      if (filter?.maxPrice !== undefined) (q.price as Record<string, number>).$lte = filter.maxPrice;
    }
    if (filter?.search) {
      const re = new RegExp(escapeRegex(filter.search), 'i');
      q.$or = [{ title: re }, { slug: re }, { description: re }, { tags: re }, { sku: re }];
    }
    return q;
  }

  async findAll(
    filter?: ProductFilter | null,
    pagination?: PaginationInput | null,
    sort?: Partial<ProductSort> | null,
  ): Promise<PaginatedResult<IProduct>> {
    const { page, limit, skip } = normalizePagination(pagination);
    const q = this.buildFilter(filter);
    const sortField = sort?.field ?? 'createdAt';
    const sortOrder: SortOrder = sort?.order === 'ASC' ? 1 : -1;
    const [items, total] = await Promise.all([
      ProductModel.find(q)
        .populate('brand')
        .populate('collections')
        .sort({ [sortField]: sortOrder })
        .skip(skip)
        .limit(limit),
      ProductModel.countDocuments(q),
    ]);
    return buildPagedResult(items, total, page, limit);
  }

  async findById(id: string): Promise<IProduct> {
    const product = await ProductModel.findById(id).populate('brand').populate('collections');
    if (!product) throw NotFoundError('Product not found');
    return product;
  }

  async findBySlug(slug: string): Promise<IProduct> {
    const product = await ProductModel.findOne({ slug: slug.toLowerCase() })
      .populate('brand')
      .populate('collections');
    if (!product) throw NotFoundError('Product not found');
    return product;
  }

  async update(id: string, input: UpdateProductInput): Promise<IProduct> {
    const updates: UpdateProductInput = { ...input };
    if (input.slug) updates.slug = input.slug.toLowerCase();
    const updated = await ProductModel.findByIdAndUpdate(id, { $set: updates }, { new: true, runValidators: true })
      .populate('brand')
      .populate('collections');
    if (!updated) throw NotFoundError('Product not found');
    return updated;
  }

  async delete(id: string): Promise<boolean> {
    const result = await ProductModel.findByIdAndDelete(id);
    if (!result) throw NotFoundError('Product not found');
    return true;
  }

  async count(filter?: ProductFilter | null): Promise<number> {
    return ProductModel.countDocuments(this.buildFilter(filter));
  }

  async decrementStock(productId: string, qty: number): Promise<IProduct> {
    const updated = await ProductModel.findOneAndUpdate(
      { _id: productId, stock: { $gte: qty } },
      { $inc: { stock: -qty } },
      { new: true },
    );
    if (!updated) throw NotFoundError('Product not found or insufficient stock');
    return updated;
  }
}

export const productService = new ProductService();
