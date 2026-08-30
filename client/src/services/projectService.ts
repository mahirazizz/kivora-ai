import type {
  ExperienceSettings,
  GeneratedExperience,
  Project,
  ProjectFormData,
} from "../types/project";
import { mockGeneratedExperience, mockProjects } from "../utils/mockData";

const STORAGE_KEY = "kivora-projects";

const readProjects = (): Project[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      const parsed = JSON.parse(stored) as Project[];
      if (Array.isArray(parsed) && parsed.length) {
        return parsed;
      }
    } catch {
      return mockProjects;
    }
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(mockProjects));
  return mockProjects;
};

export const getProjects = async (): Promise<Project[]> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return readProjects();
};

export const getProject = async (
  projectId: string,
): Promise<Project | undefined> => {
  await new Promise((resolve) => setTimeout(resolve, 350));
  return readProjects().find((project) => project.id === projectId);
};

export const createProject = async (
  data: ProjectFormData,
): Promise<Project> => {
  await new Promise((resolve) => setTimeout(resolve, 600));

  const projects = readProjects();
  const newProject: Project = {
    id: `p-${Date.now()}`,
    name: data.productName,
    description: data.description,
    audience: data.audience,
    tone: data.tone,
    status: "draft",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const updated = [newProject, ...projects];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return newProject;
};

export const generateExperience = async (
  data: ProjectFormData,
): Promise<GeneratedExperience> => {
  await new Promise((resolve) => setTimeout(resolve, 1200));

  return {
    ...mockGeneratedExperience,
    headline: `${data.productName} for the way you live.`.trim(),
    subheadline:
      data.description.substring(0, 120) || mockGeneratedExperience.subheadline,
    audience: data.audience,
    tone: data.tone,
    visualStyle: "modern",
  };
};

export const regenerateExperience = async (
  projectId: string,
  settings: ExperienceSettings,
): Promise<GeneratedExperience> => {
  await new Promise((resolve) => setTimeout(resolve, 800));

  const projects = readProjects();
  const existing = projects.find((project) => project.id === projectId);

  return {
    headline: existing?.name
      ? `${existing.name} feels premium.`
      : "Designed for momentum.",
    subheadline:
      "A refined interaction built around your audience and message.",
    benefits: [
      "Audience-first messaging",
      "Clear conversion path",
      "High contrast visuals",
    ],
    cta: "Start Now",
    visualStyle: settings.visualStyle || "modern",
    audience: settings.audience,
    tone: settings.tone,
  };
};

export const deleteProject = async (projectId: string): Promise<void> => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const projects = readProjects().filter((project) => project.id !== projectId);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
};
