import { Request, Response, NextFunction, ErrorRequestHandler } from 'express';
import mongoose from 'mongoose';

export class HttpException extends Error {
    public status: number;
    public message: string;
    public details?: any;

    constructor(status: number, message: string, details?: any) {
        super(message);
        this.status = status;
        this.message = message;
        this.details = details;
    }
}

const errorMiddleware: ErrorRequestHandler = (error: HttpException, req: Request, res: Response, next: NextFunction): void => {
    const status = error.status || 400;
    const message = error.message || 'Something went wrong';

    // Handle Mongoose-specific errors
    if (error instanceof mongoose.Error.ValidationError) {
        res.status(400).json({
            status: 400,
            error: 'Validation Error',
            message: 'Invalid data provided',
            details: formatMongooseValidationError(error),
        });
        return;
    }

    if (error instanceof mongoose.Error.CastError) {
        res.status(400).json({
            status: 400,
            error: 'Cast Error',
            message: `Invalid ${error.path}: ${error.value}`,
        });
        return;
    }

    if (error instanceof mongoose.Error.DocumentNotFoundError) {
        res.status(404).json({
            status: 404,
            error: 'Document Not Found',
            message: 'The requested resource was not found',
        });
        return;
    }

    if (error instanceof mongoose.Error.DivergentArrayError) {
        res.status(500).json({
            status: 500,
            error: 'Divergent Array Error',
            message: 'Conflicting modifications detected in an array',
        });
        return;
    }

    console.error(`[Error] ${status}: ${message}`, error.details || error);

    res.status(status).json({
        status,
        error: error.constructor.name || 'InternalServerError',
        message,
        details: error.details || null,
    });
};

const formatMongooseValidationError = (error: mongoose.Error.ValidationError) => {
    return Object.keys(error.errors).map((field) => {
        const fieldError = error.errors[field];
        const errorType = fieldError.kind; // Check the error type, e.g., 'required', 'min', 'max', etc.

        return {
            field,
            message: fieldError.message,
            type: errorType, // Include the type of validation error
            value: fieldError.value, // The invalid value provided
        };
    });
};

export default errorMiddleware;
