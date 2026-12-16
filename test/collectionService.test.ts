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

        const userId = "user123"
        const result =
            await collectionService.getAllCollectionsService(userId);

        expect(collectionRepository.getAllCollections)
            .toHaveBeenCalledWith(userId);

        expect(result)
            .toEqual(collections);
    });

    it("should get a collection by id", async () => {
        const collection = {
            id: "1",
            userId: "user123",
            figureId: "figure123",
            purchasePrice: 99.99,
            purchaseDate: "2026-11-27",
            condition: "Like New",
            status: "Owned",
        };

        (collectionRepository.getCollectionById as jest.Mock)
            .mockResolvedValueOnce(collection);

        const result =
            await collectionService.getCollectionByIdService("1");

        expect(collectionRepository.getCollectionById)
            .toHaveBeenCalledWith("1");

        expect(result)
            .toEqual(collection);
    });

    it("should update a collection", async () => {
        const collection = {
            userId: "user123",
            figureId: "figure123",
            purchasePrice: 149.99,
            purchaseDate: "2026-11-27",
            condition: "Like New",
            status: "Owned",
        };

        (collectionRepository.updateCollection as jest.Mock)
            .mockResolvedValueOnce(true);

        const result =
            await collectionService.updateCollectionService(
                "1",
                collection,
            );

        expect(collectionRepository.updateCollection)
            .toHaveBeenCalledWith(
                "1",
                collection,
            );

        expect(result)
            .toBe(true);
    });

    it("should delete a collection", async () => {
        (collectionRepository.deleteCollection as jest.Mock)
            .mockResolvedValueOnce(true);

        const result =
            await collectionService.deleteCollectionService("1");

        expect(collectionRepository.deleteCollection)
            .toHaveBeenCalledWith("1");

        expect(result)
            .toBe(true);
    });
});