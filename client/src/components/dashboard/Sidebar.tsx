import {
  BarChart3,
  LayoutGrid,
  LogOut,
  Settings,
  Sparkles,
} from "lucide-react";
import { NavLink } from "react-router-dom";

interface SidebarProps {
  onLogout: () => void;
}

const items = [
  { label: "Dashboard", path: "/dashboard", icon: LayoutGrid },
  { label: "Projects", path: "/projects", icon: Sparkles },
  { label: "Analytics", path: "/analytics", icon: BarChart3 },
  { label: "Settings", path: "/dashboard", icon: Settings },
];

function Sidebar({ onLogout }: SidebarProps) {
  return (
    <aside className="hidden w-72 border-r border-slate-200 bg-white/80 p-5 backdrop-blur lg:flex lg:flex-col">
      <div className="flex items-center gap-3 px-3 pb-6 pt-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-sm font-bold text-white">
          K
        </div>
        <div>
          <div className="text-lg font-semibold text-slate-900">Kivora AI</div>
        </div>
      </div>

      <nav className="mt-4 space-y-1">
        {items.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={label}
            to={path}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                isActive
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto border-t border-slate-200 pt-4">
        <button
          type="button"
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
