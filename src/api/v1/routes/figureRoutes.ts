import { Router } from "express";
import { createFigureController, getAllFiguresController } from "../controllers/figureController";

const router = Router();

router.post("/", createFigureController);

router.get("/", getAllFiguresController);

export default router;