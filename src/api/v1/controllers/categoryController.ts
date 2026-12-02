import { Request, Response } from "express";
import {
    createCategoryService,
    getAllCategoriesService,
    getCategoryByIdService,
    updateCategoryService,
    deleteCategoryService,
} from "../services/categoryService";

export const createCategoryController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const categoryId = await createCategoryService(req.body);

        res.status(201).json({
            message: "Category created successfully",
            categoryId,
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to create category",
            error,
        });
    }
};

export const getAllCategoriesController = async (
    _req: Request,
    res: Response
): Promise<void> => {
    try {
        const categories = await getAllCategoriesService();

        res.status(200).json(categories);
    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve categories",
            error,
        });
    }
};

export const getCategoryByIdController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const category = await getCategoryByIdService(
            req.params.id as string,
        );

        if (!category) {
            res.status(404).json({
                message: "Category not found",
            });

            return;
        }

        res.status(200).json(category);
    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve category",
            error,
        });
    }
};

export const updateCategoryController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        await updateCategoryService(
            req.params.id as string,
            req.body,
        );

        res.status(200).json({
            message: "Category updated successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to update category",
            error,
        });
    }
};

export const deleteCategoryController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        await deleteCategoryService(
            req.params.id as string,
        );

        res.status(200).json({
            message: "Category deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to delete category",
            error,
        });
    }
};