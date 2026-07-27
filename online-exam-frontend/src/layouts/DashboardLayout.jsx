import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/dashboard/Sidebar';
import { Topbar } from '../components/dashboard/Topbar';

export function DashboardLayout() {
  const [menuOpen, setMenuOpen] = useState(() => (
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 1024px)').matches
      : false
  ));

  return (
    <div className="relative min-h-screen overflow-x-hidden text-white">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />

      <div className={`dashboard-shell relative z-10 ${menuOpen ? 'is-sidebar-open' : ''}`}>
        <Topbar
          sidebarOpen={menuOpen}
          onMenu={() => setMenuOpen((current) => !current)}
        />
        <main className="p-5 sm:p-8 lg:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
