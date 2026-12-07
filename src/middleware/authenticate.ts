import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { UnauthorisedError } from '../errors/AppErrors';

/** A middleware function to authenticate requests using JWT tokens */
declare global {
    // Extend the Express Request interface to include a 'user' property
    namespace Express {
        // Extend the Request interface to include a 'user' property
        interface Request {
            // The 'user' property can hold any type of data, but you can replace 'any' with a more specific type if you have one
            user?: any; 
        }
    }
}
function authenticate(req: Request, res: Response, next: NextFunction) {   
    /** Extract the authorization header */
    const authHeader = req.headers.authorization;

    /** Check if the authorization header is present and starts with 'Bearer ' */
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        // If the authorization header is missing or does not start with 'Bearer ', return an UnauthorisedError
        return next(new UnauthorisedError('No token provided'));
    }

    /** Extract the token from the authorization header */
    const token = authHeader.replace('Bearer ', '');

    /** Verify the token using the secret key */
    try {
        /** Verify the token using the secret key */
        const payload = jwt.verify(token, process.env.JWT_SECRET as string);
        
        // Attach the payload to the request object for later use
        req.user = payload; 
        
        // Call the next middleware function in the stack
        next();
    } catch (error) {
        // If the token is invalid or expired, return an UnauthorisedError
        return next(new UnauthorisedError('Invalid or expired token'));
    }
}

// Export the authenticate function as the default export of this module
export default authenticate;
