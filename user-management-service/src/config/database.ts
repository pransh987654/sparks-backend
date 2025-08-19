import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Load environment variables from .env
dotenv.config();

class Database {
    private mongoURI: string;

    constructor() {
        // Ensure you pass full URI with user/pass from .env
        this.mongoURI = process.env.MONGO_URI as string;

        if (!this.mongoURI) {
            console.error('❌ MONGO_URI is not defined in environment variables');
            process.exit(1);
        }
    }

    public async connect() {
        try {
            await mongoose.connect(this.mongoURI);
            console.log('✅ MongoDB connected successfully');
        } catch (err) {
            console.error('❌ Failed to connect to MongoDB', err);
            process.exit(1);
        }
    }

    public async disconnect() {
        try {
            await mongoose.disconnect();
            console.log('✅ MongoDB disconnected successfully');
        } catch (err) {
            console.error('❌ Failed to disconnect from MongoDB', err);
        }
    }
}

export default new Database();
