import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const tooltipStyle = { border: '1px solid rgba(255,255,255,.1)', borderRadius: 10, background: '#151718', color: '#fff', boxShadow: '0 20px 50px rgba(0,0,0,.35)', fontSize: 12 };

export function ActivityChart({ data = [] }) {
  const rows = data.map((item) => ({ ...item, label: item.date?.slice(5) || '' }));
  return <div className="surface p-6"><div><p className="text-sm font-semibold">Examination activity</p><p className="mt-1 text-xs text-slate-500">Attempts and completed sessions over time</p></div><div className="mt-7 h-64"><ResponsiveContainer width="100%" height="100%"><AreaChart data={rows}><defs><linearGradient id="activity" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8fbd36" stopOpacity={.3} /><stop offset="100%" stopColor="#688f25" stopOpacity={0} /></linearGradient></defs><CartesianGrid stroke="#292d2f" vertical={false} /><XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} /><YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} /><Tooltip contentStyle={tooltipStyle} /><Area type="monotone" dataKey="examAttempts" stroke="#82b12f" strokeWidth={2.5} fill="url(#activity)" /><Area type="monotone" dataKey="completedAttempts" stroke="#f8fafc" strokeWidth={2} fill="transparent" /></AreaChart></ResponsiveContainer></div></div>;
}

export function PerformanceChart({ data = [] }) {
  const rows = data.slice(0, 7).map((item) => ({ ...item, name: item.examTitle?.slice(0, 14) || 'Exam' }));
  return <div className="surface p-6"><div><p className="text-sm font-semibold">Exam performance</p><p className="mt-1 text-xs text-slate-500">Average score by examination</p></div><div className="mt-7 h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={rows}><defs><linearGradient id="performanceBar" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8fbd36" /><stop offset="100%" stopColor="#688f25" /></linearGradient></defs><CartesianGrid stroke="#292d2f" vertical={false} /><XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} /><YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} /><Tooltip contentStyle={tooltipStyle} /><Bar dataKey="averageScore" fill="url(#performanceBar)" radius={[4, 4, 0, 0]} /><Bar dataKey="passRate" fill="#f8fafc" radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer></div></div>;
}
