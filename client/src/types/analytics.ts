export type EventType =
  | "VIEW"
  | "HOVER"
  | "INTERACTION"
  | "CTA_CLICK"
  | "REGENERATE";

export interface Analytics {
  views: number;
  interactions: number;
  ctaClicks: number;
  engagementRate: number;
}

export interface RecentEvent {
  id: string;
  type: EventType;
  title: string;
  timestamp: string;
  value: string;
}
