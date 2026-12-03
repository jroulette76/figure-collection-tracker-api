import {
    createFigureService,
    getAllFiguresService,
    getFigureByIdService,
    updateFigureService,
    deleteFigureService,
} from "../src/api/v1/services/figureService";

import {
    createFigure,
    getAllFigures,
    getFigureById,
    updateFigure,
    deleteFigure,
} from "../src/api/v1/repositories/figureRepository";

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
        (createFigure as jest.Mock)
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
            await createFigureService(figure);

        expect(createFigure)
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

        (getAllFigures as jest.Mock)
            .mockResolvedValueOnce(figures);

        const result =
            await getAllFiguresService();

        expect(getAllFigures)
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

        (getFigureById as jest.Mock)
            .mockResolvedValueOnce(figure);

        const result =
            await getFigureByIdService("1");

        expect(getFigureById)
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

        (updateFigure as jest.Mock)
            .mockResolvedValueOnce(undefined);

        await updateFigureService(
            "1",
            figure,
        );

        expect(updateFigure)
            .toHaveBeenCalledWith(
                "1",
                figure,
            );
    });

    it("should delete a figure", async () => {
        (deleteFigure as jest.Mock)
            .mockResolvedValueOnce(undefined);

        await deleteFigureService("1");
    });
});