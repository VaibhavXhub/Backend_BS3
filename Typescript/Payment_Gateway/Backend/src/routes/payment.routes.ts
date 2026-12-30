import { Router } from "express";
import { requireAuth } from "../middlewares/auth.middleware.js";
import {
  createOrder,
  verifyPayment,
} from "../controllers/payment.controller.js";

const paymentRouter = Router();

// /api/v1/payments/order
paymentRouter.post("/order", requireAuth, createOrder);

// /api/v1/payments/verify
paymentRouter.post("/verify", requireAuth, verifyPayment);

export default paymentRouter;
