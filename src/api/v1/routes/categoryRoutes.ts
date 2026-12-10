import { Router } from "express";
import * as categoryController from "../controllers/categoryController";
import { validateRequest } from "../middleware/validate";
import { categorySchemas } from "../validation/categorySchemas";

const router = Router();

router.post(
    "/",
    validateRequest(categorySchemas.create),
    categoryController.createCategoryController,
);

router.get("/", categoryController.getAllCategoriesController);

router.get(
    "/:id",
    validateRequest(categorySchemas.getById),
    categoryController.getCategoryByIdController,
);

router.put(
    "/:id",
    validateRequest(categorySchemas.update),
    categoryController.updateCategoryController,
);

router.delete(
    "/:id",
    validateRequest(categorySchemas.delete),
    categoryController.deleteCategoryController,
);

export default router;
