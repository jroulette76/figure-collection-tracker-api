import { Request, Response, NextFunction } from "express";
jest.mock("../src/config/firebaseConfig", () => ({auth: {getUser: jest.fn()}}));
import { auth } from "../src/config/firebaseConfig";
import { getUserDetails } from "../src/api/v1/controllers/userController";


describe("User Controller", () => {
    let mockRequest: Partial<Request>;
    let mockResponse: Partial<Response>;
    let nextFunction: jest.Mock;
    let statusMock: jest.Mock;
    let jsonMock: jest.Mock;

    beforeEach(() => {
        statusMock = jest.fn().mockReturnThis();
        jsonMock = jest.fn();

        mockRequest = {
            params: {},
        };
        mockResponse = {
            status: statusMock,
            json: jsonMock,
        };
        nextFunction = jest.fn();
    });

    it("should return user details successfully", async () => {
        const user = {uid: "user123", email: "user@test.com"};
        mockRequest.params = {id: "user123"};

        (auth.getUser as jest.Mock)
            .mockResolvedValueOnce(user);

        await getUserDetails(
            mockRequest as Request,
            mockResponse as Response,
            nextFunction as NextFunction,
        );

        expect(auth.getUser)
            .toHaveBeenCalledWith("user123");

        expect(statusMock)
            .toHaveBeenCalledWith(200);

        expect(jsonMock)
            .toHaveBeenCalled();
    });

    it("should pass error to next when firebase fails", async () => {
        const error = new Error("Firebase failure");
        mockRequest.params = {id: "user123"};

        (auth.getUser as jest.Mock)
            .mockRejectedValueOnce(error);

        await getUserDetails(
            mockRequest as Request,
            mockResponse as Response,
            nextFunction as NextFunction,
        );

        expect(nextFunction)
            .toHaveBeenCalledWith(error);
    });
});
