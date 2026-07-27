import { Activity, BookOpenCheck, ClipboardCheck, FileQuestion, GraduationCap, LayoutDashboard, LibraryBig, ListChecks, ShieldAlert, UsersRound } from 'lucide-react';
import { ROLES } from '../utils/constants';

export const navigation = {
  [ROLES.ADMIN]: [
    { label: 'Overview', to: '/app/admin', icon: LayoutDashboard },
    { label: 'Users & roles', to: '/app/admin/users', icon: UsersRound },
    { label: 'Examinations', to: '/app/admin/exams', icon: ClipboardCheck },
    { label: 'Subjects', to: '/app/admin/subjects', icon: LibraryBig },
    { label: 'System activity', to: '/app/admin/activity', icon: Activity },
  ],
  [ROLES.TEACHER]: [
    { label: 'Overview', to: '/app/teacher', icon: LayoutDashboard },
    { label: 'My examinations', to: '/app/teacher/exams', icon: ClipboardCheck },
    { label: 'Question bank', to: '/app/teacher/questions', icon: FileQuestion },
    { label: 'Manual reviews', to: '/app/teacher/reviews', icon: ListChecks },
    { label: 'Student results', to: '/app/teacher/results', icon: GraduationCap },
    { label: 'Cheat logs', to: '/app/teacher/cheat-logs', icon: ShieldAlert },
  ],
  [ROLES.STUDENT]: [
    { label: 'Overview', to: '/app/student', icon: LayoutDashboard },
    { label: 'Available exams', to: '/app/student/exams', icon: BookOpenCheck },
    { label: 'My results', to: '/app/student/results', icon: GraduationCap },
  ],
};

export const roleDescriptions = {
  [ROLES.ADMIN]: 'Full platform control',
  [ROLES.TEACHER]: 'Exam and assessment tools',
  [ROLES.STUDENT]: 'Learning and exam space',
};
