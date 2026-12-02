import { Router } from "express";
import { createFigureController, getAllFiguresController, getFigureByIdController } from "../controllers/figureController";

const router = Router();

router.post("/", createFigureController);

router.get("/", getAllFiguresController);

router.get("/:id", getFigureByIdController);


export default router;