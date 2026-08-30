export type AnalyticsEventType = 'VIEW' | 'HOVER' | 'INTERACTION' | 'CTA_CLICK' | 'REGENERATE';

export interface AnalyticsEventRequest {
  projectId: string;
  eventType: AnalyticsEventType;
  metadata?: Record<string, unknown>;
}

export interface AnalyticsEvent {
  id: string;
  projectId: string;
  eventType: AnalyticsEventType;
  metadata: Record<string, unknown> | null;
  createdAt: Date;
}

export interface AnalyticsStats {
  views: number;
  interactions: number;
  ctaClicks: number;
  hovers: number;
  regenerations: number;
  engagementRate: number;
  recentEvents: AnalyticsEvent[];
}

// Used by AnalyticsService.getProjectAnalytics
export interface AnalyticsSummary {
  views: number;
  interactions: number;
  ctaClicks: number;
  engagementRate: number;
  regenerations: number;
}

// Used by AnalyticsService.getRecentEvents
export interface RecentEvent {
  id: string;
  eventType: string;
  metadata: Record<string, unknown> | null;
  createdAt: Date;
}
