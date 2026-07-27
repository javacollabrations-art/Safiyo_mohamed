import { ChevronRight } from 'lucide-react';
import { EmptyState } from '../common/FeedbackStates';
import { StatusBadge } from '../common/StatusBadge';
import { formatDate } from '../../utils/formatters';

export function RecentExams({ exams = [], title = 'Recent examinations' }) {
  return <div className="table-shell"><div className="flex items-center justify-between border-b border-white/10 p-5"><div><h2 className="text-sm font-semibold">{title}</h2><p className="mt-1 text-xs text-slate-400">Latest records from the platform</p></div><ChevronRight size={18} className="text-slate-300" /></div>{!exams.length ? <EmptyState /> : <div className="overflow-x-auto"><table className="w-full"><thead className="table-head"><tr><th className="px-5 py-3">Examination</th><th className="px-5 py-3">Schedule</th><th className="px-5 py-3">Status</th><th className="px-5 py-3 text-right">Attempts</th></tr></thead><tbody className="divide-y divide-white/10">{exams.map((exam) => <tr key={exam.examId}><td className="px-5 py-4"><p className="text-sm font-semibold">{exam.title}</p><p className="mt-1 text-xs text-slate-400">{exam.durationMinutes || 0} minutes</p></td><td className="whitespace-nowrap px-5 py-4 text-xs text-slate-500">{formatDate(exam.startTime, { hour: undefined, minute: undefined })}</td><td className="px-5 py-4"><StatusBadge value={exam.status} /></td><td className="px-5 py-4 text-right text-sm font-semibold">{exam.attempts || 0}</td></tr>)}</tbody></table></div>}</div>;
}
