import User, { IUser } from '../models/user.model';

class UserRepository {

  async createUser(userData: Partial<IUser>): Promise<IUser> {
    try {
      return await User.create(userData);
    } catch (error) {
      console.error('Error creating user:', error);
      throw new Error('Failed to create user. Please try again later.');
    }
  }

  async findUserByEmail(email: string): Promise<IUser | null> {
    try {
      return await User.findOne({ email }).select('+password');
    } catch (error) {
      console.error('Error finding user by email:', error);
      throw new Error('Failed to find user. Please try again later.');
    }
  }

}

export default new UserRepository();