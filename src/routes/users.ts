// src/routes/users.ts
import { Router, Request, Response } from 'express';
import User, { IUser } from '../models/User.js'; // Note the .js extension

const router = Router();

// GET /api/users - Get all users
router.get('/', async (req: Request, res: Response): Promise<Response> => {
  try {
    const users: IUser[] = await User.find();
    return res.status(200).json(users);
  } catch (error) {
    return res.status(500).json({ error: 'Server Error' });
  }
});

// POST /api/users - Create a new user
router.post('/', async (req: Request, res: Response): Promise<Response> => {
  try {
    const { name, email } = req.body;
    const newUser: IUser = new User({ name, email });
    await newUser.save();
    return res.status(201).json(newUser);
  } catch (error: any) {
    if (error.code === 11000) {
      return res.status(400).json({ error: 'Email already exists.' });
    }
    return res.status(500).json({ error: 'Server Error' });
  }
});

export default router;