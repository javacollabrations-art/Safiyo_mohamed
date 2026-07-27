import { Navigate, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from './components/routing/ProtectedRoute';
import { RoleRoute } from './components/routing/RoleRoute';
import { DashboardLayout } from './layouts/DashboardLayout';
import { PublicLayout } from './layouts/PublicLayout';
import ActivityPage from './pages/admin/ActivityPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminExamsPage from './pages/admin/AdminExamsPage';
import SubjectsPage from './pages/admin/SubjectsPage';
import UsersPage from './pages/admin/UsersPage';
import LoginPage from './pages/auth/LoginPage';
import UnauthorizedPage from './pages/auth/UnauthorizedPage';
import AboutPage from './pages/public/AboutPage';
import ContactPage from './pages/public/ContactPage';
import FeaturesPage from './pages/public/FeaturesPage';
import HomePage from './pages/public/HomePage';
import ExamBuilderPage from './pages/shared/ExamBuilderPage';
import NotFoundPage from './pages/shared/NotFoundPage';
import AvailableExamsPage from './pages/student/AvailableExamsPage';
import StudentDashboardPage from './pages/student/StudentDashboardPage';
import StudentResultsPage from './pages/student/StudentResultsPage';
import StudentResultReviewPage from './pages/student/StudentResultReviewPage';
import TakeExamPage from './pages/student/TakeExamPage';
import QuestionBankPage from './pages/teacher/QuestionBankPage';
import ReviewsPage from './pages/teacher/ReviewsPage';
import TeacherDashboardPage from './pages/teacher/TeacherDashboardPage';
import TeacherExamsPage from './pages/teacher/TeacherExamsPage';
import TeacherResultsPage from './pages/teacher/TeacherResultsPage';
import TeacherCheatLogsPage from './pages/teacher/TeacherCheatLogsPage';
import { ROLES } from './utils/constants';

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="features" element={<FeaturesPage />} />
        <Route path="contact" element={<ContactPage />} />
      </Route>
      <Route path="login" element={<LoginPage />} />
      <Route path="unauthorized" element={<UnauthorizedPage />} />

      <Route element={<ProtectedRoute />}>
        <Route path="app" element={<DashboardLayout />}>
          <Route index element={<Navigate to="/login" replace />} />
          <Route element={<RoleRoute allowedRoles={[ROLES.ADMIN]} />}>
            <Route path="admin" element={<AdminDashboardPage />} />
            <Route path="admin/users" element={<UsersPage />} />
            <Route path="admin/exams" element={<AdminExamsPage />} />
            <Route path="admin/exams/:examId/builder" element={<ExamBuilderPage />} />
            <Route path="admin/subjects" element={<SubjectsPage />} />
            <Route path="admin/activity" element={<ActivityPage />} />
          </Route>
          <Route element={<RoleRoute allowedRoles={[ROLES.TEACHER]} />}>
            <Route path="teacher" element={<TeacherDashboardPage />} />
            <Route path="teacher/exams" element={<TeacherExamsPage />} />
            <Route path="teacher/exams/:examId/builder" element={<ExamBuilderPage />} />
            <Route path="teacher/questions" element={<QuestionBankPage />} />
            <Route path="teacher/reviews" element={<ReviewsPage />} />
            <Route path="teacher/results" element={<TeacherResultsPage />} />
            <Route path="teacher/cheat-logs" element={<TeacherCheatLogsPage />} />
          </Route>
          <Route element={<RoleRoute allowedRoles={[ROLES.STUDENT]} />}>
            <Route path="student" element={<StudentDashboardPage />} />
            <Route path="student/exams" element={<AvailableExamsPage />} />
            <Route path="student/exams/:examId" element={<AvailableExamsPage />} />
            <Route path="student/exams/:examId/session/:sessionId" element={<TakeExamPage />} />
            <Route path="student/results" element={<StudentResultsPage />} />
            <Route path="student/results/:resultId/review" element={<StudentResultReviewPage />} />
          </Route>
        </Route>
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
