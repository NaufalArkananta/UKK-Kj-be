import Joi from "joi";

export const addKosSchema = Joi.object({
  name: Joi.string().min(3).max(100).required().messages({
    "string.empty": "Nama kos wajib diisi",
    "string.min": "Nama kos minimal 3 karakter",
  }),

  address: Joi.string().required().messages({
    "string.empty": "Alamat wajib diisi",
  }),

  description: Joi.string().allow(null, ""),

  pricePerMonth: Joi.number().positive().required().messages({
    "number.base": "Harga harus berupa angka",
    "number.positive": "Harga harus lebih dari 0",
  }),

  genderType: Joi.string()
    .valid("MALE", "FEMALE", "MIXED")
    .required()
    .messages({
      "any.only": "GenderType hanya boleh MALE, FEMALE, atau MIXED",
    }),

  ownerId: Joi.string().required().messages({
    "string.empty": "Owner ID wajib diisi",
  }),

  images: Joi.array()
    .items(
      Joi.object({
        url: Joi.string().uri().required().messages({
          "string.uri": "URL gambar tidak valid",
        }),
      })
    )
    .optional(),
});

export const updateKosSchema = Joi.object({
  name: Joi.string().min(3).max(100), // nama kos opsional, minimal 3 karakter
  description: Joi.string().max(500), // deskripsi opsional
  pricePerMonth: Joi.number().positive().optional().messages({
    "number.base": "Harga harus berupa angka",
    "number.positive": "Harga harus lebih dari 0",
  }),      // harga opsional, harus positif
  address: Joi.string().max(200),     // alamat opsional
  genderType: Joi.string()
    .valid("MALE", "FEMALE", "MIXED")
    .optional()
    .messages({
      "any.only": "GenderType hanya boleh MALE, FEMALE, atau MIXED",
    }), // gender opsional
  images: Joi.array().items(
    Joi.object({
      url: Joi.string().uri().required() // setiap gambar harus ada URL valid
    })
  )
});