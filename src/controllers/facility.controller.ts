import { Request, Response } from 'express';
import * as FacilityService from "../services/facility.service";
import { createdResponse, errorResponse } from '../utils/responseHandler';

export const addFacility = async (req: Request, res: Response) => {
  try {
    const facility = await FacilityService.addFacility(req.body);
    return createdResponse(res, "Facility added successfully", facility);
  } catch (error: any) {
    return errorResponse(res, error.message);
  }
};

export const updateFacility = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const facility = await FacilityService.updateFacility(id, req.body);
    return createdResponse(res, "Facility updated successfully", facility);
  } catch (error: any) {
    return errorResponse(res, error.message);
  }
};

export const deleteFacility = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const facility = await FacilityService.deleteFacility(id);
    return createdResponse(res, "Facility deleted successfully", facility);
  } catch (error: any) {
    return errorResponse(res, error.message);
  }
}

export const listFacilitiesByKos = async (req: Request, res: Response) => {
  try {
    const kosId = req.params.kosId;
    const facilities = await FacilityService.listFacilitiesByKos(kosId);
    return createdResponse(res, "Facilities retrieved successfully", facilities);
  } catch (error: any) {
    return errorResponse(res, error.message);
  }
}