import * as categoryService from "../src/api/v1/services/categoryService";
import * as categoryRepository from "../src/api/v1/repositories/categoryRepository";

jest.mock(
    "../src/api/v1/repositories/categoryRepository",
    () => ({
        createCategory: jest.fn(),
        getAllCategories: jest.fn(),
        getCategoryById: jest.fn(),
        updateCategory: jest.fn(),
        deleteCategory: jest.fn(),
    }),
);

describe("Category Service", () => {
    it("should create a category", async () => {
        (categoryRepository.createCategory as jest.Mock)
            .mockResolvedValueOnce("category123");

        const category = {
            name: "Anime",
            description: "Anime figures and statues",
        };

        const result =
            await categoryService.createCategoryService(category);

        expect(categoryRepository.createCategory)
            .toHaveBeenCalledWith(category);

        expect(result)
            .toBe("category123");
    });

    it("should get all categories", async () => {
        const categories = [
            {
                id: "1",
                name: "Anime",
                description: "Anime figures and statues",
            },
        ];

        (categoryRepository.getAllCategories as jest.Mock)
            .mockResolvedValueOnce(categories);

        const result =
            await categoryService.getAllCategoriesService();

        expect(categoryRepository.getAllCategories)
            .toHaveBeenCalled();

        expect(result)
            .toEqual(categories);
    });
        
});