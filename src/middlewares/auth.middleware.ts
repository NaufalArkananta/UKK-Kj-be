import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export const authMiddleware = (roles: Array<'OWNER' | 'SOCIETY'> = []) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader) return res.status(401).json({ message: 'No token' });

      const token = authHeader.split(' ')[1];
      const secret = process.env.JWT_SECRET || 'secret';
      const payload = jwt.verify(token, secret) as any;

      // attach user
      (req as any).user = payload;

      if (roles.length && !roles.includes(payload.role)) {
        return res.status(403).json({ message: 'Forbidden' });
      }

      next();
    } catch (err) {
      return res.status(401).json({ message: 'Invalid token' });
    }
  };
};