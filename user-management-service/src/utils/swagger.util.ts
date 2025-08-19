export const generateSwaggerSpec = (controllers: any[]): any => {
    const paths: Record<string, any> = {};

    controllers.forEach((ControllerClass) => {
        const instance = new ControllerClass();
        const basePath = Reflect.getMetadata('basePath', ControllerClass) || '';
        console.info(`Processing controller: ${ControllerClass.name}, base path: ${basePath}`);

        const prototype = Object.getPrototypeOf(instance);
        for (const key of Object.getOwnPropertyNames(prototype)) {
            if (key === 'constructor') continue; // Skip constructor

            const operation = Reflect.getMetadata('swagger:operation', prototype, key);
            const params = Reflect.getMetadata('swagger:params', prototype, key) || [];
            const queries = Reflect.getMetadata('swagger:queries', prototype, key) || [];
            const body = Reflect.getMetadata('swagger:body', prototype, key);
            const method = Reflect.getMetadata('swagger:method', prototype, key);
            const routePath = Reflect.getMetadata('swagger:path', prototype, key);
            const responses = Reflect.getMetadata('swagger:responses', prototype, key) || [];

            if (!operation || !method || routePath === undefined) continue;

            const fullPath = `${basePath}${routePath}`;
            paths[fullPath] = paths[fullPath] || {};

            // Map parameters to Swagger format
            const parameters = [
                ...params.map((param: any) => ({
                    name: param.name,
                    in: 'path',
                    required: param.required,
                    schema: { type: param.type }
                })),
                ...queries.map((query: any) => ({
                    name: query.name,
                    in: 'query',
                    required: query.required,
                    schema: { type: query.type }
                }))
            ];

            // Map request body
            const requestBody = body
                ? {
                      description: body.description,
                      content: {
                          'application/json': {
                              schema: body.schema
                          }
                      }
                  }
                : undefined;

            // Map responses to Swagger format
            const responseObj = responses.reduce((acc: any, response: any) => {
                acc[response.statusCode] = {
                    description: response.description,
                    content: response.schema
                        ? { 'application/json': { schema: response.schema } }
                        : undefined
                };
                return acc;
            }, {});

            paths[fullPath][method] = {
                summary: operation.summary,
                description: operation.description,
                parameters,
                requestBody,
                responses: responseObj
            };
        }
    });

    console.info('Swagger Paths:', JSON.stringify(paths, null, 2));

    return {
        openapi: '3.0.0',
        info: {
            title: 'API Documentation',
            version: '1.0.0',
            description: 'API Documentation generated using decorators'
        },
        servers: [
            { url: 'http://localhost:3000', description: 'Local server' }
        ],
        paths
    };
};
