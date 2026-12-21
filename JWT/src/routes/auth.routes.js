import { Router } from "express";
import * as authController from "../controllers/auth.controller.js";

const authRouter = Router();

// /api/auth wale isme se create hoge api

authRouter.post("/register", authController.registerUser);

authRouter.post("/login", authController.loginUser);

authRouter.get("/me", authController.getCurrentUser);

export default authRouter;
