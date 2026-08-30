import type { Request, Response } from "express";

import { successResponse } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  getCurrentUser,
  loginUser,
  registerUser,
} from "../services/auth.service.js";

export const register = asyncHandler(
  async (req: Request, res: Response) => {
    const result = await registerUser(req.body);

    res.status(201).json(successResponse(result));
  }
);

export const login = asyncHandler(
  async (req: Request, res: Response) => {
    const result = await loginUser(req.body);

    res.status(200).json(successResponse(result));
  }
);

export const getMe = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = req.user?.userId;

    const user = await getCurrentUser(userId);

    res.status(200).json(successResponse({ user }));
  }
);