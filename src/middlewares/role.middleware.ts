import { Response, NextFunction } from "express";
import { AuthenticatedRequest } from "./auth.middleware";
import { errorResponse } from "../utils/responseHandler";

export const authorizeRoles = (...allowedRoles: string[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return errorResponse(res, "User tidak terautentikasi", 401);
    }

    if (!allowedRoles.includes(req.user.role)) {
      return errorResponse(res, "Akses ditolak, role tidak diizinkan", 403);
    }

    next();
  };
};
