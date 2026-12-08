import { Router } from "express";
import { validateRequest } from "../middleware/validate";
import { figureSchemas } from "../validation/figureSchemas";
import * as figureController from "../controllers/figureController";

const router = Router();

router.post(
    "/",
    validateRequest(figureSchemas.create),
    figureController.createFigureController,
);

router.get("/", figureController.getAllFiguresController);

router.get("/:id", figureController.getFigureByIdController);

router.put(
    "/:id",
    validateRequest(figureSchemas.update),
    figureController.updateFigureController,
);

router.delete("/:id", figureController.deleteFigureController);


export default router;