import type { Request, Response } from "express";

import { successResponse, paginatedResponse } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  createProject,
  getProjects,
  getProject,
  updateProject,
  deleteProject,
} from "../services/project.service.js";

export const createProjectHandler = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = req.user?.userId;
    const result = await createProject(userId, req.body);

    res.status(201).json(successResponse(result));
  }
);

export const getProjectsHandler = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = req.user?.userId;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;

    const { projects, total } = await getProjects(userId, page, limit);

    res.status(200).json(paginatedResponse(projects, total, page, limit));
  }
);

export const getProjectHandler = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = req.user?.userId;
    const { id } = req.params;

    const project = await getProject(userId, id);

    res.status(200).json(successResponse(project));
  }
);

export const updateProjectHandler = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = req.user?.userId;
    const { id } = req.params;

    const project = await updateProject(userId, id, req.body);

    res.status(200).json(successResponse(project));
  }
);

export const deleteProjectHandler = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = req.user?.userId;
    const { id } = req.params;

    await deleteProject(userId, id);

    res.status(200).json(successResponse({ message: "Project deleted successfully" }));
  }
);