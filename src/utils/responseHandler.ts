import { Response } from "express";

export const successResponse = (
  res: Response,
  message: string,
  data?: any,
  statusCode: number = 200
) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data: data || null,
  });
};

export const createdResponse = (
  res: Response,
  message: string,
  data?: any
) => {
  return res.status(201).json({
    success: true,
    message,
    data: data || null,
  });
};

export const errorResponse = (
  res: Response,
  message: string,
  statusCode: number = 400,
  errors?: any
) => {
  return res.status(statusCode).json({
    success: false,
    message,
    errors: errors || null,
  });
};

export const notFoundResponse = (res: Response, message: string) => {
  return res.status(404).json({
    success: false,
    message,
  });
};

export const unauthorizedResponse = (res: Response, message: string) => {
  return res.status(401).json({
    success: false,
    message,
  });
};

export const forbiddenResponse = (res: Response, message: string) => {
  return res.status(403).json({
    success: false,
    message,
  });
};
