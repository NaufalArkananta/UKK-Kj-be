import { Request, Response } from "express";
import { createdResponse, errorResponse } from "../utils/responseHandler";
import * as ReviewService from "../services/review.service";

export const GetReviewsByKosId = async (req: Request, res: Response) => {
    try {
        const kosId = req.params.kosId;
        const reviews = await ReviewService.getReviewsByKosId(kosId);
        return createdResponse(res, "Reviews retrieved successfully", reviews);
    } catch (error:any) {
        return errorResponse(res, error.message)
    }
}

export const AddReview = async (req: Request, res: Response) => {
    try {
        const { userId, kosId, comment, rating } = req.body;
        const review = await ReviewService.addReview({ userId, kosId, comment, rating });
        return createdResponse(res, "Review added successfully", review);
    } catch (error:any) {
        return errorResponse(res, error.message)
    }
}

export const AddReply = async (req: Request, res: Response) => {
    try {
        const { ownerId, reviewId, message } = req.body;
        const reply = await ReviewService.addReply({ ownerId, reviewId, message });
        return createdResponse(res, "Reply added successfully", reply);
    } catch (error:any) {
        return errorResponse(res, error.message)
    }
}

export const updateReview = async (req: Request, res: Response) => {
  try {
    const { reviewId, comment, rating, userId } = req.body; // semua dari body

    const updated = await ReviewService.updateReview({ userId, reviewId, comment, rating });
    return createdResponse(res,  "Review updated successfully", updated);
  } catch (error: any) {
    return errorResponse(res, error.message);
  }
};

export const deleteReview = async (req: Request, res: Response) => {
  try {
    const { reviewId, userId } = req.body; // userId dari body juga

    const result = await ReviewService.deleteReview(userId, reviewId);
    return createdResponse(res, "Review deleted successfully", result);
  } catch (error: any) {
    return errorResponse(res, error.message);
  }
};

export const updateReply = async (req: Request, res: Response) => {
  try {
    const { replyId, message, ownerId } = req.body;

    const updated = await ReviewService.updateReply({ ownerId, replyId, message });
    return createdResponse(res, "Reply updated successfully", updated);
  } catch (error: any) {
    return errorResponse(res, error.message);
  }
};

export const deleteReply = async (req: Request, res: Response) => {
  try {
    const { replyId, ownerId } = req.body;

    const result = await ReviewService.deleteReply(ownerId, replyId);
    return createdResponse(res, "Reply deleted successfully", result);
  } catch (error: any) {
    return errorResponse(res, error.message);
  }
};