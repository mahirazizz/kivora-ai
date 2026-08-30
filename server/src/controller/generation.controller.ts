import type { Request, Response } from "express";

import { successResponse } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  generateExperience,
  regenerateExperience,
} from "../services/generation.service.js";

export const generateHandler = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = req.user?.userId;
    const { id } = req.params;

    const experience = await generateExperience(userId, id);

    res.status(200).json(successResponse(experience));
  }
);

export const regenerateHandler = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = req.user?.userId;
    const { id } = req.params;

    const experience = await regenerateExperience(userId, id, req.body);

    res.status(200).json(successResponse(experience));
  }
);