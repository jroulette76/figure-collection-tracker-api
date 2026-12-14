import { Request, Response } from "express";
import * as collectionService from "../services/collectionService";
import { HTTP_STATUS } from "../../../constants/httpConstants";


export const createCollectionController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const collection = {...req.body, userId: res.locals.uid};
        const collectionId = 
            await collectionService.createCollectionService(collection);

        res.status(HTTP_STATUS.CREATED).json({
            message: "Collection created successfully",
            collectionId,
        });
    } catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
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
        const uid: string = res.locals.uid;
        const collections = await collectionService.getAllCollectionsService(uid);

        res.status(HTTP_STATUS.OK).json(collections);
    } catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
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
            res.status(HTTP_STATUS.NOT_FOUND).json({
                message: "Collection not found",
            });
            return;
        }

        const uid: string = res.locals.uid;
        if (collection.userId !== uid) {
            res.status(HTTP_STATUS.NOT_FOUND).json({
                message: "Collection not found",
            });
            return;
        }

        res.status(HTTP_STATUS.OK).json(collection);
    } catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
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
        const collection = 
            await collectionService.getCollectionByIdService(
                req.params.id as string,
            );
        if (!collection) {
            res.status(HTTP_STATUS.NOT_FOUND).json({
                message: "Collection not found",
            });
            return;
        }
        const uid: string = res.locals.uid;
        if (collection.userId !== uid) {
            res.status(HTTP_STATUS.NOT_FOUND).json({
                message: "Collection not found",
            });
            return;
        }
        const updated =
            await collectionService.updateCollectionService(
                req.params.id as string,
                req.body,
            );
        if (!updated) {
            res.status(HTTP_STATUS.NOT_FOUND).json({
                message: "Collection not found",
            });
            return;
        }
        res.status(HTTP_STATUS.OK).json({
            message: "Collection updated successfully",
        });
    } catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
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
        const collection = 
            await collectionService.getCollectionByIdService(
                req.params.id as string,
            );
        if (!collection) {
            res.status(HTTP_STATUS.NOT_FOUND).json({
                message: "Collection not found",
            });
            return;
        }
        const uid: string = res.locals.uid;
        if (collection.userId !== uid) {
            res.status(HTTP_STATUS.NOT_FOUND).json({
                message: "Collection not found",
            });
            return;
        }
        const deleted =
            await collectionService.deleteCollectionService(
                req.params.id as string,
            );
        if (!deleted) {
            res.status(HTTP_STATUS.NOT_FOUND).json({
                message: "Collection not found",
            });
            return;
        }
        res.status(HTTP_STATUS.OK).json({
            message: "Collection deleted successfully",
        });
    } catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
            message: "Failed to delete collection",
            error,
        });
    }
};
