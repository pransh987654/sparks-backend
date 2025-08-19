import { Schema, model, Document } from 'mongoose';

// Define the IUser interface
export interface IUser extends Document {
  name?: string;
  email?: string;
  password: string;
  role: string[]; // Role is an array of strings
}

// User schema
const userSchema = new Schema<IUser>(
  {
    name: { type: String, trim: true,required: true, },
    email: { 
      type: String, 
      required: true, 
      unique: true, 
      lowercase: true, 
      trim: true, 
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'] 
    },
    password: { type: String, required: true }, // Exclude password by default in queries
    role: { 
      type: [String], // Array of strings
      required: true,
      default: ['user'], // Default role is 'user'
    },
  },
  {
    timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' },
  }
);

// Export the User model
const User = model<IUser>('User', userSchema);
export default User;

