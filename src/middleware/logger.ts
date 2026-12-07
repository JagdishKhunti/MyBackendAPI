import { Request, Response, NextFunction } from 'express';

function logger(req: Request, res: Response, next: NextFunction) {
    /** A middleware function that logs the HTTP method, URL, status code, and response time for each request. */
    const start = Date.now();

    // Listen for the 'finish' event on the response object, which is emitted when the response has been sent to the client
    res.on('finish', () => {
        /** Calculate the response time */
        const duration = Date.now() - start;
        
        /** Log the request details */
        console.log(`${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`);
    });
    
    // Call the next middleware function in the stack
    next();
}

// Export the logger function as the default export of this module
export default logger;