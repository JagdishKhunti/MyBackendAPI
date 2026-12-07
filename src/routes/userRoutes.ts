import { Router, Request, Response } from 'express';
import asyncHandler from '../middleware/asyncHandler';
import authenticate from '../middleware/authenticate';
import { NotFoundError, ValidationError } from '../errors/AppErrors';

const router = Router();

const users = [
  { id: '1', name: 'Jagdish', role: 'admin',  email: 'jagdish@example.com' },
  { id: '2', name: 'John',    role: 'viewer', email: 'john@example.com' },
];

// GET all users
router.get('/', authenticate, asyncHandler(async (req: Request, res: Response) => {
  res.json({ data: users, count: users.length });
}));

// GET user by id
router.get('/:id', authenticate, asyncHandler(async (req: Request, res: Response) => {
  const user = users.find(u => u.id === req.params.id);
  if (!user) throw new NotFoundError(`User with id ${req.params.id} not found`);
  res.json({ data: user });
}));

// POST create user
router.post('/', authenticate, asyncHandler(async (req: Request, res: Response) => {
  const { name, email, role } = req.body;
  if (!name)  throw new ValidationError('name is required');
  if (!email) throw new ValidationError('email is required');
  const newUser = { id: String(users.length + 1), name, email, role: role || 'viewer' };
  users.push(newUser);
  res.status(201).json({ data: newUser });
}));

export default router;