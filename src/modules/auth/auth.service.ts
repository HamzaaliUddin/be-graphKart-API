import { UserModel, IUser } from './auth.model';
import { SignInInput, SignUpInput } from './auth.validation';
import { hashPassword, comparePassword } from '../../utils/password';
import { signToken } from '../../utils/jwt';
import { ConflictError, NotFoundError, UnauthorizedError } from '../../utils/errors';

export interface AuthPayload {
  token: string;
  user: IUser;
}

class AuthService {
  async signUp(input: SignUpInput): Promise<AuthPayload> {
    const existing = await UserModel.findOne({ email: input.email.toLowerCase() }).lean();
    if (existing) throw ConflictError('Email is already registered');

    const password = await hashPassword(input.password);
    const created = await UserModel.create({ ...input, email: input.email.toLowerCase(), password });
    const user = (await UserModel.findById(created._id)) as IUser;

    const token = signToken({ sub: user._id.toString(), role: user.role });
    return { token, user };
  }

  async signIn(input: SignInInput): Promise<AuthPayload> {
    const user = await UserModel.findOne({ email: input.email.toLowerCase() }).select('+password');
    if (!user) throw UnauthorizedError('Invalid email or password');

    const ok = await comparePassword(input.password, user.password);
    if (!ok) throw UnauthorizedError('Invalid email or password');

    const token = signToken({ sub: user._id.toString(), role: user.role });
    // Reload without password field for response
    const safeUser = (await UserModel.findById(user._id)) as IUser;
    return { token, user: safeUser };
  }

  async findById(id: string): Promise<IUser> {
    const user = await UserModel.findById(id);
    if (!user) throw NotFoundError('User not found');
    return user;
  }
}

export const authService = new AuthService();
