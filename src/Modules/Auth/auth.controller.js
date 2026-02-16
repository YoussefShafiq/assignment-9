import { Router } from "express";
import successResponse from "../../utils/successResponse.js";
import { login, signup } from "./auth.service.js";

const authRouter = Router()

authRouter.post('/signup', async (req, res) => {
    const result = await signup(req.body)
    return successResponse({ res, data: result, message: 'user created successfully', statusCode: 201 })
})

authRouter.post('/login', async (req, res) => {
    const result = await login(req.body)
    return successResponse({ res, data: result, message: 'logged in successfully', statusCode: 200 })
})

export default authRouter