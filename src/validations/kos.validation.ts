import Joi from "joi";

export const updateKosSchema = Joi.object({
name: Joi.string().optional(),
address: Joi.string().optional(),
price_per_month: Joi.number().integer().optional(),
gender: Joi.string().valid('male','female','all').optional(),
image_path: Joi.string().optional()
});

export const createKosSchema = Joi.object({
name: Joi.string().required(),
address: Joi.string().required(),
price_per_month: Joi.number().integer().required(),
gender: Joi.string().valid('male','female','all').required(),
image_path: Joi.string().optional()
});
