import api from './api';

export const dashboardService = {
  async admin() { return (await api.get('/dashboard/admin')).data; },
  async teacher(id) { return (await api.get(`/dashboard/teacher/${id}`)).data; },
  async student(id) { return (await api.get(`/dashboard/student/${id}`)).data; },
};
