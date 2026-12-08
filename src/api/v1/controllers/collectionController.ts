import { Request, Response } from "express";
import * as collectionService from "../services/collectionService";

export const createCollectionController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const collectionId = await collectionService.createCollectionService(req.body);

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
        const collections = await collectionService.getAllCollectionsService();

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
            await collectionService.getCollectionByIdService(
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

export const updateCollectionController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const updated =
            await collectionService.updateCollectionService(
                req.params.id as string,
                req.body,
            );
        if (!updated) {
            res.status(404).json({
                message: "Collection not found",
            });
            return;
        }
        res.status(200).json({
            message: "Collection updated successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to update collection",
            error,
        });
    }
};

export const deleteCollectionController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const deleted =
            await collectionService.deleteCollectionService(
                req.params.id as string,
            );
        if (!deleted) {
            res.status(404).json({
                message: "Collection not found",
            });
            return;
        }
        res.status(200).json({
            message: "Collection deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to delete collection",
            error,
        });
    }
};
