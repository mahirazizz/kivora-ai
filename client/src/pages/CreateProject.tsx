import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles } from "lucide-react";
import Button from "../components/common/Button";
import GenerationLoader from "../components/project/GenerationLoader";
import ProjectForm from "../components/project/ProjectForm";
import { createProject, generateExperience } from "../services/projectService";
import type { ProjectFormData } from "../types/project";

function CreateProject() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [generatedProjectId, setGeneratedProjectId] = useState<string | null>(
    null,
  );

  const handleSubmit = async (data: ProjectFormData) => {
    setIsLoading(true);

    try {
      const created = await createProject(data);
      const experience = await generateExperience(data);

      const project = {
        ...created,
        status: "generated" as const,
        updatedAt: new Date().toISOString(),
        experience,
      };

      const projects = JSON.parse(
        localStorage.getItem("kivora-projects") ?? "[]",
      ) as Array<Record<string, unknown>>;
      const nextProjects = projects.map((item) =>
        item.id === created.id ? project : item,
      );
      localStorage.setItem("kivora-projects", JSON.stringify(nextProjects));

      setGeneratedProjectId(created.id);
      navigate(`/projects/${created.id}`, { state: { project } });
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-card sm:p-6">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-indigo-700">
          <Sparkles size={12} />
          AI designer
        </div>
        <h2 className="text-3xl font-semibold text-slate-900">
          Create AI Experience
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Describe the product, audience, and tone to generate an interactive
          experience.
        </p>
      </div>

      {isLoading ? (
        <GenerationLoader />
      ) : (
        <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-card sm:p-6">
          <ProjectForm onSubmit={handleSubmit} isLoading={isLoading} />
        </div>
      )}

      {generatedProjectId && (
        <Button
          type="button"
          variant="ghost"
          onClick={() => navigate("/projects")}
        >
          Return to Projects
        </Button>
      )}
    </div>
  );
}

export default CreateProject;
