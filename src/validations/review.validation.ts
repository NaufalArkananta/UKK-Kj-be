import Joi from 'joi';

export const addReviewSchema = Joi.object({
  userId: Joi.string().required(),
  kosId: Joi.string().required(),
  comment: Joi.string().min(10).max(500).required(),
  rating: Joi.number().min(1).max(5).optional()
});

export const UpdateReviewSchema = Joi.object({
  userId: Joi.string().optional(),
  reviewId: Joi.string().optional(),
  comment: Joi.string().min(10).max(500).optional(),
  rating: Joi.number().min(1).max(5).optional()
});

export const DeleteReviewSchema = Joi.object({
  userId: Joi.string().required(),
  reviewId: Joi.string().required(),
});

export const addReplySchema = Joi.object({
  ownerId: Joi.string().required(),
  reviewId: Joi.string().required(),
  message: Joi.string().min(5).max(300).required()
});

export const updateReplySchema = Joi.object({
  ownerId: Joi.string().optional(),
  replyId: Joi.string().optional(),
  message: Joi.string().min(5).max(300).optional()
});

export const deleteReplySchema = Joi.object({
  ownerId: Joi.string().required(),
  replyId: Joi.string().required(),
});