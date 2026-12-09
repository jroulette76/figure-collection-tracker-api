import * as collectionService from "../src/api/v1/services/collectionService";
import * as collectionRepository from "../src/api/v1/repositories/collectionRepository";

jest.mock(
    "../src/api/v1/repositories/collectionRepository",
    () => ({
        createCollection: jest.fn(),
        getAllCollections: jest.fn(),
        getCollectionById: jest.fn(),
        updateCollection: jest.fn(),
        deleteCollection: jest.fn(),
    }),
);

describe("Collection Service", () => {
    it("should create a collection", async () => {
        (collectionRepository.createCollection as jest.Mock)
            .mockResolvedValueOnce("collection123");

        const collection = {
            userId: "user123",
            figureId: "figure123",
            purchasePrice: 99.99,
            purchaseDate: "2026-11-27",
            condition: "Like New",
            status: "Owned",
        };

        const result =
            await collectionService.createCollectionService(collection);

        expect(collectionRepository.createCollection)
            .toHaveBeenCalledWith(collection);

        expect(result)
            .toBe("collection123");
    });

    it("should get all collections", async () => {
        const collections = [
            {
                id: "1",
                userId: "user123",
                figureId: "figure123",
                purchasePrice: 99.99,
                purchaseDate: "2026-11-27",
                condition: "Like New",
                status: "Owned",
            },
        ];

        (collectionRepository.getAllCollections as jest.Mock)
            .mockResolvedValueOnce(collections);

        const result =
            await collectionService.getAllCollectionsService();

        expect(collectionRepository.getAllCollections)
            .toHaveBeenCalled();

        expect(result)
            .toEqual(collections);
    });
});