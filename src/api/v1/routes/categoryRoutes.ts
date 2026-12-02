import { Router } from "express";
import {
    createCategoryController,
    getAllCategoriesController,
    getCategoryByIdController,
    updateCategoryController,
} from "../controllers/categoryController";

const router = Router();

router.post("/", createCategoryController);

router.get("/", getAllCategoriesController);

router.get("/:id", getCategoryByIdController);

router.put("/:id", updateCategoryController);

export default router;
