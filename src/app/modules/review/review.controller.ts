import { Request, Response } from "express";
import httpStatus from "http-status";
import { IJwtToken } from "../../types/token.types";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import { ReviewService } from "./review.service";

// create review controller
const createAReview = catchAsync(async (req: Request, res: Response) => {
    const decodedToken = req.user as IJwtToken;

    const result = await ReviewService.createAReview(req.body, decodedToken.id);

    sendResponse(res, {
        statusCode: httpStatus.CREATED,
        success: true,
        message: "Review created successfully",
        data: result,
    });
});

// update review controller
const updateAReview = catchAsync(async (req: Request, res: Response) => {
    const decodedToken = req.user as IJwtToken;
    const reviewId = req.params.id;

    const result = await ReviewService.updateAReview(reviewId as string, req.body, decodedToken.id);

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: "Review updated successfully",
        data: result,
    });
});

// delete review controller
const deleteAReview = catchAsync(async (req: Request, res: Response) => {
    const decodedToken = req.user as IJwtToken;
    const reviewId = req.params.id;

    await ReviewService.deleteAReview(reviewId as string, decodedToken.id);

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: "Review deleted successfully",
        data: null,
    });
});

// get all reviews controller
const getAllReviews = catchAsync(async (_req: Request, res: Response) => {
    const result = await ReviewService.getAllReviews();

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: "Reviews retrieved successfully",
        data: result,
    });
});

// get review by session id controller
const getAReviewBySessionId = catchAsync(async (req: Request, res: Response) => {
    const sessionId = req.params.sessionId;

    const result = await ReviewService.getAReviewBySessionId(sessionId as string);

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: "Review retrieved successfully",
        data: result,
    });
});

export const ReviewController = {
    createAReview,
    updateAReview,
    deleteAReview,
    getAllReviews,
    getAReviewBySessionId,
};
