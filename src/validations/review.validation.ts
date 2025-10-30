import Joi from 'joi';


export const createReviewSchema = Joi.object({
kos_id: Joi.number().integer().required(),
review: Joi.string().min(3).required()
});