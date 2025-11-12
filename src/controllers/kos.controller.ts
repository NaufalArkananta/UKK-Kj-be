import { Request, Response } from "express";
import * as KosService from "../services/kost.service";
import { createdResponse, errorResponse } from "../utils/responseHandler";

export const addKosWithImages = async (req: Request, res: Response) => {
  try {
    const result = await KosService.addKosWithImages(req.body);
    return createdResponse(res, "Kos berhasil ditambahkan", result);
  } catch (error: any) {
    return errorResponse(res, error.message);
  }
};

export const showAllkos = async (req: Request, res: Response) => {
  try {
    const kosList = await KosService.showAllkos();
    return createdResponse(res, "Daftar kos berhasil diambil", kosList);
  } catch (error: any) {
    return errorResponse(res, error.message);
  }
}

export const showKosByGender = async (req: Request, res: Response) => {
  try {
    const gender = req.params.gender.toUpperCase() as "MALE" | "FEMALE" | "MIXED";
    if (!["MALE", "FEMALE", "MIXED"].includes(gender)) {
      throw new Error("Invalid gender. Must be MALE, FEMALE, or MIXED");
    }
    const kosList = await KosService.showKosByGender(gender);    
    return createdResponse(res, "Daftar kos berhasil diambil", kosList);
  } catch (error: any) {
    return errorResponse(res, error.message);
  }
}

export const showKosById = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const kos = await KosService.showKosById(id);
    return createdResponse(res, "Detail kos berhasil diambil", kos);
  } catch (error: any) {
    return errorResponse(res, error.message);
  }
}

export const updateKos = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const result = await KosService.updateKos(id, req.body);
    return createdResponse(res, "Kos berhasil diupdate", result);
  } catch (error: any) {
    return errorResponse(res, error.message);
  }
}

export const deleteKos = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const result = await KosService.deleteKos(id);
    return createdResponse(res, "Kos berhasil dihapus", result);
  } catch (error: any) {
    return errorResponse(res, error.message);
  }
}