import * as figureService from "../src/api/v1/services/figureService";
import * as figureRepository from "../src/api/v1/repositories/figureRepository";

jest.mock(
    "../src/api/v1/repositories/figureRepository",
    () => ({
        createFigure: jest.fn(),
        getAllFigures: jest.fn(),
        getFigureById: jest.fn(),
        updateFigure: jest.fn(),
        deleteFigure: jest.fn(),
    }),
);

describe("Figure Service", () => {
    it("should create a figure", async () => {
        (figureRepository.createFigure as jest.Mock)
            .mockResolvedValueOnce("figure123");

        const figure = {
            name: "Goku (Saiyan Raised On Earth)",
            manufacturer: "Bandai",
            productLine: "S.H.Figuarts",
            franchise: "Dragon Ball Z",
            releaseYear: 2018,
            categoryId: "anime",
        };

        const result =
            await figureService.createFigureService(figure);

        expect(figureRepository.createFigure)
            .toHaveBeenCalledWith(figure);

        expect(result)
            .toBe("figure123");
    });

    it("should get all figures", async () => {
        const figures = [
            {
                id: "1",
                name: "Goku",
                manufacturer: "Bandai",
                productLine: "S.H.Figuarts",
                franchise: "Dragon Ball",
                releaseYear: 2024,
                categoryId: "anime",
            },
        ];

        (figureRepository.getAllFigures as jest.Mock)
            .mockResolvedValueOnce(figures);

        const result =
            await figureService.getAllFiguresService();

        expect(figureRepository.getAllFigures)
            .toHaveBeenCalled();

        expect(result)
            .toEqual(figures);
    });

    it("should get a figure by id", async () => {
        const figure = {
            id: "1",
            name: "Goku",
            manufacturer: "Bandai",
            productLine: "S.H.Figuarts",
            franchise: "Dragon Ball",
            releaseYear: 2024,
            categoryId: "anime",
        };

        (figureRepository.getFigureById as jest.Mock)
            .mockResolvedValueOnce(figure);

        const result =
            await figureService.getFigureByIdService("1");

        expect(figureRepository.getFigureById)
            .toHaveBeenCalledWith("1");

        expect(result)
            .toEqual(figure);
    });

    it("should update a figure", async () => {
        const figure = {
            name: "Updated Goku",
            manufacturer: "Bandai",
            productLine: "S.H.Figuarts",
            franchise: "Dragon Ball Super",
            releaseYear: 2025,
            categoryId: "anime",
        };

        (figureRepository.updateFigure as jest.Mock)
            .mockResolvedValueOnce(true);

        const result =
            await figureService.updateFigureService(
                "1",
                figure,
            );

        expect(figureRepository.updateFigure)
            .toHaveBeenCalledWith(
                "1",
                figure,
            );

        expect(result)
            .toBe(true);
    });

    it("should delete a figure", async () => {
        (figureRepository.deleteFigure as jest.Mock)
            .mockResolvedValueOnce(true);

        const result =
            await figureService.deleteFigureService("1");

        expect(figureRepository.deleteFigure)
            .toHaveBeenCalledWith("1");

        expect(result)
            .toBe(true);
    });
});