import Joi from "joi";

export const figureSchemas = {
    create: {
        body: Joi.object({
            name: Joi.string()
                .required(),

            manufacturer: Joi.string()
                .required(),

            productLine: Joi.string()
                .required(),

            franchise: Joi.string()
                .required(),

            releaseYear: Joi.number()
                .integer()
                .required(),

            categoryId: Joi.string()
                .required(),
        }),
    },

    getById: {
        params: Joi.object({
            id: Joi.string()
                .required(),
        }),
    },

    update: {
        params: Joi.object({
            id: Joi.string()
                .required(),
        }),

        body: Joi.object({
            name: Joi.string()
                .optional(),

            manufacturer: Joi.string()
                .optional(),

            productLine: Joi.string()
                .optional(),

            franchise: Joi.string()
                .optional(),

            releaseYear: Joi.number()
                .integer()
                .optional(),

            categoryId: Joi.string()
                .optional(),
        }).min(1),
    },

    delete: {
        params: Joi.object({
            id: Joi.string()
                .required(),
        }),
    },
};