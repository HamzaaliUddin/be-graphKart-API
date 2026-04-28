import { Schema, model, Document, Types } from 'mongoose';

export interface IProduct extends Document {
  _id: Types.ObjectId;
  title: string;
  slug: string;
  description?: string;
  price: number;
  compareAtPrice?: number;
  currency: string;
  sku?: string;
  stock: number;
  images: string[];
  brand?: Types.ObjectId;
  collections: Types.ObjectId[];
  tags: string[];
  isActive: boolean;
  isFeatured: boolean;
  rating: number;
  reviewsCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const productSchema = new Schema<IProduct>(
  {
    title: { type: String, required: true, trim: true, index: true },
    slug: { type: String, required: true, lowercase: true, trim: true, unique: true, index: true },
    description: { type: String, trim: true },
    price: { type: Number, required: true, min: 0, index: true },
    compareAtPrice: { type: Number, min: 0 },
    currency: { type: String, default: 'USD', uppercase: true, trim: true },
    sku: { type: String, trim: true, index: true, sparse: true, unique: true },
    stock: { type: Number, default: 0, min: 0, index: true },
    images: { type: [String], default: [] },
    brand: { type: Schema.Types.ObjectId, ref: 'Brand', index: true },
    collections: [{ type: Schema.Types.ObjectId, ref: 'Collection', index: true }],
    tags: { type: [String], default: [], index: true },
    isActive: { type: Boolean, default: true, index: true },
    isFeatured: { type: Boolean, default: false, index: true },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewsCount: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true },
);

productSchema.index({ title: 'text', description: 'text', tags: 'text' });

productSchema.set('toJSON', {
  virtuals: true,
  transform: (_doc, ret) => {
    const r = ret as unknown as Record<string, unknown>;
    r.id = r._id;
    delete r._id;
    delete r.__v;
    return r;
  },
});

export const ProductModel = model<IProduct>('Product', productSchema);
