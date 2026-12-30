import { Router } from "express";
import { login } from "../controllers/auth.controller.js";
import * as authControllers from "../controllers/auth.controller.js";

const authRouter = Router();

/** @route POST /api/v1/auth/register */

authRouter.post("/register", authControllers.register);

/** @route POST /api/v1/auth/login */

authRouter.post("/login", authControllers.login);

export default authRouter;
