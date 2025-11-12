import { Request, Response } from "express";
import * as AuthService from "../services/auth.service";
import { successResponse, createdResponse, errorResponse } from "../utils/responseHandler";

export const register = async (req: Request, res: Response) => {
  try {
    const result = await AuthService.registerUser(req.body);
    return createdResponse(res, "Registrasi berhasil", result);
  } catch (error: any) {
    return errorResponse(res, error.message);
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const result = await AuthService.loginUser(req.body);
    return successResponse(res, "Login berhasil", result);
  } catch (error: any) {
    return errorResponse(res, error.message);
  }
};
