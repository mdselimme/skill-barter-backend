import { Router } from "express";
import checkAuth from "../../middleware/checkAuth";
import { UserRole } from "../auth/auth.interface";
import { paymentController } from "./payment.controller";


const router = Router();


// get all payments
router.get("/",
    checkAuth(UserRole.ADMIN, UserRole.SUPER_ADMIN),
    paymentController.getAllPayments
);


export const paymentRoutes = router;