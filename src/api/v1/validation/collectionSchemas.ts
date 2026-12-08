import Joi from "joi";

export const collectionSchemas = {
    create: {
        body: Joi.object({
            userId: Joi.string()
                .required(),

            figureId: Joi.string()
                .required(),

            purchasePrice: Joi.number()
                .required(),

            purchaseDate: Joi.string()
                .required(),

            condition: Joi.string()
                .required(),

            status: Joi.string()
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
            userId: Joi.string()
                .optional(),

            figureId: Joi.string()
                .optional(),

            purchasePrice: Joi.number()
                .optional(),

            purchaseDate: Joi.string()
                .optional(),

            condition: Joi.string()
                .optional(),

            status: Joi.string()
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