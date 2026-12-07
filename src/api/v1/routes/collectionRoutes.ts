import { Router } from "express";
import {
    createCollectionController,
    getAllCollectionsController,
    getCollectionByIdController,
} from "../controllers/collectionController";

const router = Router();

router.post("/", createCollectionController);

router.get("/", getAllCollectionsController);

router.get("/:id", getCollectionByIdController);

export default router;