import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.middleware';
import { generateHandler, regenerateHandler } from '../controller/generation.controller';
import { validateBody } from '../middleware/validate.middleware';
import { GenerateExperienceSchema } from '../schemas/project.schema';

const router = Router();

router.use(authMiddleware); // Apply authentication middleware to all routes

router.post('/:id/generate', generateHandler);
router.post('/:id/regenerate', validateBody(GenerateExperienceSchema), regenerateHandler);

export default router;
