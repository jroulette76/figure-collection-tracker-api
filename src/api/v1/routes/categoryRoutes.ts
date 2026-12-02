import { Router } from "express";
import {
    createCategoryController,
    getAllCategoriesController,
    getCategoryByIdController,
} from "../controllers/categoryController";

const router = Router();

router.post("/", createCategoryController);

router.get("/", getAllCategoriesController);

router.get("/:id", getCategoryByIdController);

export default router;
