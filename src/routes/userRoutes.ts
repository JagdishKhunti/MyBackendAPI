import { Router, Request, Response } from 'express';
import asyncHandler from '../middleware/asyncHandler';
import authenticate from '../middleware/authenticate';
import { UserService } from '../services/userService';
import { UserRepository } from '../repositories/userRepository';

const router = Router();

// Create an instance of UserService with a UserRepository
const userService = new UserService(new UserRepository());

// Route to get all users
router.get(
    '/',
    authenticate,
    asyncHandler(async (req: Request, res: Response) => {
        /** Get all users using the UserService and return them in the response. */  
        const users = await userService.getAllUsers();
      
        res.json({ data: users, count: users.length });
    })
);

// Route to get a user by ID
router.get(
    '/:id',
    authenticate,
    asyncHandler(async (req: Request, res: Response) => {
        /** Get a user by ID using the UserService and return it in the response. */
        const user = await userService.getUserById(Number(req.params.id));
        
        res.json({ data: user });
    })
);


// Route to create a new user
router.post(
    '/',
    authenticate,
    asyncHandler(async (req: Request, res: Response) => {
        /** Create a new user using the UserService and return it in the response. */
        const user = await userService.createUser(req.body);
        
        res.status(201).json({ data: user });
    })
);

// Route to update a user by ID
router.put(
    '/:id',
    authenticate,
    asyncHandler(async (req: Request, res: Response) => {
        /** Update a user by ID using the UserService and return the updated user in the response. */
        const user = await userService.updateUser(Number(req.params.id), req.body);
        
        res.json({ data: user });
    })
);


// Route to delete a user by ID
router.delete(
    '/:id',
    authenticate,
    asyncHandler(async (req: Request, res: Response) => {
        /** Delete a user by ID using the UserService. */
        await userService.deleteUser(Number(req.params.id));
        
        res.status(204).send();
    })
);

export default router;
