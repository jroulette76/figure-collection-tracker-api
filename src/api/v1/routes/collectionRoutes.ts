import { Router } from "express";
import * as collectionController from "../controllers/collectionController";

const router = Router();

router.post("/", collectionController.createCollectionController);

router.get("/", collectionController.getAllCollectionsController);

router.get("/:id", collectionController.getCollectionByIdController);

router.put("/:id", collectionController.updateCollectionController);

router.delete("/:id", collectionController.deleteCollectionController);

export default router;