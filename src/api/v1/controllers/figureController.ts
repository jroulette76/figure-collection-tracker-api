import { Request, Response } from "express";
import * as figureService from "../services/figureService";

export const createFigureController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const figureId = await figureService.createFigureService(req.body);

        res.status(201).json({
            message: "Figure created successfully",
            figureId,
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to create figure",
            error,
        });
    }
};

export const getAllFiguresController = async (
    _req: Request,
    res: Response
): Promise<void> => {
    try {
        const figures = await figureService.getAllFiguresService();

        res.status(200).json(figures);
    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve figures",
            error,
        });
    }
};

export const getFigureByIdController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const figure = await figureService.getFigureByIdService(
            req.params.id as string,
        );

        if (!figure) {
            res.status(404).json({
                message: "Figure not found",
            });

            return;
        }

        res.status(200).json(figure);
    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve figure",
            error,
        });
    }
};

export const updateFigureController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const updated =
            await figureService.updateFigureService(
                req.params.id as string,
                req.body,
            );

        if (!updated) {

            res.status(404).json({
                message: "Figure not found",
            });

            return;
        }
        
        res.status(200).json({
            message: "Figure updated successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to update figure",
            error,
        });
    }
};

export const deleteFigureController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const deleted =
            await figureService.deleteFigureService(
                req.params.id as string,
            );
        if (!deleted) {
            res.status(404).json({
                message: "Figure not found",
            });
            return;
        }

        res.status(200).json({
            message: "Figure deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to delete figure",
            error,
        });
    }
};
