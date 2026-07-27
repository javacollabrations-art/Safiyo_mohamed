const colors = {
  PUBLISHED: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  PASSED: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  PASS: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  ACTIVE: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  SUBMITTED: 'bg-primary/[0.06] text-blue-700 ring-blue-200',
  IN_PROGRESS: 'bg-amber-50 text-amber-700 ring-amber-200',
  DRAFT: 'bg-white/[0.06] text-slate-200 ring-slate-200',
  CLOSED: 'bg-white/[0.06] text-slate-200 ring-slate-200',
  FAILED: 'bg-rose-50 text-rose-700 ring-rose-200',
  FAIL: 'bg-rose-50 text-rose-700 ring-rose-200',
  EXPIRED: 'bg-rose-50 text-rose-700 ring-rose-200',
};

export function StatusBadge({ value }) {
  const text = value === true ? 'Active' : value === false ? 'Disabled' : String(value || 'Unknown').replaceAll('_', ' ');
  const key = value === true ? 'ACTIVE' : value === false ? 'FAILED' : String(value || '').toUpperCase();
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ring-1 ring-inset ${colors[key] || 'bg-violet-50 text-violet-700 ring-violet-200'}`}>{text}</span>;
}
