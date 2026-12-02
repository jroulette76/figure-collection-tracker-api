import { Figure } from "../models/Figure";
import { 
    createFigure, 
    getAllFigures,
    getFigureById,
    updateFigure,
 } from "../repositories/figureRepository";

export const createFigureService = async (
    figure: Figure
): Promise<string> => {
    return await createFigure(figure);
};

export const getAllFiguresService = async (): Promise<Figure[]> => {
    return await getAllFigures();
};

export const getFigureByIdService = async (
    id: string
): Promise<Figure | null> => {
    return await getFigureById(id);
};

export const updateFigureService = async (
    id: string,
    figure: Figure
): Promise<void> => {
    await updateFigure(id, figure);
};
