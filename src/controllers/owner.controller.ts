import { Request, Response } from "express";
import * as AuthService from "../services/auth.service";
import { createdResponse, errorResponse } from "../utils/responseHandler";

export const registerOwner = async (req: Request, res: Response) => {
  try {
    // role otomatis di-set jadi OWNER
    const result = await AuthService.updateUserRole(req.body)
    return createdResponse(res, "Registrasi owner berhasil", result);
  } catch (error: any) {
    return errorResponse(res, error.message);
  }
};
