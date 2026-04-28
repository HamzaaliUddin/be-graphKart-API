import { Schema, model, Document, Types } from 'mongoose';

export type BannerPosition = 'HOME_TOP' | 'HOME_MIDDLE' | 'CATEGORY' | 'SIDEBAR' | 'FOOTER';

export interface IBanner extends Document {
  _id: Types.ObjectId;
  title: string;
  subtitle?: string;
  image: string;
  link?: string;
  position: BannerPosition;
  order: number;
  isActive: boolean;
  startsAt?: Date;
  endsAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const bannerSchema = new Schema<IBanner>(
  {
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, trim: true },
    image: { type: String, required: true, trim: true },
    link: { type: String, trim: true },
    position: {
      type: String,
      enum: ['HOME_TOP', 'HOME_MIDDLE', 'CATEGORY', 'SIDEBAR', 'FOOTER'],
      default: 'HOME_TOP',
      index: true,
    },
    order: { type: Number, default: 0, index: true },
    isActive: { type: Boolean, default: true, index: true },
    startsAt: { type: Date },
    endsAt: { type: Date },
  },
  { timestamps: true },
);

bannerSchema.set('toJSON', {
  virtuals: true,
  transform: (_doc, ret) => {
    const r = ret as unknown as Record<string, unknown>;
    r.id = r._id;
    delete r._id;
    delete r.__v;
    return r;
  },
});

export const BannerModel = model<IBanner>('Banner', bannerSchema);
