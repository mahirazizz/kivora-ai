import type { Request, Response } from "express";

import { AnalyticsService } from "../services/analytics.service.js";
import { ProjectService } from "../services/project.service.js";
import { successResponse } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const trackEvent = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = req.user.userId;
    const { projectId } = req.body;

    // Verify that the authenticated user owns the project.
    await ProjectService.getProject(userId, projectId);

    const event = await AnalyticsService.trackEvent({
      ...req.body,
      userId,
    });

    res.status(201).json(successResponse(event));
  }
);

export const getProjectAnalytics = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = req.user.userId;
    const { id } = req.params;

    // Verify that the authenticated user owns the project.
    await ProjectService.getProject(userId, id);

    const analytics =
      await AnalyticsService.getProjectAnalytics(id);

    const recentEvents =
      await AnalyticsService.getRecentEvents(id);

    res.status(200).json(
      successResponse({
        ...analytics,
        recentEvents,
      })
    );
  }
);