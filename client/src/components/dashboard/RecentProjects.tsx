import type { Project } from "../../types/project";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface RecentProjectsProps {
  projects: Project[];
}

function RecentProjects({ projects }: RecentProjectsProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
      <div className="mb-5 flex items-center justify-between gap-4">
        <h3 className="text-xl font-semibold text-slate-900">
          Recent Projects
        </h3>
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600"
        >
          See all <ArrowRight size={15} />
        </Link>
      </div>

      <div className="space-y-4">
        {projects.slice(0, 4).map((project) => (
          <div
            key={project.id}
            className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3"
          >
            <div>
              <div className="font-medium text-slate-900">{project.name}</div>
              <div className="mt-1 text-xs text-slate-500">
                {project.audience} • {project.tone}
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs uppercase tracking-[0.12em] text-slate-500">
                Status
              </div>
              <div className="mt-1 text-sm font-semibold text-slate-700">
                {project.status}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecentProjects;
