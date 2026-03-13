import HttpStatus from "http-status";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import { Request, Response } from "express";

// get all payments
const getAllPayments = catchAsync(async (req: Request, res: Response) => {

    sendResponse(res, {
        success: true,
        statusCode: HttpStatus.OK,
        message: "Payments retrieved successfully",
        data: {
            payments: []
        }
    });

});


export const paymentController = {
    getAllPayments
};
