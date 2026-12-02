import { Category } from "../models/Category";
import {
    createCategory,
    getAllCategories,
    getCategoryById,
    updateCategory,
    deleteCategory,
} from "../repositories/categoryRepository";

export const createCategoryService = async (
    category: Category
): Promise<string> => {
    return await createCategory(category);
};

export const getAllCategoriesService = async (): Promise<Category[]> => {
    return await getAllCategories();
};

export const getCategoryByIdService = async (
    id: string
): Promise<Category | null> => {
    return await getCategoryById(id);
};

export const updateCategoryService = async (
    id: string,
    category: Category
): Promise<void> => {
    await updateCategory(id, category);
};

export const deleteCategoryService = async (
    id: string
): Promise<void> => {
    await deleteCategory(id);
};
