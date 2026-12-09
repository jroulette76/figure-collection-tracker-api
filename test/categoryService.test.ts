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
      
    it("should get a category by id", async () => {
        const category = {
            id: "1",
            name: "Anime",
            description: "Anime figures and statues",
        };

        (categoryRepository.getCategoryById as jest.Mock)
            .mockResolvedValueOnce(category);

        const result =
            await categoryService.getCategoryByIdService("1");

        expect(categoryRepository.getCategoryById)
            .toHaveBeenCalledWith("1");

        expect(result)
            .toEqual(category);
    });

    it("should update a category", async () => {
        const category = {
            name: "Updated Anime",
            description: "Updated anime figures and statues",
        };

        (categoryRepository.updateCategory as jest.Mock)
            .mockResolvedValueOnce(true);

        const result =
            await categoryService.updateCategoryService(
                "1",
                category,
            );

        expect(categoryRepository.updateCategory)
            .toHaveBeenCalledWith(
                "1",
                category,
            );

        expect(result)
            .toBe(true);
    });

    it("should delete a category", async () => {
        (categoryRepository.deleteCategory as jest.Mock)
            .mockResolvedValueOnce(true);

        const result =
            await categoryService.deleteCategoryService("1");

        expect(categoryRepository.deleteCategory)
            .toHaveBeenCalledWith("1");

        expect(result)
            .toBe(true);
    });
});