import { Request, Response, NextFunction } from 'express';

/** A middleware to handle asynchronous route handlers */
const asyncHandler = (fn: Function) => 
    // Return a new function that wraps the original function and catches any errors
    (req: Request, res: Response, next: NextFunction) => {
        // Call the original function and catch any errors, passing them to the next middleware
        Promise.resolve(fn(req, res, next)).catch(next);
    };

// Export the asyncHandler function as the default export of this module
export default asyncHandler; 