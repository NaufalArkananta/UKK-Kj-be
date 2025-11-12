import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/jwt";
import { errorResponse } from "../utils/responseHandler";

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    role: string;
  };
}

export const authMiddleware = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return errorResponse(res, "Token tidak ditemukan", 401);
    }

    const token = authHeader.split(" ")[1];
    const decoded = verifyToken(token) as { id: string; role: string };

    if (!decoded) {
      return errorResponse(res, "Token tidak valid atau kadaluarsa", 403);
    }

    req.user = decoded; // simpan data user di request
    next();
  } catch (error: any) {
    return errorResponse(res, "Autentikasi gagal", 401);
  }
};
