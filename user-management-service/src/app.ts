// app.ts


import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import { generateSwaggerSpec } from './utils/swagger.util';
import errorMiddleware, { HttpException } from './middleware/error.middleware';
import http from 'http';


class App {
    public app: Application;
    public server: http.Server;
    public port: number;
    public apiVersion: string;

    constructor(controllers: any[], routes: { path: string, router: express.Router }[], port: number, apiVersion: string = 'v1') {
        this.app = express();
        this.server = http.createServer(this.app);
        this.port = port;
        this.apiVersion = apiVersion;

        this.initializeMiddlewares();
        this.initializeRoutes(routes);
        this.initializeSwagger(controllers);
        this.initializeErrorHandling();
    }  

    private initializeMiddlewares() {
        this.app.use(cors());
        this.app.use(express.json());
    }

    private initializeSwagger(controllers: any[]) {
        const swaggerSpec = generateSwaggerSpec(controllers);
        this.app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
    }

    private initializeRoutes(routes: { path: string, router: express.Router }[]) {
        const apiPrefix = `/api/${this.apiVersion}`;
        routes.forEach((route) => {
            if (route && route.path && route.router) {
                this.app.use(`${apiPrefix}${route.path}`, route.router);
            } else {
                console.warn(`Route at path ${route?.path} is missing a 'path' or 'router' property.`);
            }
        });
        // Default route for service welcome
        this.app.get('/', (req: Request, res: Response) => {
            res.send("Welcome to user-management service");
        });
    }


    private initializeErrorHandling() {
        // Use the centralized error handling middleware
        this.app.use(errorMiddleware);
    }

    public listen() {
        this.server.listen(this.port, () => {
            console.log(`App listening on http://localhost:${this.port}`);
        });
    }
}

export default App;
