import Joi from 'joi';

export const facilitySchema = Joi.object({
  name: Joi.string().min(3).max(100).required(),
  description: Joi.string().max(255).optional(),
  kosId: Joi.string().required()
});

export const facilityUpdateSchema = Joi.object({
  name: Joi.string().min(3).max(100).optional(),
  description: Joi.string().max(255).optional(),
});