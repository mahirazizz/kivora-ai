import { prisma } from "../config/database.js";
import type { AnalyticsEventInput } from "../schemas/analytics.schema.js";
import type {
  AnalyticsSummary,
  RecentEvent,
} from "../types/analytics.types.js";

export class AnalyticsService {
  static async trackEvent(data: AnalyticsEventInput) {
    return prisma.analyticsEvent.create({
      data: {
        projectId: data.projectId,
        eventType: data.eventType,
        metadata: data.metadata ?? {},
      },
    });
  }

  static async getProjectAnalytics(
    projectId: string
  ): Promise<AnalyticsSummary> {
    const events = await prisma.analyticsEvent.findMany({
      where: {
        projectId,
      },
    });

    const views = events.filter(
      (event) => event.eventType === "VIEW"
    ).length;

    const interactions = events.filter(
      (event) => event.eventType === "INTERACTION"
    ).length;

    const ctaClicks = events.filter(
      (event) => event.eventType === "CTA_CLICK"
    ).length;

    const regenerations = events.filter(
      (event) => event.eventType === "REGENERATE"
    ).length;

    const engagementRate =
      views > 0
        ? Number(
            (((interactions + ctaClicks) / views) * 100).toFixed(1)
          )
        : 0;

    return {
      views,
      interactions,
      ctaClicks,
      engagementRate,
      regenerations,
    };
  }

  static async getRecentEvents(
    projectId: string,
    limit = 20
  ): Promise<RecentEvent[]> {
    const events = await prisma.analyticsEvent.findMany({
      where: {
        projectId,
      },
      orderBy: {
        createdAt: "desc",
      },
      take: limit,
    });

    return events.map((event) => ({
      id: event.id,
      eventType: event.eventType,
      metadata: event.metadata as Record<string, unknown>,
      createdAt: event.createdAt,
    }));
  }
}