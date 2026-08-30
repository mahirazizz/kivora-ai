import { mockAnalytics, mockRecentEvents } from "../utils/mockData";
import type { Analytics, RecentEvent } from "../types/analytics";

export const getProjectAnalytics = async (): Promise<Analytics> => {
  await new Promise((resolve) => setTimeout(resolve, 400));
  return mockAnalytics;
};

export const getRecentEvents = async (): Promise<RecentEvent[]> => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return mockRecentEvents;
};
