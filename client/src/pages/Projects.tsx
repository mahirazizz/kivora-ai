import { useEffect, useMemo, useState } from "react";
import { Plus, Search, SlidersHorizontal } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/common/Button";
import EmptyState from "../components/common/EmptyState";
import LoadingSpinner from "../components/common/LoadingSpinner";
import ProjectCard from "../components/dashboard/ProjectCard";
import { getProjects } from "../services/projectService";
import type { Project } from "../types/project";

function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"updatedAt" | "name" | "status">(
    "updatedAt",
  );

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setIsLoading(true);
        const data = await getProjects();
        setProjects(data);
      } catch (fetchError) {
        setError(
          fetchError instanceof Error
            ? fetchError.message
            : "Unable to load projects.",
        );
      } finally {
        setIsLoading(false);
      }
    };

    void fetchProjects();
  }, []);

  const filteredProjects = useMemo(() => {
    const filtered = projects.filter((project) => {
      const query = search.toLowerCase();
      return (
        project.name.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.audience.toLowerCase().includes(query)
      );
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === "status") {
        return a.status.localeCompare(b.status);
      }
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });
  }, [projects, search, sortBy]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-[28px] border border-slate-200 bg-white p-5 shadow-card sm:p-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">
            Workspace
          </div>
          <h2 className="mt-2 text-3xl font-semibold text-slate-900">
            Projects
          </h2>
        </div>
        <Link to="/projects/new">
          <Button variant="primary" icon={<Plus size={16} />}>
            Create project
          </Button>
        </Link>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full max-w-md">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={16}
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm text-slate-900 focus:border-indigo-400 focus:outline-none focus:ring-4 focus:ring-indigo-100"
              placeholder="Search projects"
              aria-label="Search projects"
            />
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700">
              <SlidersHorizontal size={15} />
              <select
                value={sortBy}
                onChange={(event) =>
                  setSortBy(
                    event.target.value as "updatedAt" | "name" | "status",
                  )
                }
                className="bg-transparent text-sm text-slate-800 focus:outline-none"
                aria-label="Sort projects"
              >
                <option value="updatedAt">Recent</option>
                <option value="name">Name</option>
                <option value="status">Status</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {isLoading ? (
        <LoadingSpinner message="Loading projects" />
      ) : error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      ) : filteredProjects.length === 0 ? (
        <EmptyState
          title="No projects yet"
          description="Create your first AI experience to start building a personalized campaign preview."
          action={
            <Link to="/projects/new">
              <Button variant="primary">Create project</Button>
            </Link>
          }
        />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Projects;
