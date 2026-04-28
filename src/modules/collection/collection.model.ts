import { Schema, model, Document, Types } from 'mongoose';

export interface ICollection extends Document {
  _id: Types.ObjectId;
  title: string;
  slug: string;
  description?: string;
  image?: string;
  isFeatured: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const collectionSchema = new Schema<ICollection>(
  {
    title: { type: String, required: true, trim: true, unique: true, index: true },
    slug: { type: String, required: true, lowercase: true, trim: true, unique: true, index: true },
    description: { type: String, trim: true },
    image: { type: String, trim: true },
    isFeatured: { type: Boolean, default: false, index: true },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true },
);

collectionSchema.set('toJSON', {
  virtuals: true,
  transform: (_doc, ret) => {
    const r = ret as unknown as Record<string, unknown>;
    r.id = r._id;
    delete r._id;
    delete r.__v;
    return r;
  },
});

export const CollectionModel = model<ICollection>('Collection', collectionSchema);
