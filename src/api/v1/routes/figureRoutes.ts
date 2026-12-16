import { Router } from "express";
import { validateRequest } from "../middleware/validate";
import { figureSchemas } from "../validation/figureSchemas";
import * as figureController from "../controllers/figureController";
import authenticate from "../middleware/authenticate";


const router = Router();

router.post(
    "/",
    authenticate,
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
    authenticate,
    validateRequest(figureSchemas.update),
    figureController.updateFigureController,
);

router.delete(
    "/:id",
    authenticate,
    validateRequest(figureSchemas.delete),
    figureController.deleteFigureController,
);

export default router;