import { Request, Response, NextFunction } from 'express';
import { AppError, NotFoundError, ValidationError, UnauthorisedError, ForbiddenError } from '../errors/AppErrors';

// This middleware function handles errors that occur during request processing in an Express application
function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
    // Log the error for debugging purposes
    console.error(`[Error] ${err.name}: ${err.message}`); 
    
    // Check if the error is an instance of AppError
    if (err instanceof AppError) {
        // If it is, send a response with the appropriate status code and error message
        return res.status(err.statusCode).json({ error: err.message });
    }

    // If the error is not an instance of AppError, send a generic internal server error response
    return res.status(500).json({ error: 'Internal Server Error' });
}

// Export the errorHandler function as the default export of this module
export default errorHandler;