import api from './api';

const resource = (path) => ({
  async list() { return (await api.get(path)).data; },
  async get(id) { return (await api.get(`${path}/${id}`)).data; },
  async create(payload) { return (await api.post(path, payload)).data; },
  async update(id, payload) { return (await api.put(`${path}/${id}`, payload)).data; },
  async remove(id) { return (await api.delete(`${path}/${id}`)).data; },
});

export const usersService = resource('/users');
export const rolesService = resource('/roles');
export const userRolesService = resource('/user-roles');
export const subjectsService = resource('/subjects');
export const examsService = {
  ...resource('/exams'),
  async active() { return (await api.get('/exams/active')).data; },
};
export const questionsService = {
  ...resource('/questions'),
  async active() { return (await api.get('/questions/active')).data; },
};
export const examQuestionsService = {
  ...resource('/exam-questions'),
  async byExam(examId) { return (await api.get(`/exam-questions/exam/${examId}`)).data; },
};
export const sessionsService = {
  ...resource('/exam-sessions'),
  async byStudent(studentId) { return (await api.get(`/exam-sessions/student/${studentId}`)).data; },
  async submit(sessionId) { return (await api.put(`/exam-sessions/${sessionId}/submit`)).data; },
};
export const answersService = {
  ...resource('/student-answers'),
  async bySession(sessionId) { return (await api.get(`/student-answers/session/${sessionId}`)).data; },
};
export const resultsService = {
  ...resource('/results'),
  async byStudent(studentId) { return (await api.get(`/results/student/${studentId}`)).data; },
  async byExam(examId) { return (await api.get(`/results/exam/${examId}`)).data; },
  async answers(resultId) { return (await api.get(`/results/${resultId}/answers`)).data; },
};
export const reviewsService = {
  ...resource('/manual-reviews'),
  async byTeacher(teacherId) {
    return (await api.get(`/manual-reviews/teacher/${teacherId}`)).data;
  },
  async pendingByTeacher(teacherId) {
    return (await api.get(`/manual-reviews/pending/teacher/${teacherId}`)).data;
  },
};
export const activityService = resource('/activity-logs');
export const cheatLogsService = {
  ...resource('/cheat-logs'),
  async forCurrentTeacher() { return (await api.get('/cheat-logs/teacher/me')).data; },
};
