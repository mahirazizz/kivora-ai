export const AUDIENCE_OPTIONS = [
  "General",
  "Gen Z",
  "Students",
  "Young Professionals",
  "Parents",
  "Business Professionals",
] as const;

export const TONE_OPTIONS = [
  "Professional",
  "Creative",
  "Energetic",
  "Luxury",
  "Casual",
  "Minimal",
] as const;

export const DASHBOARD_STATS = [
  { label: "Total Projects", value: "24" },
  { label: "Generated Experiences", value: "18" },
  { label: "Total Views", value: "128.4K" },
  { label: "Engagement Rate", value: "31.2%" },
] as const;

export const NAV_ITEMS = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Projects", path: "/projects" },
  { label: "Analytics", path: "/analytics" },
  { label: "Settings", path: "/dashboard" },
] as const;
