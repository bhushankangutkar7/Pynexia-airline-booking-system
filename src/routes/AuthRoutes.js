import express from 'express';
import validateRequest from '../middleware/ValidateRequest.js';
import { loginUserSchema, registerUserSchema } from '../validators/Schema.js';
import { login, register } from '../controllers/AuthController.js';

const authRoutes = express.Router();

authRoutes.post('/login', validateRequest(loginUserSchema), login);
authRoutes.post('/register', validateRequest(registerUserSchema), register);

export default authRoutes;