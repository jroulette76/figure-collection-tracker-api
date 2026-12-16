import { Request, Response } from "express";
import * as collectionController from "../src/api/v1/controllers/collectionController";
import * as collectionService from "../src/api/v1/services/collectionService";

jest.mock(
  "../src/api/v1/services/collectionService",
  () => ({
    createCollectionService: jest.fn(),
    getAllCollectionsService: jest.fn(),
    getCollectionByIdService: jest.fn(),
    updateCollectionService: jest.fn(),
    deleteCollectionService: jest.fn(),
  }),
);

describe("Collection Controller", () => {
    let mockRequest: Partial<Request>;
    let mockResponse: Partial<Response>;
    let statusMock: jest.Mock;
    let jsonMock: jest.Mock;

    beforeEach(() => {
      statusMock = jest.fn().mockReturnThis();
      jsonMock = jest.fn();

      mockRequest = {
        body: {},
        params: {},
      };

      mockResponse = {
        locals: {},
        status: statusMock,
        json: jsonMock,
      };
    });

    it("should get all collections for authenticated user", async () => {
      const collections = [
        {
          id: "1",
          userId: "real-user",
          figureId: "figure123",
          purchasePrice: 99.99,
          purchaseDate: "2026-11-27",
          condition: "Mint",
          status: "Owned",
        },
      ];

      (collectionService.getAllCollectionsService as jest.Mock)
        .mockResolvedValueOnce(collections);

      mockResponse.locals = {uid: "real-user"};

      await collectionController.getAllCollectionsController(
        mockRequest as Request,
        mockResponse as Response,
      );

      expect(collectionService.getAllCollectionsService)
        .toHaveBeenCalledWith("real-user");

      expect(statusMock).toHaveBeenCalledWith(200);

      expect(jsonMock).toHaveBeenCalledWith(collections);
    });

    it("should return collection when owner", async () => {
      const collection = {
        id: "1",
        userId: "real-user",
        figureId: "figure123",
        purchasePrice: 99.99,
        purchaseDate: "2026-11-27",
        condition: "Mint",
        status: "Owned",
      };

      (collectionService.getCollectionByIdService as jest.Mock)
        .mockResolvedValueOnce(collection);

      mockRequest.params = {id: "1"};
      mockResponse.locals = {uid: "real-user"};

      await collectionController.getCollectionByIdController(
        mockRequest as Request,
        mockResponse as Response,
      );

      expect(collectionService.getCollectionByIdService)
        .toHaveBeenCalledWith("1");

      expect(statusMock).toHaveBeenCalledWith(200);

      expect(jsonMock).toHaveBeenCalledWith(collection);
    });

    it("should return 404 when collection not found", async () => {
      (collectionService.getCollectionByIdService as jest.Mock)
        .mockResolvedValueOnce(null);

      mockRequest.params = {id: "1"};

      await collectionController.getCollectionByIdController(
        mockRequest as Request,
        mockResponse as Response,
      );

      expect(collectionService.getCollectionByIdService)
        .toHaveBeenCalledWith("1");

      expect(statusMock).toHaveBeenCalledWith(404);

      expect(jsonMock).toHaveBeenCalledWith({
        message: "Collection not found"});
    });

    it("should return 404 when collection belongs to another user", async () => {
      const collection = {
        id: "1",
        userId: "other-user",
        figureId: "figure123",
        purchasePrice: 99.99,
        purchaseDate: "2026-11-27",
        condition: "Mint",
        status: "Owned",
      };

        (collectionService.getCollectionByIdService as jest.Mock)
          .mockResolvedValueOnce(collection);

        mockRequest.params = {id: "1"};
        mockResponse.locals = {uid: "real-user"};

        await collectionController.getCollectionByIdController(
          mockRequest as Request,
          mockResponse as Response,
        );

        expect(statusMock).toHaveBeenCalledWith(404);
        expect(jsonMock).toHaveBeenCalledWith({
          message: "Collection not found"});
    });

    it("should return 500 when get collection fails", async () => {
      const error = new Error("Database error");

      (collectionService.getCollectionByIdService as jest.Mock)
        .mockRejectedValueOnce(error);

      mockRequest.params = {id: "1"};

      await collectionController.getCollectionByIdController(
        mockRequest as Request,
        mockResponse as Response,
      );

      expect(statusMock).toHaveBeenCalledWith(500);

      expect(jsonMock).toHaveBeenCalledWith({
        message: "Failed to retrieve collection",
        error});
    });

    it("should update collection when owner", async () => {
      const collection = {
        id: "1",
        userId: "real-user",
        figureId: "figure123",
      };

      (collectionService.getCollectionByIdService as jest.Mock)
        .mockResolvedValueOnce(collection);

      (collectionService.updateCollectionService as jest.Mock)
        .mockResolvedValueOnce(true);

      mockRequest.params = {id: "1"};
      mockRequest.body = {status: "Sold"};
      mockResponse.locals = {uid: "real-user"};

      await collectionController.updateCollectionController(
        mockRequest as Request,
        mockResponse as Response,
      );

      expect(collectionService.updateCollectionService)
        .toHaveBeenCalledWith(
          "1",
          mockRequest.body,
        );

      expect(statusMock).toHaveBeenCalledWith(200);

      expect(jsonMock).toHaveBeenCalledWith({
        message: "Collection updated successfully"});
    });

    it("should return 404 when collection not found during update", async () => {
      (collectionService.getCollectionByIdService as jest.Mock)
        .mockResolvedValueOnce(null);

      mockRequest.params = {id: "1"};

      await collectionController.updateCollectionController(
        mockRequest as Request,
        mockResponse as Response,
      );

      expect(statusMock).toHaveBeenCalledWith(404);

      expect(jsonMock).toHaveBeenCalledWith({
        message: "Collection not found"});
    });

    it("should return 404 when collection belongs to another user during update", async () => {
      const collection = {
        id: "1",
        userId: "other-user",
        figureId: "figure123",
      };

      (collectionService.getCollectionByIdService as jest.Mock)
        .mockResolvedValueOnce(collection);

      mockRequest.params = {id: "1"};
      mockResponse.locals = {uid: "real-user"};

      await collectionController.updateCollectionController(
        mockRequest as Request,
        mockResponse as Response,
      );

      expect(statusMock).toHaveBeenCalledWith(404);

      expect(jsonMock).toHaveBeenCalledWith({
        message: "Collection not found"});
    });

    it("should return 404 when update service returns false", async () => {
      const collection = {
        id: "1",
        userId: "real-user",
        figureId: "figure123",
      };

      (collectionService.getCollectionByIdService as jest.Mock)
        .mockResolvedValueOnce(collection);

      (collectionService.updateCollectionService as jest.Mock)
        .mockResolvedValueOnce(false);

      mockRequest.params = {id: "1"};
      mockRequest.body = {status: "Sold"};
      mockResponse.locals = {uid: "real-user"};

      await collectionController.updateCollectionController(
        mockRequest as Request,
        mockResponse as Response,
      );

      expect(statusMock).toHaveBeenCalledWith(404);

      expect(jsonMock).toHaveBeenCalledWith({
        message: "Collection not found"});
    });

    it("should return 500 when update collection fails", async () => {
      const error = new Error("Database error");

      (collectionService.getCollectionByIdService as jest.Mock)
        .mockRejectedValueOnce(error);

      mockRequest.params = {id: "1"};

      await collectionController.updateCollectionController(
        mockRequest as Request,
        mockResponse as Response,
      );

      expect(statusMock).toHaveBeenCalledWith(500);

      expect(jsonMock).toHaveBeenCalledWith({
        message: "Failed to update collection",
        error});
    });

    it("should delete collection when owner", async () => {
      const collection = {
        id: "1",
        userId: "real-user",
        figureId: "figure123",
      };

      (collectionService.getCollectionByIdService as jest.Mock)
        .mockResolvedValueOnce(collection);

      (collectionService.deleteCollectionService as jest.Mock)
        .mockResolvedValueOnce(true);

      mockRequest.params = {id: "1"};
      mockResponse.locals = {uid: "real-user"};

      await collectionController.deleteCollectionController(
        mockRequest as Request,
        mockResponse as Response,
      );

      expect(collectionService.deleteCollectionService)
        .toHaveBeenCalledWith("1");

      expect(statusMock).toHaveBeenCalledWith(200);

      expect(jsonMock).toHaveBeenCalledWith({
        message: "Collection deleted successfully"});
    });

    it("should return 404 when collection not found during delete", async () => {
      (collectionService.getCollectionByIdService as jest.Mock)
        .mockResolvedValueOnce(null);

      mockRequest.params = {id: "1"};

      await collectionController.deleteCollectionController(
        mockRequest as Request,
        mockResponse as Response,
      );

      expect(statusMock).toHaveBeenCalledWith(404);

      expect(jsonMock).toHaveBeenCalledWith({
        message: "Collection not found"});
    });

    it("should return 404 when collection belongs to another user during delete", async () => {
      const collection = {
        id: "1",
        userId: "other-user",
        figureId: "figure123",
      };

      (collectionService.getCollectionByIdService as jest.Mock)
        .mockResolvedValueOnce(collection);

      mockRequest.params = {id: "1"};
      mockResponse.locals = {uid: "real-user"};

      await collectionController.deleteCollectionController(
        mockRequest as Request,
        mockResponse as Response,
      );

      expect(statusMock).toHaveBeenCalledWith(404);

      expect(jsonMock).toHaveBeenCalledWith({
        message: "Collection not found"});
    });

    it("should return 404 when delete service returns false", async () => {
      const collection = {
        id: "1",
        userId: "real-user",
        figureId: "figure123",
      };

      (collectionService.getCollectionByIdService as jest.Mock)
        .mockResolvedValueOnce(collection);

      (collectionService.deleteCollectionService as jest.Mock)
        .mockResolvedValueOnce(false);

      mockRequest.params = {id: "1"};
      mockResponse.locals = {uid: "real-user"};

      await collectionController.deleteCollectionController(
        mockRequest as Request,
        mockResponse as Response,
      );

      expect(statusMock).toHaveBeenCalledWith(404);

      expect(jsonMock).toHaveBeenCalledWith({
        message: "Collection not found"});
    });

    it("should return 500 when delete collection fails", async () => {
      const error = new Error("Database error");

      (collectionService.getCollectionByIdService as jest.Mock)
        .mockRejectedValueOnce(error);

      mockRequest.params = {id: "1"};

      await collectionController.deleteCollectionController(
        mockRequest as Request,
        mockResponse as Response,
      );

      expect(statusMock).toHaveBeenCalledWith(500);

      expect(jsonMock).toHaveBeenCalledWith({
        message: "Failed to delete collection",
        error});
    });
});
