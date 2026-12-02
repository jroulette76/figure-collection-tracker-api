import { Figure } from "../models/Figure";
import { createFigure, getAllFigures } from "../repositories/figureRepository";

export const createFigureService = async (
    figure: Figure
): Promise<string> => {
    return await createFigure(figure);
};

export const getAllFiguresService = async (): Promise<Figure[]> => {
    return await getAllFigures();
};
