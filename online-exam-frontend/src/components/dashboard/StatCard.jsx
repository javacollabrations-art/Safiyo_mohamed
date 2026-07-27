import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function StatCard({ label, value, helper, icon: Icon, tone = 'primary', to }) {
  const tones = { primary: 'bg-primary-gradient text-ink', wine: 'bg-wine text-ink', ink: 'bg-[#25292a] text-white', emerald: 'bg-emerald-600 text-white' };

  const content = <><div className="flex items-start justify-between"><span className={`grid h-11 w-11 place-items-center rounded-lg ${tones[tone]}`}><Icon size={20} /></span><ArrowUpRight className="text-slate-400 group-hover:text-primary" size={18} /></div><p className="mt-6 text-3xl font-bold tracking-[-0.04em] text-white">{value ?? 0}</p><p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">{label}</p>{helper && <p className="mt-3 text-xs text-slate-500">{helper}</p>}</>;

  const className = "surface card-lift group block p-5";

  return to
    ? <Link to={to} className={className} aria-label={`Open ${label}`}>{content}</Link>
    : <div className={className}>{content}</div>;
}
