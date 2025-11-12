import Joi from "joi";

export const registerOwnerSchema = Joi.object({
  userId: Joi.string().required().messages({
    "string.uuid": "User ID tidak valid",
    "any.required": "User ID wajib diisi",
  }),
  newRole: Joi.string().valid("SOCIETY", "OWNER")
});