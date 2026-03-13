import { Router } from "express";


const router = Router();


// get all payments
router.get("/", (req, res) => {
    res.status(200).send("Get all payments");
});


export const paymentRoutes = router;