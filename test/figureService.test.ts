import { createFigureService } from "../src/api/v1/services/figureService";
import { createFigure } from "../src/api/v1/repositories/figureRepository";

jest.mock(
    "../src/api/v1/repositories/figureRepository",
    () => ({
        createFigure: jest.fn(),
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
});