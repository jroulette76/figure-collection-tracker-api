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

router.get(
    "/:id",
    validateRequest(figureSchemas.getById),
    figureController.getFigureByIdController,
);

router.put(
    "/:id",
    validateRequest(figureSchemas.update),
    figureController.updateFigureController,
);

router.delete(
    "/:id",
    validateRequest(figureSchemas.delete),
    figureController.deleteFigureController,
);


export default router;