import httpStatus from "http-status";
import ApiError from "../../utils/ApiError";
import { prisma } from "../../utils/prisma";

interface ICreateReviewPayload {
    sessionId: string;
    rating: number;
    comment?: string;
}

interface IUpdateReviewPayload {
    rating?: number;
    comment?: string;
}

// create review service
const createAReview = async (payload: ICreateReviewPayload, userId: string) => {
    const session = await prisma.barterSession.findUnique({
        where: {
            id: payload.sessionId,
        },
        include: {
            review: true,
        },
    });

    if (!session) {
        throw new ApiError(httpStatus.NOT_FOUND, "Session not found");
    }

    if (session.learnerId !== userId) {
        throw new ApiError(httpStatus.FORBIDDEN, "You are not authorized to review this session");
    }

    if (session.status !== "COMPLETED") {
        throw new ApiError(httpStatus.BAD_REQUEST, "Only completed sessions can be reviewed");
    }

    if (session.review) {
        throw new ApiError(httpStatus.BAD_REQUEST, "This session already has a review");
    }

    const result = await prisma.review.create({
        data: {
            session: {
                connect: {
                    id: payload.sessionId,
                },
            },
            rating: payload.rating,
            comment: payload.comment,
        },
        include: {
            session: {
                select: {
                    id: true,
                    learnerId: true,
                    teacherId: true,
                    status: true,
                },
            },
        },
    });

    return result;
};

// update review service
const updateAReview = async (reviewId: string, payload: IUpdateReviewPayload, userId: string) => {
    const existingReview = await prisma.review.findUnique({
        where: {
            id: reviewId,
        },
        include: {
            session: {
                select: {
                    learnerId: true,
                },
            },
        },
    });

    if (!existingReview) {
        throw new ApiError(httpStatus.NOT_FOUND, "Review not found");
    }

    if (existingReview.session.learnerId !== userId) {
        throw new ApiError(httpStatus.FORBIDDEN, "You are not authorized to update this review");
    }

    const result = await prisma.review.update({
        where: {
            id: reviewId,
        },
        data: payload,
        include: {
            session: {
                select: {
                    id: true,
                    learnerId: true,
                    teacherId: true,
                    status: true,
                },
            },
        },
    });

    return result;
};

// delete review service
const deleteAReview = async (reviewId: string, userId: string) => {
    const existingReview = await prisma.review.findUnique({
        where: {
            id: reviewId,
        },
        include: {
            session: {
                select: {
                    learnerId: true,
                },
            },
        },
    });

    if (!existingReview) {
        throw new ApiError(httpStatus.NOT_FOUND, "Review not found");
    }

    if (existingReview.session.learnerId !== userId) {
        throw new ApiError(httpStatus.FORBIDDEN, "You are not authorized to delete this review");
    }

    await prisma.review.delete({
        where: {
            id: reviewId,
        },
    });
};

// get all reviews service
const getAllReviews = async () => {
    const result = await prisma.review.findMany({
        include: {
            session: {
                select: {
                    id: true,
                    learnerId: true,
                    teacherId: true,
                    status: true,
                },
            },
        },
        orderBy: {
            createdAt: "desc",
        },
    });

    return result;
};

// get single review by session id service
const getAReviewBySessionId = async (sessionId: string) => {
    const result = await prisma.review.findUnique({
        where: {
            sessionId,
        },
        include: {
            session: {
                select: {
                    id: true,
                    learnerId: true,
                    teacherId: true,
                    status: true,
                },
            },
        },
    });

    if (!result) {
        throw new ApiError(httpStatus.NOT_FOUND, "Review not found for this session");
    }

    return result;
};

export const ReviewService = {
    createAReview,
    updateAReview,
    deleteAReview,
    getAllReviews,
    getAReviewBySessionId,
};
