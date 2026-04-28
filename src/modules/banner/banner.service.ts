import { FilterQuery } from 'mongoose';
import { BannerModel, IBanner } from './banner.model';
import { NotFoundError } from '../../utils/errors';
import { buildPagedResult, escapeRegex, normalizePagination, PaginatedResult, PaginationInput } from '../../utils/pagination';
import { BannerFilter, CreateBannerInput, UpdateBannerInput } from './banner.validation';

class BannerService {
  async create(input: CreateBannerInput): Promise<IBanner> {
    return BannerModel.create(input);
  }

  private buildFilter(filter?: BannerFilter | null): FilterQuery<IBanner> {
    const q: FilterQuery<IBanner> = {};
    if (filter?.position) q.position = filter.position;
    if (filter?.isActive !== undefined) q.isActive = filter.isActive;
    if (filter?.search) {
      const re = new RegExp(escapeRegex(filter.search), 'i');
      q.$or = [{ title: re }, { subtitle: re }];
    }
    return q;
  }

  async findAll(filter?: BannerFilter | null, pagination?: PaginationInput | null): Promise<PaginatedResult<IBanner>> {
    const { page, limit, skip } = normalizePagination(pagination);
    const q = this.buildFilter(filter);
    const [items, total] = await Promise.all([
      BannerModel.find(q).sort({ order: 1, createdAt: -1 }).skip(skip).limit(limit),
      BannerModel.countDocuments(q),
    ]);
    return buildPagedResult(items, total, page, limit);
  }

  async findById(id: string): Promise<IBanner> {
    const banner = await BannerModel.findById(id);
    if (!banner) throw NotFoundError('Banner not found');
    return banner;
  }

  async update(id: string, input: UpdateBannerInput): Promise<IBanner> {
    const updated = await BannerModel.findByIdAndUpdate(id, { $set: input }, { new: true, runValidators: true });
    if (!updated) throw NotFoundError('Banner not found');
    return updated;
  }

  async delete(id: string): Promise<boolean> {
    const result = await BannerModel.findByIdAndDelete(id);
    if (!result) throw NotFoundError('Banner not found');
    return true;
  }

  async count(filter?: BannerFilter | null): Promise<number> {
    return BannerModel.countDocuments(this.buildFilter(filter));
  }
}

export const bannerService = new BannerService();
