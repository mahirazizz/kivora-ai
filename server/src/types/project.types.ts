export type ProjectStatus = 'DRAFT' | 'GENERATED';

export interface ProjectCreateRequest {
  name: string;
  description: string;
  audience: string;
  tone: string;
}

export interface ProjectUpdateRequest {
  name?: string;
  description?: string;
  audience?: string;
  tone?: string;
  status?: ProjectStatus;
}

export interface Project {
  id: string;
  userId: string;
  name: string;
  description: string;
  audience: string;
  tone: string;
  status: ProjectStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface GeneratedExperience {
  id: string;
  projectId: string;
  headline: string;
  subheadline: string;
  benefits: string[];
  cta: string;
  visualStyle: string;
  audience: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface GenerateExperienceRequest {
  audience?: string;
  tone?: string;
  visualStyle?: string;
}
