import Lead, { ILead } from '../models/lead.model'; // Assuming user.model is the location of your Mongoose schema

class AuthRepository {
  // Create new user
  public async createUser(userData: Partial<ILead>): Promise<ILead> {
    try {
      const user = new Lead(userData);
      return await user.save();
    } catch (error) {
      console.error('Error creating user:', error);
      throw new Error('Failed to create user. Please try again later.');
    }
  }

  async findLeads(filters: Partial<ILead>, page: number, limit: number): Promise<{ leads: ILead[], total: number }> {
    const query: any = {};

    if (filters.email) query.email = new RegExp(filters.email, 'i'); // Case-insensitive search
    if (filters.phone) {
      if (Array.isArray(filters.phone)) {
        // Search for multiple phone patterns
        query.$or = filters.phone.map((phone) => ({
          phone: { $regex: `^${phone}`, $options: "i" },
        }));
      } else {
        // Search for a single phone pattern
        query.phone = { $regex: `^${filters.phone}`, $options: "i" };
      }
    }
    const total = await Lead.countDocuments(query);
    const leads = await Lead.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    return { leads, total };
  }

}

export default new AuthRepository();
