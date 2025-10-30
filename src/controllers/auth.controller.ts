import { Request, Response } from 'express';
import { prisma } from '../prismaClient';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, phone, password, role } = req.body;
    if (!email || !password || !name) return res.status(400).json({ message: 'Missing' });

    const hashed = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({ data: { name, email, phone, password: hashed, role: role?.toUpperCase() || 'SOCIETY' } });
    return res.json({ user });
  } catch (err: any) {
    return res.status(500).json({ message: err.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Missing' });

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(404).json({ message: 'User not found' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    const secret = process.env.JWT_SECRET || 'secret';
    const token = jwt.sign({ id: user.id, role: user.role }, secret, { expiresIn: '7d' });

    return res.json({ token });
  } catch (err: any) {
    return res.status(500).json({ message: err.message });
  }
};