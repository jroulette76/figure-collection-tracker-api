import { Request, Response } from "express";
import {
    createCollectionService,
    getAllCollectionsService,
    getCollectionByIdService,
} from "../services/collectionService";

export const createCollectionController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const collectionId = await createCollectionService(req.body);

        res.status(201).json({
            message: "Collection created successfully",
            collectionId,
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to create collection",
            error,
        });
    }
};

export const getAllCollectionsController = async (
    _req: Request,
    res: Response
): Promise<void> => {
    try {
        const collections = await getAllCollectionsService();

        res.status(200).json(collections);
    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve collections",
            error,
        });
    }
};

export const getCollectionByIdController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const collection =
            await getCollectionByIdService(
                req.params.id as string,
            );

        if (!collection) {
            res.status(404).json({
                message: "Collection not found",
            });

            return;
        }

        res.status(200).json(collection);
    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve collection",
            error,
        });
    }
};