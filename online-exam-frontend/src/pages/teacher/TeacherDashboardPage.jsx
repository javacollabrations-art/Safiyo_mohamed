import { BarChart3, ClipboardCheck, FileQuestion, ListChecks, ShieldAlert } from 'lucide-react';
import { PerformanceChart } from '../../components/dashboard/DashboardCharts';
import { RecentExams } from '../../components/dashboard/RecentTable';
import { StatCard } from '../../components/dashboard/StatCard';
import { ErrorState, LoadingState } from '../../components/common/FeedbackStates';
import { PageHeader } from '../../components/common/PageHeader';
import { useAuth } from '../../context/AuthContext';
import { useApi } from '../../hooks/useApi';
import { dashboardService } from '../../services/dashboardService';
import { formatPercent } from '../../utils/formatters';

export default function TeacherDashboardPage() {
  const { user } = useAuth();
  const { data, loading, error, refetch } = useApi(() => dashboardService.teacher(user.userId), [user.userId]);
  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;
  return <><PageHeader eyebrow="Teacher workspace" title={`Welcome, ${data.teacherName || user.fullName}`} description="Prepare assessments, follow live participation, review answers, and turn results into teaching decisions." /><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5"><StatCard label="My questions" value={data.totalQuestions} helper={`${data.activeQuestions || 0} active · Open bank`} icon={FileQuestion} to="/app/teacher/questions" /><StatCard label="My exams" value={data.totalExams} helper={`${data.publishedExams || 0} published · Manage exams`} icon={ClipboardCheck} tone="wine" to="/app/teacher/exams" /><StatCard label="Live sessions" value={data.liveSessions} helper={`${data.totalExamSessions || 0} total attempts · View exams`} icon={BarChart3} tone="emerald" to="/app/teacher/exams" /><StatCard label="Pending reviews" value={data.pendingManualReviews} helper={`${data.completedManualReviews || 0} completed · Grade now`} icon={ListChecks} tone="ink" to="/app/teacher/reviews" /><StatCard label="Integrity alerts" value={data.cheatEvents} helper="Open recorded exam events" icon={ShieldAlert} tone="wine" to="/app/teacher/cheat-logs" /></div><div className="mt-6 grid gap-6 xl:grid-cols-[1.05fr_.95fr]"><RecentExams exams={data.recentExams} title="My recent examinations" /><PerformanceChart data={data.examPerformance} /></div><div className="mt-6 grid gap-4 sm:grid-cols-2"><div className="surface p-7"><p className="text-xs font-bold uppercase tracking-wider text-slate-400">Average student score</p><p className="mt-4 text-5xl font-semibold tracking-[-.05em] text-primary">{formatPercent(data.averageStudentScore)}</p></div><div className="surface p-7"><p className="text-xs font-bold uppercase tracking-wider text-slate-400">Overall pass rate</p><p className="mt-4 text-5xl font-semibold tracking-[-.05em] text-wine">{formatPercent(data.passRate)}</p></div></div></>;
}
