// src/server.ts

import App from './app';
import dotenv from 'dotenv';
import AuthController from './controllers/lead.controller';
import database from './config/database';
import { authRoutes } from './routes/lead.routes';
import { userRoutes } from './routes/user.routes';


dotenv.config();

const PORT = process.env.PORT || 3000;

(async () => {
    // Connect to the database
    await database.connect();

    // Initialize the application with the correct controller instance
    const controllers = [AuthController, ];
    const routes = [authRoutes, userRoutes];
    const app = new App(controllers, routes, Number(PORT));

    // Start the server
    app.listen();
})();


// Handle graceful shutdown
process.on('SIGINT', async () => {
    console.log('\nGracefully shutting down');
    // await database.disconnect();
    process.exit(0);
});

process.on('SIGTERM', async () => {
    console.log('\nTerminating');
    // await database.disconnect();
    process.exit(0);
});