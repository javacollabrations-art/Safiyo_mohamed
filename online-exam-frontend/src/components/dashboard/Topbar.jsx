import { Bell, Menu, Search } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export function Topbar({ onMenu, sidebarOpen }) {
  const { user, primaryRole } = useAuth();
  const initials = user?.fullName?.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase() || 'EV';
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-white/10 bg-[#0c0e0f]/90 px-5 text-white backdrop-blur-xl sm:px-8">
      <div className="flex items-center gap-4"><button type="button" onClick={onMenu} className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 hover:border-primary hover:text-primary" aria-label="Toggle dashboard navigation" aria-expanded={sidebarOpen}><Menu size={20} /></button><div className="hidden items-center gap-3 rounded-lg border border-white/10 bg-white/[0.025] px-4 py-2.5 text-slate-500 md:flex"><Search size={16} /><span className="text-xs">Search workspace</span><kbd className="ml-8 text-[10px]">⌘K</kbd></div></div>
      <div className="flex items-center gap-3"><button className="relative grid h-10 w-10 place-items-center rounded-lg border border-white/10 text-slate-400 hover:border-primary hover:text-primary"><Bell size={18} /><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-primary-gradient" /></button><div className="flex items-center gap-3 border-l border-white/10 pl-3"><span className="grid h-10 w-10 place-items-center rounded-lg bg-primary-gradient text-xs font-bold text-white">{initials}</span><div className="hidden sm:block"><p className="text-sm font-semibold leading-none">{user?.fullName}</p><p className="mt-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">{primaryRole}</p></div></div></div>
    </header>
  );
}
