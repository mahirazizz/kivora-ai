import { db } from '../config/database.js';
import { AppError } from '../middleware/error.middleware.js';
import type { ProjectCreateRequest, ProjectUpdateRequest } from '../types/project.types.js';

export class ProjectService {
  static async createProject(userId: string, input: ProjectCreateRequest) {
    const project = await db.project.create({
      data: {
        userId,
        name: input.name.trim(),
        description: input.description.trim(),
        audience: input.audience,
        tone: input.tone,
        status: 'DRAFT',
      },
    });

    return project;
  }

  static async getProjects(userId: string, page = 1, limit = 10) {
    const skip = (page - 1) * limit;

    const [projects, total] = await Promise.all([
      db.project.findMany({
        where: {
          userId,
        },
        include: {
          generatedExperience: true,
          _count: {
            select: {
              analyticsEvents: true,
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
        skip,
        take: limit,
      }),

      db.project.count({
        where: {
          userId,
        },
      }),
    ]);

    return {
      projects,
      total,
    };
  }

  static async getProject(userId: string, projectId: string) {
    const project = await db.project.findFirst({
      where: {
        id: projectId,
        userId,
      },
      include: {
        generatedExperience: true,
        _count: {
          select: {
            analyticsEvents: true,
          },
        },
      },
    });

    if (!project) {
      throw new AppError('Project not found', 'PROJECT_NOT_FOUND', 404);
    }

    return project;
  }

  static async updateProject(userId: string, projectId: string, input: ProjectUpdateRequest) {
    // Verify ownership first.
    await ProjectService.getProject(userId, projectId);

    const updated = await db.project.update({
      where: {
        id: projectId,
      },
      data: {
        ...(input.name !== undefined ? { name: input.name.trim() } : {}),

        ...(input.description !== undefined ? { description: input.description.trim() } : {}),

        ...(input.audience !== undefined ? { audience: input.audience } : {}),

        ...(input.tone !== undefined ? { tone: input.tone } : {}),
      },
    });

    return updated;
  }

  static async deleteProject(userId: string, projectId: string) {
    // Verify ownership first.
    await ProjectService.getProject(userId, projectId);

    await db.project.delete({
      where: {
        id: projectId,
      },
    });
  }
}

// Named function exports used by project.controller
export const createProject = ProjectService.createProject.bind(ProjectService);
export const getProjects = ProjectService.getProjects.bind(ProjectService);
export const getProject = ProjectService.getProject.bind(ProjectService);
export const updateProject = ProjectService.updateProject.bind(ProjectService);
export const deleteProject = ProjectService.deleteProject.bind(ProjectService);
