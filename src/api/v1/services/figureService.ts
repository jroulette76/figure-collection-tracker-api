import { Figure } from "../models/Figure";
import * as figureRepository from "../repositories/figureRepository";

export const createFigureService = async (
    figure: Figure
): Promise<string> => {
    return await figureRepository.createFigure(figure);
};

export const getAllFiguresService = async (): Promise<Figure[]> => {
    return await figureRepository.getAllFigures();
};

export const getFigureByIdService = async (
    id: string
): Promise<Figure | null> => {
    return await figureRepository.getFigureById(id);
};

export const updateFigureService = async (
    id: string,
    figure: Figure
): Promise<boolean> => {
    return await figureRepository.updateFigure(id, figure);
};

export const deleteFigureService = async (
    id: string
): Promise<boolean> => {
     return await figureRepository.deleteFigure(id);
};
