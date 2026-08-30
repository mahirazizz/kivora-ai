export type ProjectStatus = "draft" | "generated";

export interface Project {
  id: string;
  name: string;
  description: string;
  audience: string;
  tone: string;
  status: ProjectStatus;
  createdAt: string;
  updatedAt: string;
  experience?: GeneratedExperience;
}

export interface GeneratedExperience {
  headline: string;
  subheadline: string;
  benefits: string[];
  cta: string;
  visualStyle: string;
  audience: string;
  tone: string;
}

export interface ProjectFormData {
  productName: string;
  description: string;
  audience: string;
  tone: string;
}

export interface ExperienceSettings {
  tone: string;
  audience: string;
  visualStyle: string;
}
