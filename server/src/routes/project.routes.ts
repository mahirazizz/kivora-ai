import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.middleware';
import { validateBody } from '../middleware/validate.middleware';
import {
  createProjectHandler,
  getProjectsHandler,
  updateProjectHandler,
  deleteProjectHandler,
  getProjectHandler,
} from '../controller/project.controller';
import { ProjectCreateSchema, ProjectUpdateSchema } from '../schemas/project.schema';

const router = Router();

router.use(authMiddleware);

router.post('/', validateBody(ProjectCreateSchema), createProjectHandler);
router.get('/', getProjectsHandler);
router.get('/:id', getProjectHandler);
router.put('/:id', validateBody(ProjectUpdateSchema), updateProjectHandler);
router.delete('/:id', deleteProjectHandler);

export default router;
