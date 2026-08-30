import { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { logout } from '../services/authService';
import DashboardNavbar from '../components/dashboard/DashboardNavbar';
import Sidebar from '../components/dashboard/Sidebar';

function DashboardLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const pageTitles: Record<string, string> = {
    '/dashboard': 'Dashboard',
    '/projects': 'Projects',
    '/projects/new': 'Create AI Experience',
    '/projects/123': 'Project Details',
    '/analytics': 'Analytics',
  };

  const pageSubtitle = location.pathname.startsWith('/projects') ? 'Creativity workspace' : 'Growth workspace';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="flex min-h-screen">
        <Sidebar onLogout={handleLogout} />

        {mobileMenuOpen && (
          <div className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden" onClick={() => setMobileMenuOpen(false)} aria-hidden="true" />
        )}

        <div
          className={`fixed inset-y-0 left-0 z-50 w-72 -translate-x-full border-r border-slate-200 bg-white p-5 shadow-xl transition lg:hidden ${
            mobileMenuOpen ? 'translate-x-0' : ''
          }`}
        >
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-sm font-bold text-white">K</div>
              <div className="text-lg font-semibold text-slate-900">Kivora AI</div>
            </div>
            <button type="button" onClick={() => setMobileMenuOpen(false)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
              ×
            </button>
          </div>
          <nav className="space-y-2">
            {['/dashboard', '/projects', '/analytics'].map((path) => (
              <button
                key={path}
                type="button"
                onClick={() => {
                  navigate(path);
                  setMobileMenuOpen(false);
                }}
                className={`flex w-full items-center rounded-xl px-3 py-2.5 text-left text-sm font-medium ${
                  location.pathname === path ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600'
                }`}
              >
                {path === '/dashboard' ? 'Dashboard' : path === '/projects' ? 'Projects' : 'Analytics'}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex-1">
          <DashboardNavbar
            title={pageTitles[location.pathname] ?? 'Dashboard'}
            subtitle={pageSubtitle}
            onMenuClick={() => setMobileMenuOpen(true)}
          />
          <main className="p-4 sm:p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}

export default DashboardLayout;
