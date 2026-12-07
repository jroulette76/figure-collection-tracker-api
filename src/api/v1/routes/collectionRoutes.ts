import { Router } from "express";
import {
    createCollectionController,
    getAllCollectionsController,
} from "../controllers/collectionController";

const router = Router();

router.post("/", createCollectionController);

router.get("/", getAllCollectionsController);

export default router;