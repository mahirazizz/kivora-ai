import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/common/Button";
import RecentProjects from "../components/dashboard/RecentProjects";
import StatsCard from "../components/dashboard/StatsCard";
import { useProjects } from "../hooks/useProjects";
import { DASHBOARD_STATS } from "../utils/constants";

function Dashboard() {
  const { projects, isLoading, error } = useProjects();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-[28px] border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 p-6 text-white shadow-soft md:flex-row md:items-center md:justify-between">
        <div>
          <div className="text-sm font-medium text-indigo-200">
            Good afternoon
          </div>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">
            Create something people remember.
          </h2>
        </div>
        <Link to="/projects/new">
          <Button
            variant="secondary"
            className="border border-white/10 bg-white/10 text-white hover:bg-white/15"
          >
            <Sparkles size={16} />+ Create AI Experience
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {DASHBOARD_STATS.map((stat) => (
          <StatsCard key={stat.label} label={stat.label} value={stat.value} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h3 className="text-xl font-semibold text-slate-900">
              Recent Projects
            </h3>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600"
            >
              View all <ArrowRight size={15} />
            </Link>
          </div>

          {isLoading ? (
            <div className="flex min-h-[180px] items-center justify-center text-sm text-slate-500">
              Loading projects…
            </div>
          ) : error ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {projects.slice(0, 4).map((project) => (
                <div
                  key={project.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <div className="text-lg font-semibold text-slate-900">
                      {project.name}
                    </div>
                    <span className="rounded-full bg-indigo-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-indigo-700">
                      {project.status}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600">
                    {project.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                    <span>{project.audience}</span>
                    <span>{project.tone}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <RecentProjects projects={projects} />
      </div>
    </div>
  );
}

export default Dashboard;
