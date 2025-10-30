import Joi from 'joi';


export const createBookingSchema = Joi.object({
kos_id: Joi.number().integer().required(),
start_date: Joi.date().required(),
end_date: Joi.date().greater(Joi.ref('start_date')).required()
});