import { Router } from "express";
import * as authControllers from "../controllers/auth.controller.js"

const authRouter = Router ()

authRouter.post("/register",authControllers.registerUser)


authRouter.post("/login",authControllers.loginUser)


authRouter.post("/logout",authControllers.logoutUser)


authRouter.post("/refresh",authControllers.refresh)

export default authRouter;