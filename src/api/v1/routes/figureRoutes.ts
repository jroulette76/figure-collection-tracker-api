import { Router } from "express";
import { 
    createFigureController,
    getAllFiguresController,
    getFigureByIdController,
    updateFigureController,
 } from "../controllers/figureController";

const router = Router();

router.post("/", createFigureController);

router.get("/", getAllFiguresController);

router.get("/:id", getFigureByIdController);

router.put("/:id", updateFigureController);


export default router;