import { Router } from "express";
import checkAuth from "../../middleware/checkAuth";
import { validateZodSchema } from "../../middleware/validateZodSchema";
import { UserRole } from "../auth/auth.interface";
import { ReviewController } from "./review.controller";
import { ReviewValidation } from "./review.validation";

const router = Router();

// create review route
router.post(
    "/create",
    checkAuth(UserRole.USER),
    validateZodSchema(ReviewValidation.createReviewZodSchema),
    ReviewController.createAReview
);

// update review route
router.patch(
    "/:id",
    checkAuth(UserRole.USER),
    validateZodSchema(ReviewValidation.updateReviewZodSchema),
    ReviewController.updateAReview
);

// delete review route
router.delete(
    "/:id",
    checkAuth(UserRole.USER),
    ReviewController.deleteAReview
);

// get all reviews route
router.get("/", ReviewController.getAllReviews);

// get review by session id route
router.get("/session/:sessionId", ReviewController.getAReviewBySessionId);

export const ReviewRoutes = router;
