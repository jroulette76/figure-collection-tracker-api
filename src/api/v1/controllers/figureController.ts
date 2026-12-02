import { Request, Response } from "express";
import { createFigureService, getAllFiguresService } from "../services/figureService";

export const createFigureController = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const figureId = await createFigureService(req.body);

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
        const figures = await getAllFiguresService();

        res.status(200).json(figures);
    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve figures",
            error,
        });
    }
};