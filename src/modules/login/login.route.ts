import { Router } from "express";
import { loginController } from "./login.controller";

const loginRoute = Router()

loginRoute.post("/login",loginController.loginUser)

export const loginRouter = loginRoute