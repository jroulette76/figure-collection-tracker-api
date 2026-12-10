import { Router } from "express";
import * as collectionController from "../controllers/collectionController";
import { validateRequest } from "../middleware/validate";
import { collectionSchemas } from "../validation/collectionSchemas";

const router = Router();

router.post("/",
    validateRequest(collectionSchemas.create),
    collectionController.createCollectionController,
);

router.get("/", collectionController.getAllCollectionsController);

router.get(
    "/:id",
    validateRequest(collectionSchemas.getById),
    collectionController.getCollectionByIdController,
);

router.put(
    "/:id",
    validateRequest(collectionSchemas.update),
    collectionController.updateCollectionController,
);

router.delete(
    "/:id",
    validateRequest(collectionSchemas.delete),
    collectionController.deleteCollectionController,
);

export default router;