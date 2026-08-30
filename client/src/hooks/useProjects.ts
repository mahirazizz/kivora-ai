import { useEffect, useState } from "react";
import { getProjects } from "../services/projectService";
import type { Project } from "../types/project";

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setIsLoading(true);
        const data = await getProjects();
        setProjects(data);
        setError(null);
      } catch (loadError) {
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load projects.",
        );
      } finally {
        setIsLoading(false);
      }
    };

    void fetchProjects();
  }, []);

  return { projects, isLoading, error, setProjects };
}
