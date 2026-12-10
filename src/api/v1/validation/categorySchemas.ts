import Joi from "joi";

export const categorySchemas = {
    create: {
        body: Joi.object({
            name: Joi.string()
                .required(),

            description: Joi.string()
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

            description: Joi.string()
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