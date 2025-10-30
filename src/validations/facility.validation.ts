import Joi from 'joi';


export const addFacilitySchema = Joi.object({
kos_id: Joi.number().integer().required(),
name: Joi.string().min(2).required()
});


export const updateFacilitySchema = Joi.object({
name: Joi.string().min(2).required()
});