import { FilterQuery } from 'mongoose';
import { BrandModel, IBrand } from './brand.model';
import { ConflictError, NotFoundError } from '../../utils/errors';
import { buildPagedResult, escapeRegex, normalizePagination, PaginatedResult, PaginationInput } from '../../utils/pagination';
import { BrandFilter, CreateBrandInput, UpdateBrandInput } from './brand.validation';

class BrandService {
  async create(input: CreateBrandInput): Promise<IBrand> {
    const slug = input.slug.toLowerCase();
    const existing = await BrandModel.findOne({ $or: [{ slug }, { name: input.name }] });
    if (existing) throw ConflictError('Brand with same name or slug already exists');
    return BrandModel.create({ ...input, slug });
  }

  private buildFilter(filter?: BrandFilter | null): FilterQuery<IBrand> {
    const q: FilterQuery<IBrand> = {};
    if (filter?.isActive !== undefined) q.isActive = filter.isActive;
    if (filter?.search) {
      const re = new RegExp(escapeRegex(filter.search), 'i');
      q.$or = [{ name: re }, { slug: re }, { description: re }];
    }
    return q;
  }

  async findAll(filter?: BrandFilter | null, pagination?: PaginationInput | null): Promise<PaginatedResult<IBrand>> {
    const { page, limit, skip } = normalizePagination(pagination);
    const q = this.buildFilter(filter);
    const [items, total] = await Promise.all([
      BrandModel.find(q).sort({ createdAt: -1 }).skip(skip).limit(limit),
      BrandModel.countDocuments(q),
    ]);
    return buildPagedResult(items, total, page, limit);
  }

  async findById(id: string): Promise<IBrand> {
    const brand = await BrandModel.findById(id);
    if (!brand) throw NotFoundError('Brand not found');
    return brand;
  }

  async update(id: string, input: UpdateBrandInput): Promise<IBrand> {
    const updates: UpdateBrandInput = { ...input };
    if (input.slug) updates.slug = input.slug.toLowerCase();
    const updated = await BrandModel.findByIdAndUpdate(id, { $set: updates }, { new: true, runValidators: true });
    if (!updated) throw NotFoundError('Brand not found');
    return updated;
  }

  async delete(id: string): Promise<boolean> {
    const result = await BrandModel.findByIdAndDelete(id);
    if (!result) throw NotFoundError('Brand not found');
    return true;
  }

  async count(filter?: BrandFilter | null): Promise<number> {
    return BrandModel.countDocuments(this.buildFilter(filter));
  }
}

export const brandService = new BrandService();
