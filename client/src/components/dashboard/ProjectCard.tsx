import { ArrowUpRight, Clock3, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import type { Project } from "../../types/project";

interface ProjectCardProps {
  project: Project;
}

function ProjectCard({ project }: ProjectCardProps) {
  const updatedLabel = new Date(project.updatedAt).toLocaleDateString(
    undefined,
    {
      month: "short",
      day: "numeric",
    },
  );

  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-card transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="mb-2 inline-flex rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-indigo-700">
            {project.status}
          </div>
          <h3 className="text-lg font-semibold text-slate-900">
            {project.name}
          </h3>
        </div>
        <div className="rounded-xl bg-slate-100 p-2 text-slate-600">
          <Sparkles size={16} />
        </div>
      </div>

      <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
        {project.description}
      </p>

      <div className="mt-4 grid gap-2 text-xs text-slate-500 sm:grid-cols-2">
        <div>
          <span className="font-medium text-slate-500">Audience:</span>{" "}
          {project.audience}
        </div>
        <div>
          <span className="font-medium text-slate-500">Tone:</span>{" "}
          {project.tone}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4 text-xs text-slate-500">
        <div className="flex items-center gap-1.5">
          <Clock3 size={14} />
          Updated {updatedLabel}
        </div>
        <Link
          to={`/projects/${project.id}`}
          className="inline-flex items-center gap-1.5 font-semibold text-indigo-600 transition group-hover:text-indigo-500"
        >
          Open <ArrowUpRight size={14} />
        </Link>
      </div>
    </div>
  );
}

export default ProjectCard;
