import type { Analytics, RecentEvent } from "../types/analytics";
import type { Project, GeneratedExperience } from "../types/project";
import type { User } from "../types/auth";

export const mockGeneratedExperience: GeneratedExperience = {
  headline: "Move Smarter. Live Stronger.",
  subheadline: "Technology designed around your everyday life.",
  benefits: [
    "Long-lasting battery",
    "Built-in GPS",
    "Advanced fitness tracking",
  ],
  cta: "Explore Now",
  visualStyle: "modern",
  audience: "Young Professionals",
  tone: "Energetic",
};

export const mockProjects: Project[] = [
  {
    id: "p-101",
    name: "SmartWatch Launch",
    description:
      "Launch campaign for a premium wearable product designed for health and performance.",
    audience: "Young Professionals",
    tone: "Energetic",
    status: "generated",
    createdAt: "2026-08-03T10:00:00.000Z",
    updatedAt: "2026-08-26T12:30:00.000Z",
    experience: {
      headline: "Let your day move with you.",
      subheadline: "Small upgrades, big momentum.",
      benefits: [
        "All-day health tracking",
        "Instant coaching",
        "Fast charging",
      ],
      cta: "Shop the Launch",
      visualStyle: "modern",
      audience: "Young Professionals",
      tone: "Energetic",
    },
  },
  {
    id: "p-102",
    name: "Urban Coffee Campaign",
    description:
      "City-first coffee brand story that turns local routine into immersive brand moments.",
    audience: "Gen Z",
    tone: "Creative",
    status: "generated",
    createdAt: "2026-08-09T09:00:00.000Z",
    updatedAt: "2026-08-27T09:15:00.000Z",
    experience: {
      headline: "Find your favorite corner of the city.",
      subheadline: "Freshly brewed energy for every neighborhood ritual.",
      benefits: ["Local roasts", "Weekend drops", "Barista picks"],
      cta: "Discover the Ritual",
      visualStyle: "bold",
      audience: "Gen Z",
      tone: "Creative",
    },
  },
  {
    id: "p-103",
    name: "Travel App Promotion",
    description:
      "A travel discovery experience that makes every destination feel personal and effortless.",
    audience: "Students",
    tone: "Casual",
    status: "generated",
    createdAt: "2026-08-12T08:10:00.000Z",
    updatedAt: "2026-08-28T15:40:00.000Z",
    experience: {
      headline: "Pack light. Explore more.",
      subheadline: "Trips built around your pace and your plans.",
      benefits: [
        "Smart itinerary building",
        "Budget tracking",
        "Instant local tips",
      ],
      cta: "Plan Your Escape",
      visualStyle: "immersive",
      audience: "Students",
      tone: "Casual",
    },
  },
  {
    id: "p-104",
    name: "Fitness Product Campaign",
    description:
      "Interactive brand experience for a connected training product with wellness tracking.",
    audience: "Parents",
    tone: "Minimal",
    status: "draft",
    createdAt: "2026-08-18T13:42:00.000Z",
    updatedAt: "2026-08-28T11:05:00.000Z",
  },
  {
    id: "p-105",
    name: "B2B Growth Platform",
    description:
      "A polished landing experience for a sales productivity and automation platform.",
    audience: "Business Professionals",
    tone: "Professional",
    status: "generated",
    createdAt: "2026-08-20T15:15:00.000Z",
    updatedAt: "2026-08-28T08:22:00.000Z",
    experience: {
      headline: "Turn pipeline noise into momentum.",
      subheadline: "Operational clarity for teams that want to move faster.",
      benefits: [
        "Forecasting insights",
        "Automated follow-ups",
        "Customer visibility",
      ],
      cta: "Book a Demo",
      visualStyle: "premium",
      audience: "Business Professionals",
      tone: "Professional",
    },
  },
];

export const mockUser: User = {
  id: "u-1",
  name: "Ariana Brooks",
  email: "ariana@kivora.ai",
  role: "user",
};

export const mockAnalytics: Analytics = {
  views: 18420,
  interactions: 6432,
  ctaClicks: 1285,
  engagementRate: 31.2,
};

export const mockRecentEvents: RecentEvent[] = [
  {
    id: "e-1",
    type: "VIEW",
    title: "Landing page viewed",
    timestamp: "2m ago",
    value: "1,240",
  },
  {
    id: "e-2",
    type: "HOVER",
    title: "Feature cards hovered",
    timestamp: "18m ago",
    value: "742",
  },
  {
    id: "e-3",
    type: "INTERACTION",
    title: "FAQ expanded",
    timestamp: "43m ago",
    value: "324",
  },
  {
    id: "e-4",
    type: "CTA_CLICK",
    title: "Primary CTA clicks",
    timestamp: "1h ago",
    value: "198",
  },
  {
    id: "e-5",
    type: "REGENERATE",
    title: "Experience regenerated",
    timestamp: "2h ago",
    value: "5",
  },
];
