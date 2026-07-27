import { Activity, ClipboardCheck, FileQuestion, ShieldAlert, UsersRound } from 'lucide-react';
import { ActivityChart, PerformanceChart } from '../../components/dashboard/DashboardCharts';
import { RecentExams } from '../../components/dashboard/RecentTable';
import { StatCard } from '../../components/dashboard/StatCard';
import { ErrorState, LoadingState } from '../../components/common/FeedbackStates';
import { PageHeader } from '../../components/common/PageHeader';
import { dashboardService } from '../../services/dashboardService';
import { useApi } from '../../hooks/useApi';
import { formatPercent } from '../../utils/formatters';

export default function AdminDashboardPage() {
  const { data, loading, error, refetch } = useApi(() => dashboardService.admin(), []);
  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;
  return <><PageHeader eyebrow="System command center" title="Platform overview" description="A real-time view of users, examination delivery, outcomes, activity, and integrity." /><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5"><StatCard label="Total users" value={data.totalUsers} helper={`${data.activeUsers || 0} active`} icon={UsersRound} to="/app/admin/users" /><StatCard label="Examinations" value={data.totalExams} helper={`${data.publishedExams || 0} published`} icon={ClipboardCheck} tone="wine" to="/app/admin/exams" /><StatCard label="Question bank" value={data.totalQuestions} helper={`${data.activeQuestions || 0} active`} icon={FileQuestion} tone="ink" to="/app/admin/exams" /><StatCard label="Pass rate" value={formatPercent(data.passRate)} helper={`${data.totalResults || 0} results`} icon={Activity} tone="emerald" to="/app/admin/exams" /><StatCard label="Security events" value={data.totalCheatEvents} helper={`${data.pendingManualReviews || 0} reviews pending`} icon={ShieldAlert} tone="wine" to="/app/admin/activity" /></div><div className="mt-6 grid gap-6 xl:grid-cols-2"><ActivityChart data={data.activityTrend} /><PerformanceChart data={data.examPerformance} /></div><div className="mt-6"><RecentExams exams={data.recentExams} /></div></>;
}
