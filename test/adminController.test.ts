import { Request, Response, NextFunction } from "express";
jest.mock("../src/config/firebaseConfig", () => ({auth: { setCustomUserClaims: jest.fn()}}));
import { auth } from "../src/config/firebaseConfig";
import { setCustomClaims } from "../src/api/v1/controllers/adminController";


describe("Admin Controller", () => {
    let mockRequest: Partial<Request>;
    let mockResponse: Partial<Response>;
    let nextFunction: jest.Mock;
    let statusMock: jest.Mock;
    let jsonMock: jest.Mock;

    beforeEach(() => {
        statusMock = jest.fn().mockReturnThis();
        jsonMock = jest.fn();
        mockRequest = {body: {}};
        mockResponse = {status: statusMock, json: jsonMock};
        nextFunction = jest.fn();
    });

    it("should set custom claims successfully", async () => {
        mockRequest.body = {
            uid: "user123",
            claims: {role: "admin"},
        };
        (auth.setCustomUserClaims as jest.Mock)
            .mockResolvedValueOnce(undefined);
        await setCustomClaims(
            mockRequest as Request,
            mockResponse as Response,
            nextFunction as NextFunction,
        );
        expect(auth.setCustomUserClaims)
            .toHaveBeenCalledWith("user123", {role: "admin"});
        expect(statusMock)
            .toHaveBeenCalledWith(200);
        expect(jsonMock)
            .toHaveBeenCalled();
    });

    it("should pass error to next when firebase fails", async () => {
        const error = new Error("Firebase failure");
        mockRequest.body = {uid: "user123", claims: {role: "admin"}};
        (auth.setCustomUserClaims as jest.Mock)
            .mockRejectedValueOnce(error);
        await setCustomClaims(
            mockRequest as Request,
            mockResponse as Response,
            nextFunction as NextFunction,
        );
        expect(nextFunction)
            .toHaveBeenCalledWith(error);
    });
});