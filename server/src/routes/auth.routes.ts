import { Router } from 'express';
import { validateBody } from '../middleware/validate.middleware';
import {  authMiddleware } from '../middleware/auth.middleware';
import { RegisterSchema, LoginSchema } from '../schemas/auth.schema';
import { getMe, login, register } from '../controller/auth.controller';

const router = Router();

router.post('/register', validateBody(RegisterSchema), register);
router.post('/login', validateBody(LoginSchema), login);
router.get('/me', authMiddleware, getMe);

export default router;