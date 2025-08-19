import argon2 from 'argon2';
import UserRepository from '../repositories/user.repository';
import { IUser } from '../models/user.model';
import jwt from 'jsonwebtoken';

class UserService {
    private ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET || 'your_access_token_secret';

    public async signUp(userData: Partial<IUser>): Promise<{ message: string }> {
        try {
            const { name, email, password, role } = userData;

            // Ensure email and password are provided
            if (!email || !password || !name || !role) {
                throw new Error('all fields are required.');
            }

            // Ensure the password is at least 6 characters
            if (password.length < 6) {
                throw new Error('Password must be at least 6 characters long.');
            }

            // Check if the email already exists
            const existingUser = await UserRepository.findUserByEmail(email);
            if (existingUser) {
                throw new Error('Email already exists.');
            }

            // Hash the password
            const hashedPassword = await argon2.hash(password);

            // Create the user
            await UserRepository.createUser({ ...userData, password: hashedPassword });

            return { message: 'Profile created successfully.' };
        } catch (error) {
            // Handle errors
            throw new Error(`${error}`);
        }
    }


    public async login(email: string, password: string): Promise<{ message: string, accessToken: string, user: Partial<IUser> }> {

        // Ensure email and password are provided
        if (!email || !password) {
            throw new Error('all fields are required.');
        }

        // Find the user by email
        const user = await UserRepository.findUserByEmail(email);
        if (!user || !user.email) { // Ensure user and email exist
            throw new Error('Email not found');
        }

        // Verify the password
        const isPasswordValid = await argon2.verify(user.password, password);
        if (!isPasswordValid) {
            throw new Error('Invalid  password.');
        }

        // Generate access token
        const accessToken = await this.generateAccessToken(user.email as string, user._id as string);
        const userResponse = {
            name: user.name,
            email: user.email,
            role: user.role
        };

        return { message: 'Login successful.', accessToken, user: userResponse };
    }

    public async generateAccessToken(email: string,id: string): Promise<string> {
        const payload = { email,id };
        const accessToken = jwt.sign(payload, this.ACCESS_TOKEN_SECRET, {
            expiresIn: process.env.AccessExpiresIn, // Set expiration time for the access token
        });

        return accessToken;
    }
}

export default new UserService();
