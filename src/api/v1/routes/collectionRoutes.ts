import { Router } from "express";
import {
    createCollectionController,
    getAllCollectionsController,
    getCollectionByIdController,
    updateCollectionController,
    deleteCollectionController,
} from "../controllers/collectionController";

const router = Router();

router.post("/", createCollectionController);

router.get("/", getAllCollectionsController);

router.get("/:id", getCollectionByIdController);

router.put("/:id", updateCollectionController);

router.delete("/:id", deleteCollectionController);

export default router;