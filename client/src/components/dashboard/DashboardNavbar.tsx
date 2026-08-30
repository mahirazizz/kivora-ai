import { Bell, Menu, Search, Sparkles } from "lucide-react";

interface DashboardNavbarProps {
  title: string;
  subtitle: string;
  onMenuClick: () => void;
}

function DashboardNavbar({
  title,
  subtitle,
  onMenuClick,
}: DashboardNavbarProps) {
  return (
    <header className="border-b border-slate-200 bg-white/80 px-4 py-4 backdrop-blur sm:px-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 lg:hidden"
            aria-label="Open navigation menu"
          >
            <Menu size={18} />
          </button>
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">
              Workspace
            </div>
            <h1 className="text-xl font-semibold text-slate-900">{title}</h1>
          </div>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-500">
            <Search size={16} />
            <span>Search projects</span>
          </div>
          <button
            type="button"
            className="relative rounded-xl border border-slate-200 bg-white p-2 text-slate-600"
          >
            <Bell size={18} />
            <span className="absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-full bg-indigo-600" />
          </button>
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2 py-1.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700">
              <Sparkles size={16} />
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-800">Ariana</div>
              <div className="text-[11px] text-slate-500">{subtitle}</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default DashboardNavbar;
