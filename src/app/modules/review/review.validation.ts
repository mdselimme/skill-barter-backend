import z from "zod";

// create review validation
const createReviewZodSchema = z.object({
    sessionId: z.uuid({
        error: "Session ID is required",
    }),
    rating: z.number({
        error: "Rating is required",
    }).int("Rating must be an integer").min(1, "Rating must be at least 1").max(5, "Rating cannot be more than 5"),
    comment: z.string().trim().max(1000, "Comment cannot exceed 1000 characters").optional(),
});

// update review validation
const updateReviewZodSchema = z
    .object({
        rating: z.number().int("Rating must be an integer").min(1, "Rating must be at least 1").max(5, "Rating cannot be more than 5").optional(),
        comment: z.string().trim().max(1000, "Comment cannot exceed 1000 characters").optional(),
    })
    .refine((data) => data.rating !== undefined || data.comment !== undefined, {
        message: "At least one field (rating/comment) is required",
    });

export const ReviewValidation = {
    createReviewZodSchema,
    updateReviewZodSchema,
};
