import 'reflect-metadata';

export const ApiOperation = (summary: string, description?: string) => {
    return (target: any, propertyKey: string) => {
        Reflect.defineMetadata('swagger:operation', { summary, description }, target, propertyKey);
        console.log(`@ApiOperation applied on ${propertyKey}: ${summary}`);
    };
};

export const ApiParam = (name: string, type: string, required: boolean = true) => {
    return (target: any, propertyKey: string) => {
        const params = Reflect.getMetadata('swagger:params', target, propertyKey) || [];
        params.push({ name, type, required });
        Reflect.defineMetadata('swagger:params', params, target, propertyKey);
        console.log(`@ApiParam applied on ${propertyKey}: ${name}`);
    };
};

export const ApiQuery = (name: string, type: string, required: boolean = false) => {
    return (target: any, propertyKey: string) => {
        const queries = Reflect.getMetadata('swagger:queries', target, propertyKey) || [];
        queries.push({ name, type, required });
        Reflect.defineMetadata('swagger:queries', queries, target, propertyKey);
        console.log(`@ApiQuery applied on ${propertyKey}: ${name}`);
    };
};

export const ApiBody = (options: { description: string; schema: Record<string, any> }) => {
    return (target: any, propertyKey: string) => {
        Reflect.defineMetadata('swagger:body', options, target, propertyKey);
        console.log(`@ApiBody applied on ${propertyKey} with schema:`, options.schema);
    };
};

export const ApiResponse = (statusCode: number, description: string, schema?: Record<string, any>) => {
    return (target: any, propertyKey: string) => {
        const responses = Reflect.getMetadata('swagger:responses', target, propertyKey) || [];
        responses.push({ statusCode, description, schema });
        Reflect.defineMetadata('swagger:responses', responses, target, propertyKey);
        console.log(`@ApiResponse applied on ${propertyKey} with statusCode: ${statusCode}`);
    };
};

export const Get = (path: string = '') => {
    return (target: any, propertyKey: string) => {
        Reflect.defineMetadata('swagger:method', 'get', target, propertyKey);
        Reflect.defineMetadata('swagger:path', path, target, propertyKey);
        console.log(`@Get applied on ${propertyKey} with path ${path}`);
    };
};

export const Post = (path: string = '') => {
    return (target: any, propertyKey: string) => {
        Reflect.defineMetadata('swagger:method', 'post', target, propertyKey);
        Reflect.defineMetadata('swagger:path', path, target, propertyKey);
        console.log(`@Post applied on ${propertyKey} with path ${path}`);
    };
};

export const Put = (path: string = '') => {
    return (target: any, propertyKey: string) => {
        Reflect.defineMetadata('swagger:method', 'put', target, propertyKey);
        Reflect.defineMetadata('swagger:path', path, target, propertyKey);
        console.log(`@Put applied on ${propertyKey} with path ${path}`);
    };
};

export const Delete = (path: string = '') => {
    return (target: any, propertyKey: string) => {
        Reflect.defineMetadata('swagger:method', 'delete', target, propertyKey);
        Reflect.defineMetadata('swagger:path', path, target, propertyKey);
        console.log(`@Delete applied on ${propertyKey} with path ${path}`);
    };
};
