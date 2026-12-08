import { Category } from "../models/Category";
import * as categoryRepository from "../repositories/categoryRepository";

export const createCategoryService = async (
    category: Category
): Promise<string> => {
    return await categoryRepository.createCategory(category);
};

export const getAllCategoriesService = async (): Promise<Category[]> => {
    return await categoryRepository.getAllCategories();
};

export const getCategoryByIdService = async (
    id: string
): Promise<Category | null> => {
    return await categoryRepository.getCategoryById(id);
};

export const updateCategoryService = async (
    id: string,
    category: Category
): Promise<boolean> => {
    return await categoryRepository.updateCategory(id, category);
};

export const deleteCategoryService = async (
    id: string
): Promise<boolean> => {
    return await categoryRepository.deleteCategory(id);
};
