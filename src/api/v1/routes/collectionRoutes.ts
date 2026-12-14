import { Router } from "express";
import * as collectionController from "../controllers/collectionController";
import { validateRequest } from "../middleware/validate";
import { collectionSchemas } from "../validation/collectionSchemas";
import authenticate from "../middleware/authenticate";

const router = Router();

router.post("/",
    authenticate,
    validateRequest(collectionSchemas.create),
    collectionController.createCollectionController,
);

router.get("/",
    authenticate,
    collectionController.getAllCollectionsController);

router.get(
    "/:id",
    authenticate,
    validateRequest(collectionSchemas.getById),
    collectionController.getCollectionByIdController,
);

router.put(
    "/:id",
    authenticate,
    validateRequest(collectionSchemas.update),
    collectionController.updateCollectionController,
);

router.delete(
    "/:id",
    authenticate,
    validateRequest(collectionSchemas.delete),
    collectionController.deleteCollectionController,
);

export default router;