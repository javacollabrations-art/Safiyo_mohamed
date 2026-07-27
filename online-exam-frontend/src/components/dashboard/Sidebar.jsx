import { LogOut, PanelLeftClose, ShieldCheck } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { navigation, roleDescriptions } from '../../data/navigation';
import { Logo } from '../common/Logo';

export function Sidebar({ open, onClose }) {
  const { primaryRole, logout } = useAuth();
  const items = navigation[primaryRole] || [];
  const closeOnSmallScreen = () => {
    if (window.matchMedia('(max-width: 1023px)').matches) onClose();
  };
  return (
    <>
      <button
        type="button"
        className={`dashboard-sidebar-backdrop fixed inset-0 z-40 bg-ink/60 ${open ? 'is-open' : ''}`}
        onClick={onClose}
        aria-label="Close navigation"
        tabIndex={open ? 0 : -1}
      />
      <aside
        className={`dashboard-sidebar fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col border-r border-white/10 bg-[#090b0c] text-white ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
        inert={open ? undefined : ''}
      >
        <div className="flex h-24 items-center justify-between border-b border-white/10 px-7"><Logo light /><button type="button" onClick={onClose} className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-white/60 hover:border-primary hover:text-primary" aria-label="Collapse navigation"><PanelLeftClose size={18} /></button></div>
        <div className="mx-5 mt-6 border border-white/10 bg-white/[0.05] p-4">
          <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-lg bg-primary-gradient text-ink"><ShieldCheck size={19} /></span><div><p className="text-xs font-bold uppercase tracking-wider">{primaryRole}</p><p className="mt-1 text-[11px] text-white/50">{roleDescriptions[primaryRole]}</p></div></div>
        </div>
        <nav className="mt-7 flex-1 space-y-1 px-4">
          {items.map(({ label, to, icon: Icon }) => <NavLink key={to} to={to} end={to.split('/').length === 3} onClick={closeOnSmallScreen} className={({ isActive }) => `flex items-center gap-3 rounded-lg px-4 py-3.5 text-sm font-medium ${isActive ? 'bg-primary-gradient text-ink' : 'text-white/60 hover:bg-white/[0.06] hover:text-white'}`}><Icon size={18} />{label}</NavLink>)}
        </nav>
        <div className="border-t border-white/10 p-4"><button onClick={logout} className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-white/60 hover:bg-white/[0.06] hover:text-primary"><LogOut size={18} />Sign out</button></div>
      </aside>
    </>
  );
}
