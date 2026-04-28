import { FilterQuery } from 'mongoose';
import { CollectionModel, ICollection } from './collection.model';
import { ConflictError, NotFoundError } from '../../utils/errors';
import { buildPagedResult, escapeRegex, normalizePagination, PaginatedResult, PaginationInput } from '../../utils/pagination';
import { CollectionFilter, CreateCollectionInput, UpdateCollectionInput } from './collection.validation';

class CollectionService {
  async create(input: CreateCollectionInput): Promise<ICollection> {
    const slug = input.slug.toLowerCase();
    const existing = await CollectionModel.findOne({ $or: [{ slug }, { title: input.title }] });
    if (existing) throw ConflictError('Collection with same title or slug already exists');
    return CollectionModel.create({ ...input, slug });
  }

  private buildFilter(filter?: CollectionFilter | null): FilterQuery<ICollection> {
    const q: FilterQuery<ICollection> = {};
    if (filter?.isActive !== undefined) q.isActive = filter.isActive;
    if (filter?.isFeatured !== undefined) q.isFeatured = filter.isFeatured;
    if (filter?.search) {
      const re = new RegExp(escapeRegex(filter.search), 'i');
      q.$or = [{ title: re }, { slug: re }, { description: re }];
    }
    return q;
  }

  async findAll(filter?: CollectionFilter | null, pagination?: PaginationInput | null): Promise<PaginatedResult<ICollection>> {
    const { page, limit, skip } = normalizePagination(pagination);
    const q = this.buildFilter(filter);
    const [items, total] = await Promise.all([
      CollectionModel.find(q).sort({ createdAt: -1 }).skip(skip).limit(limit),
      CollectionModel.countDocuments(q),
    ]);
    return buildPagedResult(items, total, page, limit);
  }

  async findById(id: string): Promise<ICollection> {
    const c = await CollectionModel.findById(id);
    if (!c) throw NotFoundError('Collection not found');
    return c;
  }

  async update(id: string, input: UpdateCollectionInput): Promise<ICollection> {
    const updates: UpdateCollectionInput = { ...input };
    if (input.slug) updates.slug = input.slug.toLowerCase();
    const updated = await CollectionModel.findByIdAndUpdate(id, { $set: updates }, { new: true, runValidators: true });
    if (!updated) throw NotFoundError('Collection not found');
    return updated;
  }

  async delete(id: string): Promise<boolean> {
    const result = await CollectionModel.findByIdAndDelete(id);
    if (!result) throw NotFoundError('Collection not found');
    return true;
  }

  async count(filter?: CollectionFilter | null): Promise<number> {
    return CollectionModel.countDocuments(this.buildFilter(filter));
  }
}

export const collectionService = new CollectionService();
