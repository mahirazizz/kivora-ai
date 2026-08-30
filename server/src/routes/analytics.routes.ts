import { Router } from 'express';
import { getProjectAnalytics, trackEvent } from '../controller/analytics.controller';
import { authMiddleware } from '../middleware/auth.middleware';
import { AnalyticsEventSchema } from '../schemas/analytics.schema';
import { validateBody } from '../middleware/validate.middleware';

const router = Router();

router.use(authMiddleware); // Apply authentication middleware to all routes

router.post('/events', validateBody(AnalyticsEventSchema), trackEvent);
router.get('/projects/:id/analytics', getProjectAnalytics);

export default router;
