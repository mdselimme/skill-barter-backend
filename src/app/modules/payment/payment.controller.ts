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

// get a single payment
const getSinglePayment = catchAsync(async (req: Request, res: Response) => {

    const { id } = req.params;

    sendResponse(res, {
        success: true,
        statusCode: HttpStatus.OK,
        message: "Payment retrieved successfully",
        data: {
            payment: {
                id
            }
        }
    });
});


export const paymentController = {
    getAllPayments,
    getSinglePayment
};
