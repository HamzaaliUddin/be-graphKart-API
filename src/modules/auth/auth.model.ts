import { Schema, model, Document, Types } from 'mongoose';
import { Role } from '../../types';

export interface IUser extends Document {
  _id: Types.ObjectId;
  name: string;
  email: string;
  password: string;
  phone?: string;
  avatar?: string;
  address?: string;
  role: Role;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    password: { type: String, required: true, minlength: 6, select: false },
    phone: { type: String, trim: true },
    avatar: { type: String, trim: true },
    address: { type: String, trim: true },
    role: { type: String, enum: ['USER', 'ADMIN'], default: 'USER', index: true },
  },
  { timestamps: true },
);

userSchema.set('toJSON', {
  virtuals: true,
  transform: (_doc, ret) => {
    const r = ret as unknown as Record<string, unknown>;
    r.id = r._id;
    delete r._id;
    delete r.__v;
    delete r.password;
    return r;
  },
});

export const UserModel = model<IUser>('User', userSchema);
