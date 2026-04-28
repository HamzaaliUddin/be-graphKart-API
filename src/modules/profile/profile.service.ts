import { UserModel, IUser } from '../auth/auth.model';
import { NotFoundError } from '../../utils/errors';
import { UpdateProfileInput } from './profile.validation';

class ProfileService {
  async getProfile(userId: string): Promise<IUser> {
    const user = await UserModel.findById(userId);
    if (!user) throw NotFoundError('User not found');
    return user;
  }

  async updateProfile(userId: string, input: UpdateProfileInput): Promise<IUser> {
    const updated = await UserModel.findByIdAndUpdate(
      userId,
      { $set: input },
      { new: true, runValidators: true },
    );
    if (!updated) throw NotFoundError('User not found');
    return updated;
  }
}

export const profileService = new ProfileService();
